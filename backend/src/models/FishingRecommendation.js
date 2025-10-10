const mongoose = require('mongoose');

const fishingRecommendationSchema = new mongoose.Schema({
  zone: {
    type: String,
    required: true
  },
  location: {
    latitude: Number,
    longitude: Number,
    name: String
  },
  status: {
    type: String,
    enum: ['open', 'restricted', 'closed'],
    required: true
  },
  fishingLimit: {
    dailyQuota: Number, // in kg
    speciesQuota: [{
      species: String,
      maxCatch: Number // in kg
    }]
  },
  season: {
    startDate: Date,
    endDate: Date,
    isActive: Boolean
  },
  restrictions: [{
    type: String,
    description: String
  }],
  ecosystemHealth: {
    score: Number,
    trend: String
  },
  recommendedPractices: [String],
  weatherWarning: {
    severity: {
      type: String,
      enum: ['none', 'low', 'medium', 'high', 'severe']
    },
    message: String
  },
  validFrom: {
    type: Date,
    required: true
  },
  validUntil: {
    type: Date,
    required: true
  },
  confidence: {
    type: Number,
    min: 0,
    max: 100
  }
}, {
  timestamps: true
});

// Index for efficient querying
fishingRecommendationSchema.index({ zone: 1, validFrom: -1 });
fishingRecommendationSchema.index({ 'season.isActive': 1 });

module.exports = mongoose.model('FishingRecommendation', fishingRecommendationSchema);
