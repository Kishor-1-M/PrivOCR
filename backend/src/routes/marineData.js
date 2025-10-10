const express = require('express');
const MarineData = require('../models/MarineData');
const { protect, authorize } = require('../middleware/auth');
const { calculateEcosystemHealth } = require('../utils/analytics');

const router = express.Router();

// @route   GET /api/marine-data
// @desc    Get all marine data with optional filtering
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { zone, limit = 50, startDate, endDate } = req.query;
    
    let query = {};
    if (zone) query.zone = zone;
    
    if (startDate || endDate) {
      query.recordedAt = {};
      if (startDate) query.recordedAt.$gte = new Date(startDate);
      if (endDate) query.recordedAt.$lte = new Date(endDate);
    }

    const marineData = await MarineData.find(query)
      .sort({ recordedAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      count: marineData.length,
      data: marineData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/marine-data/zones
// @desc    Get list of all zones
// @access  Private
router.get('/zones', protect, async (req, res) => {
  try {
    const zones = await MarineData.distinct('zone');
    res.json({
      success: true,
      data: zones
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/marine-data/:zone/latest
// @desc    Get latest marine data for a specific zone
// @access  Private
router.get('/:zone/latest', protect, async (req, res) => {
  try {
    const marineData = await MarineData.findOne({ zone: req.params.zone })
      .sort({ recordedAt: -1 });

    if (!marineData) {
      return res.status(404).json({ message: 'No data found for this zone' });
    }

    res.json({
      success: true,
      data: marineData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/marine-data/:zone/historical
// @desc    Get historical marine data for a specific zone
// @access  Private
router.get('/:zone/historical', protect, async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const historicalData = await MarineData.find({
      zone: req.params.zone,
      recordedAt: { $gte: startDate }
    }).sort({ recordedAt: 1 });

    res.json({
      success: true,
      count: historicalData.length,
      data: historicalData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/marine-data
// @desc    Create new marine data entry
// @access  Private (Authority/Researcher only)
router.post('/', protect, authorize('authority', 'researcher'), async (req, res) => {
  try {
    // Calculate ecosystem health
    const ecosystemHealth = calculateEcosystemHealth(req.body);

    const marineData = await MarineData.create({
      ...req.body,
      ecosystemHealth
    });

    res.status(201).json({
      success: true,
      data: marineData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/marine-data/statistics/:zone
// @desc    Get statistical summary for a zone
// @access  Private
router.get('/statistics/:zone', protect, async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const data = await MarineData.find({
      zone: req.params.zone,
      recordedAt: { $gte: startDate }
    });

    if (data.length === 0) {
      return res.status(404).json({ message: 'No data available for statistics' });
    }

    // Calculate statistics
    const avgTemp = data.reduce((sum, d) => sum + d.oceanTemperature, 0) / data.length;
    const avgEcosystemScore = data.reduce((sum, d) => sum + (d.ecosystemHealth?.score || 0), 0) / data.length;
    
    const temperatures = data.map(d => d.oceanTemperature);
    const minTemp = Math.min(...temperatures);
    const maxTemp = Math.max(...temperatures);

    res.json({
      success: true,
      data: {
        zone: req.params.zone,
        period: `Last ${days} days`,
        recordCount: data.length,
        temperature: {
          average: avgTemp.toFixed(2),
          min: minTemp.toFixed(2),
          max: maxTemp.toFixed(2)
        },
        ecosystemHealth: {
          average: avgEcosystemScore.toFixed(2),
          current: data[data.length - 1].ecosystemHealth?.score || 0
        }
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
