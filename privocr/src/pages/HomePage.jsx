import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  return (
    <div className="page-content home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Marine Guardian Platform</h1>
            <p className="hero-subtitle">
              Protecting Our Oceans Through Data-Driven Conservation
            </p>
            <p className="hero-description">
              Empowering fishermen, researchers, and authorities with real-time 
              marine ecosystem data to ensure sustainable fishing practices and 
              preserve ocean health for future generations.
            </p>
            <div className="hero-actions">
              <Link to="/login">
                <button className="btn-primary btn-large">Get Started</button>
              </Link>
              <Link to="/signup">
                <button className="btn-secondary btn-large">Learn More</button>
              </Link>
            </div>
          </div>
          <div className="hero-illustration">
            <svg viewBox="0 0 400 300" className="ocean-svg">
              <defs>
                <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00B4D8" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#003D5B" stopOpacity="0.9"/>
                </linearGradient>
              </defs>
              <path d="M0,150 Q100,100 200,150 T400,150 L400,300 L0,300 Z" fill="url(#oceanGradient)"/>
              <circle cx="100" cy="120" r="8" fill="#FFD166" opacity="0.8">
                <animate attributeName="cy" values="120;110;120" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle cx="250" cy="140" r="6" fill="#FFD166" opacity="0.8">
                <animate attributeName="cy" values="140;130;140" dur="2.5s" repeatCount="indefinite"/>
              </circle>
              <circle cx="180" cy="160" r="7" fill="#FFD166" opacity="0.8">
                <animate attributeName="cy" values="160;150;160" dur="2.2s" repeatCount="indefinite"/>
              </circle>
              <path d="M50,50 Q60,40 70,50 T90,50" stroke="#90E0EF" strokeWidth="2" fill="none" opacity="0.6"/>
              <path d="M150,40 Q160,30 170,40 T190,40" stroke="#90E0EF" strokeWidth="2" fill="none" opacity="0.6"/>
              <path d="M280,60 Q290,50 300,60 T320,60" stroke="#90E0EF" strokeWidth="2" fill="none" opacity="0.6"/>
            </svg>
          </div>
        </div>
      </section>

      <div className="wave-divider"></div>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Our Mission & Features</h2>
          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #0074B7 0%, #00B4D8 100%)'}}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" fill="white"/>
                </svg>
              </div>
              <h3>Real-Time Dashboard</h3>
              <p>
                Monitor fishing limits, ecosystem health indicators, and marine 
                biodiversity metrics in real-time with our comprehensive dashboard.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #00B4D8 0%, #90E0EF 100%)'}}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="white"/>
                </svg>
              </div>
              <h3>Interactive Maps</h3>
              <p>
                View permitted and restricted fishing zones with detailed mapping 
                tools that help ensure compliance and sustainable practices.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #90E0EF 0%, #CAF0F8 100%)'}}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" fill="white"/>
                </svg>
              </div>
              <h3>Data Analytics</h3>
              <p>
                Access comprehensive reports on fish populations, ocean temperatures, 
                and seasonal trends to make informed decisions.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #06D6A0 0%, #90E0EF 100%)'}}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" fill="white"/>
                </svg>
              </div>
              <h3>Environmental Goals</h3>
              <p>
                Track progress toward conservation targets and contribute to 
                global efforts in protecting marine ecosystems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Goals Section */}
      <section className="goals">
        <div className="container">
          <h2 className="section-title">Our Environmental Commitment</h2>
          <div className="goals-content">
            <div className="goal-item">
              <div className="goal-number">🌊</div>
              <h3>Sustainable Fishing</h3>
              <p>
                Promote responsible fishing practices that maintain healthy fish 
                populations and preserve marine biodiversity for generations to come.
              </p>
            </div>
            <div className="goal-item">
              <div className="goal-number">🐠</div>
              <h3>Ecosystem Protection</h3>
              <p>
                Monitor and protect critical marine habitats, coral reefs, and 
                breeding grounds to ensure thriving ocean ecosystems.
              </p>
            </div>
            <div className="goal-item">
              <div className="goal-number">📊</div>
              <h3>Data-Driven Decisions</h3>
              <p>
                Leverage scientific data and analytics to inform policy decisions 
                and conservation strategies at local and global levels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Us in Protecting Our Oceans</h2>
            <p>
              Whether you're a fisherman, researcher, or environmental authority, 
              your participation makes a difference.
            </p>
            <Link to="/signup">
              <button className="btn-primary btn-large">Sign Up Today</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
