const mongoose = require('mongoose');

const marineDataSchema = new mongoose.Schema({
  zone: {
    type: String,
    required: true
  },
  location: {
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    },
    name: String
  },
  oceanTemperature: {
    type: Number,
    required: true // in Celsius
  },
  fishPopulation: {
    species: String,
    count: Number,
    biomass: Number, // in tons
    trend: {
      type: String,
      enum: ['increasing', 'stable', 'declining'],
      default: 'stable'
    }
  },
  weather: {
    condition: String,
    windSpeed: Number, // in km/h
    waveHeight: Number, // in meters
    visibility: Number // in km
  },
  waterQuality: {
    pH: Number,
    salinity: Number,
    oxygenLevel: Number,
    pollutionIndex: Number // 0-100
  },
  ecosystemHealth: {
    score: {
      type: Number,
      min: 0,
      max: 100
    },
    status: {
      type: String,
      enum: ['excellent', 'good', 'fair', 'poor', 'critical']
    }
  },
  recordedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient querying
marineDataSchema.index({ zone: 1, recordedAt: -1 });
marineDataSchema.index({ 'location.latitude': 1, 'location.longitude': 1 });

module.exports = mongoose.model('MarineData', marineDataSchema);
