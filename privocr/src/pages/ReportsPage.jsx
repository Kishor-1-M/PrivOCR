import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import './ReportsPage.css';

function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Fish Population Data
  const fishPopulationData = [
    { month: 'Jan', tuna: 2400, salmon: 1800, cod: 2100, mackerel: 1500 },
    { month: 'Feb', tuna: 2210, salmon: 1900, cod: 2000, mackerel: 1600 },
    { month: 'Mar', tuna: 2290, salmon: 2100, cod: 1950, mackerel: 1700 },
    { month: 'Apr', tuna: 2500, salmon: 2300, cod: 2050, mackerel: 1750 },
    { month: 'May', tuna: 2700, salmon: 2500, cod: 2100, mackerel: 1850 },
    { month: 'Jun', tuna: 2900, salmon: 2700, cod: 2200, mackerel: 1900 },
    { month: 'Jul', tuna: 3100, salmon: 2900, cod: 2300, mackerel: 2000 },
    { month: 'Aug', tuna: 3200, salmon: 3000, cod: 2350, mackerel: 2100 },
    { month: 'Sep', tuna: 3000, salmon: 2800, cod: 2250, mackerel: 2000 },
    { month: 'Oct', tuna: 2800, salmon: 2600, cod: 2150, mackerel: 1900 },
    { month: 'Nov', tuna: 2600, salmon: 2400, cod: 2050, mackerel: 1800 },
    { month: 'Dec', tuna: 2500, salmon: 2200, cod: 2000, mackerel: 1700 },
  ];

  // Ocean Temperature Data
  const oceanTempData = [
    { month: 'Jan', temp: 15.2, avgTemp: 15.5 },
    { month: 'Feb', temp: 15.8, avgTemp: 15.7 },
    { month: 'Mar', temp: 16.5, avgTemp: 16.2 },
    { month: 'Apr', temp: 17.8, avgTemp: 17.5 },
    { month: 'May', temp: 19.2, avgTemp: 18.8 },
    { month: 'Jun', temp: 21.5, avgTemp: 20.5 },
    { month: 'Jul', temp: 23.8, avgTemp: 22.5 },
    { month: 'Aug', temp: 24.2, avgTemp: 23.0 },
    { month: 'Sep', temp: 22.5, avgTemp: 21.8 },
    { month: 'Oct', temp: 20.2, avgTemp: 19.8 },
    { month: 'Nov', temp: 18.0, avgTemp: 17.5 },
    { month: 'Dec', temp: 16.2, avgTemp: 16.0 },
  ];

  // Seasonal Catch Data
  const seasonalData = [
    { season: 'Winter', catch: 12000 },
    { season: 'Spring', catch: 18500 },
    { season: 'Summer', catch: 25000 },
    { season: 'Fall', catch: 20500 },
  ];

  // Species Distribution
  const speciesDistribution = [
    { name: 'Tuna', value: 32, color: '#0074B7' },
    { name: 'Salmon', value: 28, color: '#00B4D8' },
    { name: 'Cod', value: 22, color: '#90E0EF' },
    { name: 'Mackerel', value: 18, color: '#CAF0F8' },
  ];

  return (
    <div className="page-content reports-page">
      <div className="container">
        <div className="reports-header">
          <div>
            <h1>Marine Data Analytics</h1>
            <p className="reports-subtitle">
              Comprehensive analysis of fish populations, ocean temperatures, and seasonal trends
            </p>
          </div>
          <div className="period-selector">
            <button 
              className={selectedPeriod === 'week' ? 'active' : ''}
              onClick={() => setSelectedPeriod('week')}
            >
              Week
            </button>
            <button 
              className={selectedPeriod === 'month' ? 'active' : ''}
              onClick={() => setSelectedPeriod('month')}
            >
              Month
            </button>
            <button 
              className={selectedPeriod === 'year' ? 'active' : ''}
              onClick={() => setSelectedPeriod('year')}
            >
              Year
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="stats-grid">
          <div className="stat-card card">
            <div className="stat-icon" style={{background: 'var(--ocean-medium)'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" fill="white"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3>Total Catch</h3>
              <div className="stat-value">76,000 <span>tons</span></div>
              <div className="stat-change positive">+8.5% from last period</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon" style={{background: 'var(--teal-primary)'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z" fill="white"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3>Avg. Ocean Temp</h3>
              <div className="stat-value">19.2 <span>°C</span></div>
              <div className="stat-change negative">+1.2°C above average</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon" style={{background: 'var(--success)'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" fill="white"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3>Species Tracked</h3>
              <div className="stat-value">156 <span>species</span></div>
              <div className="stat-change positive">+12 new species</div>
            </div>
          </div>
        </div>

        {/* Fish Population Chart */}
        <section className="chart-section">
          <div className="card">
            <div className="chart-header">
              <h2>Fish Population Trends</h2>
              <p>Monthly population estimates by species (in thousands)</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={fishPopulationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8F1F5" />
                  <XAxis dataKey="month" stroke="#4A5D6F" />
                  <YAxis stroke="#4A5D6F" />
                  <Tooltip 
                    contentStyle={{
                      background: '#fff',
                      border: '2px solid #00B4D8',
                      borderRadius: '8px',
                      boxShadow: '0 4px 8px rgba(0, 61, 91, 0.15)'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="tuna" stroke="#0074B7" strokeWidth={3} dot={{ r: 4 }} name="Tuna" />
                  <Line type="monotone" dataKey="salmon" stroke="#00B4D8" strokeWidth={3} dot={{ r: 4 }} name="Salmon" />
                  <Line type="monotone" dataKey="cod" stroke="#90E0EF" strokeWidth={3} dot={{ r: 4 }} name="Cod" />
                  <Line type="monotone" dataKey="mackerel" stroke="#CAF0F8" strokeWidth={3} dot={{ r: 4 }} name="Mackerel" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <div className="charts-row">
          {/* Ocean Temperature Chart */}
          <section className="chart-section">
            <div className="card">
              <div className="chart-header">
                <h2>Ocean Temperature</h2>
                <p>Monthly temperature variations (°C)</p>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={oceanTempData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8F1F5" />
                    <XAxis dataKey="month" stroke="#4A5D6F" />
                    <YAxis stroke="#4A5D6F" />
                    <Tooltip 
                      contentStyle={{
                        background: '#fff',
                        border: '2px solid #00B4D8',
                        borderRadius: '8px',
                        boxShadow: '0 4px 8px rgba(0, 61, 91, 0.15)'
                      }}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="temp" 
                      stroke="#0074B7" 
                      fill="#90E0EF" 
                      fillOpacity={0.6}
                      name="Current Temp"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="avgTemp" 
                      stroke="#00B4D8" 
                      fill="#CAF0F8" 
                      fillOpacity={0.4}
                      strokeDasharray="5 5"
                      name="Average Temp"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Seasonal Trends Chart */}
          <section className="chart-section">
            <div className="card">
              <div className="chart-header">
                <h2>Seasonal Catch Trends</h2>
                <p>Total catch by season (tons)</p>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={seasonalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8F1F5" />
                    <XAxis dataKey="season" stroke="#4A5D6F" />
                    <YAxis stroke="#4A5D6F" />
                    <Tooltip 
                      contentStyle={{
                        background: '#fff',
                        border: '2px solid #00B4D8',
                        borderRadius: '8px',
                        boxShadow: '0 4px 8px rgba(0, 61, 91, 0.15)'
                      }}
                    />
                    <Bar dataKey="catch" fill="#00B4D8" radius={[8, 8, 0, 0]} name="Catch (tons)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </div>

        {/* Species Distribution */}
        <section className="chart-section">
          <div className="card">
            <div className="chart-header">
              <h2>Species Distribution</h2>
              <p>Percentage of total catch by species</p>
            </div>
            <div className="chart-container pie-chart-container">
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={speciesDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={150}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {speciesDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ReportsPage;
