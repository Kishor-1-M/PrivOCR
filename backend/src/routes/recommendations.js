const express = require('express');
const FishingRecommendation = require('../models/FishingRecommendation');
const MarineData = require('../models/MarineData');
const { protect, authorize } = require('../middleware/auth');
const {
  calculateEcosystemHealth,
  calculateFishingLimits,
  determineZoneStatus,
  generateWeatherWarning,
  generateRecommendedPractices,
  calculateConfidence
} = require('../utils/analytics');

const router = express.Router();

// @route   GET /api/recommendations
// @desc    Get all active fishing recommendations
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { zone } = req.query;
    const currentDate = new Date();

    let query = {
      validFrom: { $lte: currentDate },
      validUntil: { $gte: currentDate }
    };

    if (zone) query.zone = zone;

    const recommendations = await FishingRecommendation.find(query)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/recommendations/:zone/current
// @desc    Get current recommendation for a specific zone
// @access  Private
router.get('/:zone/current', protect, async (req, res) => {
  try {
    const currentDate = new Date();
    
    const recommendation = await FishingRecommendation.findOne({
      zone: req.params.zone,
      validFrom: { $lte: currentDate },
      validUntil: { $gte: currentDate }
    }).sort({ createdAt: -1 });

    if (!recommendation) {
      return res.status(404).json({ 
        message: 'No current recommendation found for this zone' 
      });
    }

    res.json({
      success: true,
      data: recommendation
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/recommendations/generate/:zone
// @desc    Generate new recommendation based on latest marine data
// @access  Private (Authority/Researcher only)
router.post('/generate/:zone', protect, authorize('authority', 'researcher'), async (req, res) => {
  try {
    const zone = req.params.zone;

    // Get latest marine data for the zone
    const latestData = await MarineData.findOne({ zone })
      .sort({ recordedAt: -1 });

    if (!latestData) {
      return res.status(404).json({ 
        message: 'No marine data available for this zone' 
      });
    }

    // Get historical data for trend analysis
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const historicalData = await MarineData.find({
      zone,
      recordedAt: { $gte: thirtyDaysAgo }
    }).sort({ recordedAt: 1 });

    // Calculate ecosystem health
    const ecosystemHealth = calculateEcosystemHealth(latestData);

    // Calculate fishing limits
    const fishingLimits = calculateFishingLimits(
      ecosystemHealth,
      latestData.fishPopulation
    );

    // Determine zone status
    const status = determineZoneStatus(ecosystemHealth, latestData.weather);

    // Generate weather warning
    const weatherWarning = generateWeatherWarning(latestData.weather);

    // Generate recommended practices
    const recommendedPractices = generateRecommendedPractices(
      ecosystemHealth,
      status
    );

    // Calculate confidence
    const dataQuality = {
      hasTemperature: !!latestData.oceanTemperature,
      hasPopulation: !!latestData.fishPopulation,
      hasWaterQuality: !!latestData.waterQuality,
      hasWeather: !!latestData.weather
    };
    const confidence = calculateConfidence(dataQuality, historicalData.length > 5);

    // Determine valid period
    const validFrom = new Date();
    const validUntil = new Date();
    validUntil.setDate(validUntil.getDate() + 7); // Valid for 7 days

    // Determine restrictions based on status
    const restrictions = [];
    if (status === 'restricted') {
      restrictions.push({
        type: 'permit_required',
        description: 'Special fishing permit required'
      });
      restrictions.push({
        type: 'vessel_limit',
        description: 'Maximum 5 vessels allowed in zone at once'
      });
    }
    if (ecosystemHealth.score < 60) {
      restrictions.push({
        type: 'gear_restriction',
        description: 'Only selective fishing gear allowed'
      });
    }

    // Create recommendation
    const recommendation = await FishingRecommendation.create({
      zone,
      location: latestData.location,
      status,
      fishingLimit: fishingLimits,
      season: {
        startDate: validFrom,
        endDate: validUntil,
        isActive: status !== 'closed'
      },
      restrictions,
      ecosystemHealth: {
        score: ecosystemHealth.score,
        trend: latestData.fishPopulation?.trend || 'stable'
      },
      recommendedPractices,
      weatherWarning,
      validFrom,
      validUntil,
      confidence
    });

    res.status(201).json({
      success: true,
      data: recommendation
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/recommendations/dashboard
// @desc    Get summary data for dashboard
// @access  Private
router.get('/dashboard', protect, async (req, res) => {
  try {
    const currentDate = new Date();

    // Get all current recommendations
    const recommendations = await FishingRecommendation.find({
      validFrom: { $lte: currentDate },
      validUntil: { $gte: currentDate }
    });

    // Calculate summary statistics
    const openZones = recommendations.filter(r => r.status === 'open').length;
    const restrictedZones = recommendations.filter(r => r.status === 'restricted').length;
    const closedZones = recommendations.filter(r => r.status === 'closed').length;

    const avgEcosystemHealth = recommendations.length > 0
      ? recommendations.reduce((sum, r) => sum + r.ecosystemHealth.score, 0) / recommendations.length
      : 0;

    // Get zones with warnings
    const zonesWithWarnings = recommendations.filter(
      r => r.weatherWarning?.severity && r.weatherWarning.severity !== 'none'
    );

    res.json({
      success: true,
      data: {
        totalZones: recommendations.length,
        openZones,
        restrictedZones,
        closedZones,
        averageEcosystemHealth: avgEcosystemHealth.toFixed(2),
        activeWarnings: zonesWithWarnings.length,
        recommendations: recommendations.slice(0, 10) // Top 10 for dashboard
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
