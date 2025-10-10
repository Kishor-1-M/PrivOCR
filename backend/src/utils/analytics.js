/**
 * Data Analytics Module for Sustainable Fishing Management
 * Uses historical and current data to predict ecosystem health and determine fishing limits
 */

// Calculate ecosystem health score based on multiple factors
const calculateEcosystemHealth = (marineData) => {
  let score = 100;
  const factors = [];

  // Temperature factor (optimal range: 10-25°C for most fish species)
  const temp = marineData.oceanTemperature;
  if (temp < 5 || temp > 30) {
    score -= 20;
    factors.push('extreme_temperature');
  } else if (temp < 10 || temp > 25) {
    score -= 10;
    factors.push('suboptimal_temperature');
  }

  // Fish population trend
  if (marineData.fishPopulation?.trend === 'declining') {
    score -= 25;
    factors.push('declining_population');
  } else if (marineData.fishPopulation?.trend === 'increasing') {
    score += 5;
    factors.push('healthy_population');
  }

  // Water quality factors
  if (marineData.waterQuality) {
    const { pH, oxygenLevel, pollutionIndex } = marineData.waterQuality;
    
    // pH (optimal range: 7.5-8.5)
    if (pH < 7.0 || pH > 9.0) {
      score -= 15;
      factors.push('poor_pH');
    }
    
    // Oxygen level (should be > 5 mg/L)
    if (oxygenLevel < 5) {
      score -= 20;
      factors.push('low_oxygen');
    }
    
    // Pollution index (0-100, lower is better)
    if (pollutionIndex > 70) {
      score -= 25;
      factors.push('high_pollution');
    } else if (pollutionIndex > 40) {
      score -= 10;
      factors.push('moderate_pollution');
    }
  }

  // Ensure score stays within bounds
  score = Math.max(0, Math.min(100, score));

  // Determine status
  let status;
  if (score >= 80) status = 'excellent';
  else if (score >= 60) status = 'good';
  else if (score >= 40) status = 'fair';
  else if (score >= 20) status = 'poor';
  else status = 'critical';

  return { score, status, factors };
};

// Calculate fishing limits based on ecosystem health and fish population
const calculateFishingLimits = (ecosystemHealth, fishPopulation) => {
  const baseQuota = 1000; // Base daily quota in kg
  let quotaMultiplier = 1;

  // Adjust based on ecosystem health
  if (ecosystemHealth.score >= 80) {
    quotaMultiplier = 1.2; // Allow more fishing when ecosystem is excellent
  } else if (ecosystemHealth.score >= 60) {
    quotaMultiplier = 1.0;
  } else if (ecosystemHealth.score >= 40) {
    quotaMultiplier = 0.6;
  } else if (ecosystemHealth.score >= 20) {
    quotaMultiplier = 0.3;
  } else {
    quotaMultiplier = 0; // Close fishing when critical
  }

  // Adjust based on population trend
  if (fishPopulation?.trend === 'declining') {
    quotaMultiplier *= 0.5;
  } else if (fishPopulation?.trend === 'increasing') {
    quotaMultiplier *= 1.1;
  }

  const dailyQuota = Math.round(baseQuota * quotaMultiplier);

  // Calculate species-specific quotas
  const speciesQuota = [];
  if (fishPopulation?.species) {
    speciesQuota.push({
      species: fishPopulation.species,
      maxCatch: Math.round(dailyQuota * 0.7) // 70% for primary species
    });
  }

  return { dailyQuota, speciesQuota };
};

// Determine zone status based on ecosystem health
const determineZoneStatus = (ecosystemHealth, weather) => {
  if (ecosystemHealth.score < 20) {
    return 'closed';
  }

  // Check weather conditions
  if (weather?.windSpeed > 50 || weather?.waveHeight > 4) {
    return 'closed'; // Dangerous conditions
  }

  if (ecosystemHealth.score < 40 || weather?.windSpeed > 30) {
    return 'restricted';
  }

  return 'open';
};

// Generate weather warning
const generateWeatherWarning = (weather) => {
  if (!weather) {
    return { severity: 'none', message: '' };
  }

  const { windSpeed, waveHeight, visibility } = weather;
  
  if (windSpeed > 50 || waveHeight > 4) {
    return {
      severity: 'severe',
      message: 'Severe weather conditions. Fishing not recommended. High winds and dangerous waves.'
    };
  }
  
  if (windSpeed > 30 || waveHeight > 2.5 || visibility < 2) {
    return {
      severity: 'high',
      message: 'Adverse weather conditions. Exercise extreme caution.'
    };
  }
  
  if (windSpeed > 20 || waveHeight > 1.5) {
    return {
      severity: 'medium',
      message: 'Moderate weather conditions. Monitor conditions closely.'
    };
  }

  return { severity: 'none', message: 'Favorable weather conditions.' };
};

// Generate recommended practices based on ecosystem status
const generateRecommendedPractices = (ecosystemHealth, zoneStatus) => {
  const practices = [
    'Use selective fishing gear to avoid bycatch',
    'Report all catches accurately',
    'Respect size limits and protected species'
  ];

  if (ecosystemHealth.score < 60) {
    practices.push('Limit fishing time to essential operations only');
    practices.push('Avoid spawning grounds and nursery areas');
  }

  if (ecosystemHealth.factors.includes('declining_population')) {
    practices.push('Reduce catch to help population recovery');
    practices.push('Consider alternative fishing zones');
  }

  if (ecosystemHealth.factors.includes('high_pollution')) {
    practices.push('Report any pollution or debris observed');
    practices.push('Avoid bottom trawling to prevent sediment disturbance');
  }

  if (zoneStatus === 'restricted') {
    practices.push('Obtain special permit before fishing');
    practices.push('Limit vessel numbers in the zone');
  }

  return practices;
};

// Predict trends using historical data
const predictTrend = (historicalData, currentValue, metric) => {
  if (!historicalData || historicalData.length < 3) {
    return 'stable';
  }

  // Calculate average of historical values
  const values = historicalData.map(data => {
    if (metric === 'ecosystemHealth') return data.ecosystemHealth?.score || 0;
    if (metric === 'fishPopulation') return data.fishPopulation?.biomass || 0;
    if (metric === 'temperature') return data.oceanTemperature || 0;
    return 0;
  });

  const avgHistorical = values.reduce((a, b) => a + b, 0) / values.length;
  
  // Compare with current value
  const changePercent = ((currentValue - avgHistorical) / avgHistorical) * 100;

  if (changePercent > 5) return 'increasing';
  if (changePercent < -5) return 'declining';
  return 'stable';
};

// Generate confidence score for recommendation
const calculateConfidence = (dataQuality, historicalDataAvailable) => {
  let confidence = 70; // Base confidence

  // Increase if we have complete data
  if (dataQuality.hasTemperature) confidence += 5;
  if (dataQuality.hasPopulation) confidence += 10;
  if (dataQuality.hasWaterQuality) confidence += 10;
  if (dataQuality.hasWeather) confidence += 5;

  // Increase if we have historical data
  if (historicalDataAvailable) confidence += 10;

  return Math.min(100, confidence);
};

module.exports = {
  calculateEcosystemHealth,
  calculateFishingLimits,
  determineZoneStatus,
  generateWeatherWarning,
  generateRecommendedPractices,
  predictTrend,
  calculateConfidence
};
