import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './AboutVariant1.css';

const AboutVariant1 = () => {
  return (
    <div className="v1-abt-container">
      <nav className="v1-nav">
        <div className="v1-nav-inner">
          <div className="v1-logo"><Link to="/">{schoolData.name}</Link></div>
          <ul className="v1-nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about" style={{color: '#3b82f6'}}>About Us</Link></li>
            <li><Link to="/academics">Academics</Link></li>
          </ul>
        </div>
      </nav>

      <main className="v1-abt-main">
        <header className="v1-abt-header">
           <h1>Heritage & Vision</h1>
           <p>Two decades of academic excellence shaping the leaders of tomorrow.</p>
        </header>

        {/* Vision / Mission / Motto */}
        <section className="v1-abt-vmm">
          <div className="v1-vmm-card"><h3>🎯 Vision</h3><p>{schoolData.vision}</p></div>
          <div className="v1-vmm-card"><h3>🚀 Mission</h3><p>{schoolData.mission}</p></div>
          <div className="v1-vmm-card motto"><h3>📜 Motto</h3><p>{schoolData.motto}</p></div>
        </section>

        <section className="v1-abt-history">
           <h2>Our Story</h2>
           <p>{schoolData.leadership.history}</p>
        </section>

        <section className="v1-abt-leadership">
           <div className="v1-abt-leader-card">
              <img src={schoolData.leadership.correspondent.image} alt={schoolData.leadership.correspondent.name} className="v1-leader-photo" />
              <h3>{schoolData.leadership.correspondent.name}</h3>
              <span>Correspondent</span>
              <p>"{schoolData.leadership.correspondent.message}"</p>
           </div>
           <div className="v1-abt-leader-card">
              <img src={schoolData.leadership.principal.image} alt={schoolData.leadership.principal.name} className="v1-leader-photo" />
              <h3>{schoolData.leadership.principal.name}</h3>
              <span>Principal</span>
              <p>"{schoolData.leadership.principal.message}"</p>
           </div>
        </section>

        <section className="v1-abt-trust">
           <p><strong>Trust:</strong> {schoolData.disclosure.trustName} — {schoolData.disclosure.trustRegistration}</p>
        </section>
      </main>
    </div>
  );
};

export default AboutVariant1;
