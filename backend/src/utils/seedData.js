require('dotenv').config();
const mongoose = require('mongoose');
const MarineData = require('../models/MarineData');
const FishingRecommendation = require('../models/FishingRecommendation');
const User = require('../models/User');
const connectDB = require('../config/database');
const {
  calculateEcosystemHealth,
  calculateFishingLimits,
  determineZoneStatus,
  generateWeatherWarning,
  generateRecommendedPractices,
  calculateConfidence
} = require('./analytics');

// Fishing zones with coordinates
const fishingZones = [
  { name: 'North Atlantic Zone A', lat: 45.5, lng: -50.2 },
  { name: 'North Atlantic Zone B', lat: 42.3, lng: -48.5 },
  { name: 'Pacific Northwest Zone', lat: 48.7, lng: -125.3 },
  { name: 'Gulf of Maine', lat: 43.1, lng: -69.8 },
  { name: 'Georges Bank', lat: 41.5, lng: -67.5 },
  { name: 'Mediterranean Zone A', lat: 38.2, lng: 15.5 },
  { name: 'North Sea Zone', lat: 56.0, lng: 3.2 },
  { name: 'Bering Sea Zone', lat: 58.5, lng: -165.4 }
];

const fishSpecies = [
  'Atlantic Cod',
  'Haddock',
  'Pollock',
  'Pacific Salmon',
  'Halibut',
  'Tuna',
  'Mackerel',
  'Herring'
];

const weatherConditions = [
  'Clear',
  'Partly Cloudy',
  'Cloudy',
  'Light Rain',
  'Rain',
  'Foggy',
  'Windy'
];

// Generate random number within range
const randomInRange = (min, max) => {
  return Math.random() * (max - min) + min;
};

// Generate random integer within range
const randomIntInRange = (min, max) => {
  return Math.floor(randomInRange(min, max));
};

// Generate marine data for a zone
const generateMarineData = (zone, daysAgo = 0) => {
  const recordedAt = new Date();
  recordedAt.setDate(recordedAt.getDate() - daysAgo);

  // Add some seasonal variation
  const seasonalFactor = Math.sin((recordedAt.getMonth() / 12) * Math.PI * 2);
  
  const data = {
    zone: zone.name,
    location: {
      latitude: zone.lat + randomInRange(-0.5, 0.5),
      longitude: zone.lng + randomInRange(-0.5, 0.5),
      name: zone.name
    },
    oceanTemperature: 15 + seasonalFactor * 8 + randomInRange(-2, 2),
    fishPopulation: {
      species: fishSpecies[randomIntInRange(0, fishSpecies.length)],
      count: randomIntInRange(5000, 50000),
      biomass: randomInRange(100, 1000),
      trend: ['increasing', 'stable', 'declining'][randomIntInRange(0, 3)]
    },
    weather: {
      condition: weatherConditions[randomIntInRange(0, weatherConditions.length)],
      windSpeed: randomInRange(5, 45),
      waveHeight: randomInRange(0.5, 3.5),
      visibility: randomInRange(2, 15)
    },
    waterQuality: {
      pH: randomInRange(7.2, 8.6),
      salinity: randomInRange(30, 37),
      oxygenLevel: randomInRange(4, 9),
      pollutionIndex: randomInRange(10, 80)
    },
    recordedAt
  };

  // Calculate ecosystem health
  data.ecosystemHealth = calculateEcosystemHealth(data);

  return data;
};

// Seed the database
const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await MarineData.deleteMany({});
    await FishingRecommendation.deleteMany({});
    await User.deleteMany({});

    console.log('Creating sample users...');
    
    // Create sample users
    const users = await User.create([
      {
        name: 'John Fisher',
        email: 'fisher@example.com',
        password: 'password123',
        role: 'fisherman',
        location: 'North Atlantic',
        vessel: {
          name: 'Sea Hunter',
          registrationNumber: 'NH-2023-001',
          capacity: 50
        }
      },
      {
        name: 'Dr. Sarah Marine',
        email: 'researcher@example.com',
        password: 'password123',
        role: 'researcher',
        location: 'Marine Research Institute'
      },
      {
        name: 'Mike Authority',
        email: 'authority@example.com',
        password: 'password123',
        role: 'authority',
        location: 'Fisheries Department'
      }
    ]);

    console.log(`Created ${users.length} sample users`);

    console.log('Generating marine data...');
    
    const marineDataEntries = [];
    
    // Generate historical data (30 days) for each zone
    for (const zone of fishingZones) {
      for (let day = 30; day >= 0; day--) {
        marineDataEntries.push(generateMarineData(zone, day));
      }
    }

    const createdMarineData = await MarineData.create(marineDataEntries);
    console.log(`Created ${createdMarineData.length} marine data entries`);

    console.log('Generating fishing recommendations...');
    
    const recommendations = [];

    // Generate recommendations for each zone based on latest data
    for (const zone of fishingZones) {
      const latestData = await MarineData.findOne({ zone: zone.name })
        .sort({ recordedAt: -1 });

      if (latestData) {
        const ecosystemHealth = latestData.ecosystemHealth;
        const fishingLimits = calculateFishingLimits(
          ecosystemHealth,
          latestData.fishPopulation
        );
        const status = determineZoneStatus(ecosystemHealth, latestData.weather);
        const weatherWarning = generateWeatherWarning(latestData.weather);
        const recommendedPractices = generateRecommendedPractices(
          ecosystemHealth,
          status
        );
        
        const dataQuality = {
          hasTemperature: true,
          hasPopulation: true,
          hasWaterQuality: true,
          hasWeather: true
        };
        const confidence = calculateConfidence(dataQuality, true);

        const validFrom = new Date();
        const validUntil = new Date();
        validUntil.setDate(validUntil.getDate() + 7);

        const restrictions = [];
        if (status === 'restricted') {
          restrictions.push({
            type: 'permit_required',
            description: 'Special fishing permit required'
          });
        }
        if (ecosystemHealth.score < 60) {
          restrictions.push({
            type: 'gear_restriction',
            description: 'Only selective fishing gear allowed'
          });
        }

        recommendations.push({
          zone: zone.name,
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
            trend: latestData.fishPopulation.trend
          },
          recommendedPractices,
          weatherWarning,
          validFrom,
          validUntil,
          confidence
        });
      }
    }

    const createdRecommendations = await FishingRecommendation.create(recommendations);
    console.log(`Created ${createdRecommendations.length} fishing recommendations`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample credentials:');
    console.log('Fisherman - email: fisher@example.com, password: password123');
    console.log('Researcher - email: researcher@example.com, password: password123');
    console.log('Authority - email: authority@example.com, password: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();
