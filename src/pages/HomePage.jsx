import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <PageWrapper>
      <div className="home-hero">
        <h1 className="hero-title">Welcome to <span>KN24002B</span></h1>
        <p className="hero-subtitle">This is a project for learning react router dom.</p>
        <Link to="/about" className="btn-primary" style={{ marginTop: '2rem' }}>
          Discover more
        </Link>
      </div>

      <div className="home-features">
        <div className="card feature-card">
          <h3>React Router DOM</h3>
          <p>This is a project for learning react router dom.</p>
        </div>
        <div className="card feature-card">
          <h3>Dark Aesthetics</h3>
          <p>Carefully crafted "Midnight" palette focusing on deep charcoal backgrounds and electric blue accents.</p>
        </div>
        <div className="card feature-card">
          <h3>Modern Layout</h3>
          <p>Responsive design featuring subtle glassmorphism and modern typography for a premium feel.</p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default HomePage;
