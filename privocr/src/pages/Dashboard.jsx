import React from 'react';
import './Dashboard.css';

function Dashboard() {
  const fishingLimits = [
    { species: 'Tuna', current: 1250, limit: 2000, unit: 'tons', status: 'good' },
    { species: 'Salmon', current: 1800, limit: 2000, unit: 'tons', status: 'warning' },
    { species: 'Cod', current: 1950, limit: 2000, unit: 'tons', status: 'danger' },
    { species: 'Mackerel', current: 850, limit: 1500, unit: 'tons', status: 'good' },
  ];

  const ecosystemData = [
    { name: 'Water Quality', value: 85, status: 'good' },
    { name: 'Coral Health', value: 72, status: 'warning' },
    { name: 'Biodiversity Index', value: 90, status: 'good' },
    { name: 'Pollution Level', value: 25, status: 'good', inverse: true },
  ];

  const marineHealth = [
    { zone: 'North Atlantic', health: 88, trend: 'up' },
    { zone: 'Pacific Northwest', health: 76, trend: 'stable' },
    { zone: 'Mediterranean', health: 65, trend: 'down' },
    { zone: 'Caribbean Sea', health: 82, trend: 'up' },
  ];

  const getStatusClass = (status) => {
    return `status-${status}`;
  };

  const getPercentage = (current, limit) => {
    return Math.round((current / limit) * 100);
  };

  return (
    <div className="page-content dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <h1>Marine Conservation Dashboard</h1>
          <p className="dashboard-subtitle">
            Real-time monitoring of fishing activities and ecosystem health
          </p>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="summary-card card">
            <div className="summary-icon" style={{background: 'var(--ocean-medium)'}}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="white"/>
              </svg>
            </div>
            <div className="summary-content">
              <h3>Active Zones</h3>
              <div className="summary-value">24</div>
              <div className="summary-label">Monitored Areas</div>
            </div>
          </div>

          <div className="summary-card card">
            <div className="summary-icon" style={{background: 'var(--teal-primary)'}}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" fill="white"/>
              </svg>
            </div>
            <div className="summary-content">
              <h3>Fish Species</h3>
              <div className="summary-value">156</div>
              <div className="summary-label">Being Tracked</div>
            </div>
          </div>

          <div className="summary-card card">
            <div className="summary-icon" style={{background: 'var(--success)'}}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="white"/>
              </svg>
            </div>
            <div className="summary-content">
              <h3>Ocean Health</h3>
              <div className="summary-value">82%</div>
              <div className="summary-label">Overall Score</div>
            </div>
          </div>
        </div>

        {/* Fishing Limits Section */}
        <section className="dashboard-section">
          <h2>Fishing Limits by Species</h2>
          <div className="limits-grid">
            {fishingLimits.map((item, index) => (
              <div key={index} className={`limit-card card ${getStatusClass(item.status)}`}>
                <div className="limit-header">
                  <h3>{item.species}</h3>
                  <span className={`status-badge ${item.status}`}>
                    {getPercentage(item.current, item.limit)}%
                  </span>
                </div>
                <div className="limit-progress">
                  <div 
                    className="limit-progress-bar"
                    style={{width: `${getPercentage(item.current, item.limit)}%`}}
                  ></div>
                </div>
                <div className="limit-details">
                  <span className="limit-current">{item.current} {item.unit}</span>
                  <span className="limit-total">of {item.limit} {item.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ecosystem Data Section */}
        <section className="dashboard-section">
          <h2>Ecosystem Health Indicators</h2>
          <div className="ecosystem-grid">
            {ecosystemData.map((item, index) => (
              <div key={index} className="ecosystem-card card">
                <h3>{item.name}</h3>
                <div className="ecosystem-value">
                  <div className="circular-progress">
                    <svg width="120" height="120">
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="var(--gray-light)"
                        strokeWidth="10"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke={item.inverse && item.value < 50 ? 'var(--success)' : 
                                item.value >= 80 ? 'var(--success)' : 
                                item.value >= 60 ? 'var(--warning)' : 
                                'var(--danger)'}
                        strokeWidth="10"
                        strokeDasharray={`${2 * Math.PI * 50}`}
                        strokeDashoffset={`${2 * Math.PI * 50 * (1 - item.value / 100)}`}
                        transform="rotate(-90 60 60)"
                        strokeLinecap="round"
                      />
                      <text
                        x="60"
                        y="60"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="24"
                        fontWeight="bold"
                        fill="var(--ocean-deep)"
                      >
                        {item.value}%
                      </text>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Marine Health Section */}
        <section className="dashboard-section">
          <h2>Regional Marine Health</h2>
          <div className="health-table">
            <div className="health-table-header">
              <div>Zone</div>
              <div>Health Score</div>
              <div>Trend</div>
            </div>
            {marineHealth.map((item, index) => (
              <div key={index} className="health-table-row">
                <div className="zone-name">{item.zone}</div>
                <div className="health-score">
                  <div className="health-bar-container">
                    <div 
                      className="health-bar"
                      style={{
                        width: `${item.health}%`,
                        background: item.health >= 80 ? 'var(--success)' : 
                                   item.health >= 60 ? 'var(--warning)' : 
                                   'var(--danger)'
                      }}
                    ></div>
                  </div>
                  <span className="health-value">{item.health}%</span>
                </div>
                <div className={`trend trend-${item.trend}`}>
                  {item.trend === 'up' && '↑ Improving'}
                  {item.trend === 'down' && '↓ Declining'}
                  {item.trend === 'stable' && '→ Stable'}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
