import React, { useState } from 'react';
import './MapPage.css';

function MapPage() {
  const [selectedZone, setSelectedZone] = useState(null);

  const zones = [
    { id: 1, name: 'North Pacific Zone A', type: 'permitted', x: 150, y: 100, width: 120, height: 80, color: 'var(--success)' },
    { id: 2, name: 'Atlantic Preserve', type: 'restricted', x: 350, y: 120, width: 100, height: 100, color: 'var(--danger)' },
    { id: 3, name: 'South Pacific Zone B', type: 'permitted', x: 180, y: 250, width: 140, height: 90, color: 'var(--success)' },
    { id: 4, name: 'Caribbean Protected Area', type: 'restricted', x: 380, y: 270, width: 110, height: 85, color: 'var(--danger)' },
    { id: 5, name: 'Indian Ocean Zone C', type: 'seasonal', x: 520, y: 180, width: 130, height: 100, color: 'var(--warning)' },
    { id: 6, name: 'Mediterranean Zone', type: 'permitted', x: 470, y: 80, width: 95, height: 70, color: 'var(--success)' },
  ];

  const zoneDetails = {
    1: { quota: '2,000 tons/year', species: 'Tuna, Salmon', vessels: 45 },
    2: { quota: 'No fishing allowed', species: 'Protected reef area', vessels: 0 },
    3: { quota: '1,500 tons/year', species: 'Mackerel, Sardines', vessels: 32 },
    4: { quota: 'No fishing allowed', species: 'Coral restoration zone', vessels: 0 },
    5: { quota: '1,200 tons/year', species: 'Seasonal restrictions apply', vessels: 28 },
    6: { quota: '800 tons/year', species: 'Mediterranean species', vessels: 18 },
  };

  return (
    <div className="page-content map-page">
      <div className="container">
        <div className="map-header">
          <h1>Marine Fishing Zones Map</h1>
          <p className="map-subtitle">
            Interactive map showing permitted, restricted, and seasonal fishing zones
          </p>
        </div>

        <div className="map-layout">
          <div className="map-container card">
            <div className="map-legend">
              <div className="legend-item">
                <span className="legend-color" style={{background: 'var(--success)'}}></span>
                <span>Permitted Zones</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{background: 'var(--danger)'}}></span>
                <span>Restricted Zones</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{background: 'var(--warning)'}}></span>
                <span>Seasonal Zones</span>
              </div>
            </div>

            <svg className="interactive-map" viewBox="0 0 700 400">
              {/* Ocean Background */}
              <defs>
                <pattern id="waves" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M0 20 Q 10 15, 20 20 T 40 20" stroke="var(--teal-light)" strokeWidth="1" fill="none" opacity="0.3"/>
                </pattern>
                <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--teal-pale)" />
                  <stop offset="100%" stopColor="var(--ocean-light)" />
                </linearGradient>
              </defs>

              <rect width="700" height="400" fill="url(#oceanGrad)" />
              <rect width="700" height="400" fill="url(#waves)" />

              {/* Fishing Zones */}
              {zones.map((zone) => (
                <g key={zone.id} onClick={() => setSelectedZone(zone.id)}>
                  <rect
                    x={zone.x}
                    y={zone.y}
                    width={zone.width}
                    height={zone.height}
                    fill={zone.color}
                    opacity={selectedZone === zone.id ? 0.7 : 0.4}
                    stroke={zone.color}
                    strokeWidth="3"
                    rx="8"
                    className="zone-area"
                  />
                  <text
                    x={zone.x + zone.width / 2}
                    y={zone.y + zone.height / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="var(--white)"
                    fontSize="12"
                    fontWeight="bold"
                    pointerEvents="none"
                  >
                    Zone {zone.id}
                  </text>
                </g>
              ))}

              {/* Decorative elements */}
              <circle cx="50" cy="50" r="3" fill="var(--white)" opacity="0.6">
                <animate attributeName="opacity" values="0.6;0.3;0.6" dur="3s" repeatCount="indefinite"/>
              </circle>
              <circle cx="650" cy="350" r="3" fill="var(--white)" opacity="0.6">
                <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2.5s" repeatCount="indefinite"/>
              </circle>
              <circle cx="100" cy="350" r="2" fill="var(--white)" opacity="0.5">
                <animate attributeName="opacity" values="0.5;0.2;0.5" dur="2s" repeatCount="indefinite"/>
              </circle>
            </svg>
          </div>

          {/* Zone Information Panel */}
          <div className="zone-info">
            {selectedZone ? (
              <div className="card">
                <h3>{zones.find(z => z.id === selectedZone)?.name}</h3>
                <div className="zone-type">
                  <span className={`type-badge ${zones.find(z => z.id === selectedZone)?.type}`}>
                    {zones.find(z => z.id === selectedZone)?.type.toUpperCase()}
                  </span>
                </div>
                <div className="zone-details">
                  <div className="detail-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2V7h2v10z" fill="var(--ocean-medium)"/>
                    </svg>
                    <div>
                      <strong>Fishing Quota</strong>
                      <p>{zoneDetails[selectedZone]?.quota}</p>
                    </div>
                  </div>
                  <div className="detail-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z" fill="var(--ocean-medium)"/>
                    </svg>
                    <div>
                      <strong>Target Species</strong>
                      <p>{zoneDetails[selectedZone]?.species}</p>
                    </div>
                  </div>
                  <div className="detail-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z" fill="var(--ocean-medium)"/>
                    </svg>
                    <div>
                      <strong>Active Vessels</strong>
                      <p>{zoneDetails[selectedZone]?.vessels} vessels</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card zone-placeholder">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="var(--gray-medium)"/>
                </svg>
                <p>Click on a zone to view details</p>
              </div>
            )}
          </div>
        </div>

        {/* Zone List */}
        <section className="zones-list">
          <h2>All Fishing Zones</h2>
          <div className="zones-grid">
            {zones.map((zone) => (
              <div 
                key={zone.id} 
                className={`zone-card card ${selectedZone === zone.id ? 'selected' : ''}`}
                onClick={() => setSelectedZone(zone.id)}
              >
                <div className="zone-card-header">
                  <h3>{zone.name}</h3>
                  <span className={`type-badge ${zone.type}`}>
                    {zone.type}
                  </span>
                </div>
                <div className="zone-card-info">
                  <span>Quota: {zoneDetails[zone.id]?.quota}</span>
                  <span>Vessels: {zoneDetails[zone.id]?.vessels}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default MapPage;
