import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { ChevronRight } from 'lucide-react';
import './HomeVariant2.css';

const HomeVariant2 = () => {
  return (
    <div className="v2-container">
      {/* V2 Top Bar */}
      <div className="v2-topbar">
        <div className="v2-topbar-inner">
          <span>Admissions: Open for Fall 2026</span>
          <div className="v2-topbar-links">
            <Link to="/portal">Parent Portal</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
      </div>

      {/* V2 Navigation */}
      <nav className="v2-nav">
        <div className="v2-nav-inner">
          <div className="v2-logo">
            <div className="v2-crest">O</div>
            <span>{schoolData.name.toUpperCase()}</span>
          </div>
          <ul className="v2-nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/about">ABOUT</Link></li>
            <li><Link to="/academics">ACADEMICS</Link></li>
            <li><Link to="/admissions">ADMISSIONS</Link></li>
            <li><Link to="/campus">CAMPUS LIFE</Link></li>
          </ul>
        </div>
      </nav>

      {/* V2 Hero */}
      <header className="v2-hero">
        <div className="v2-hero-overlay"></div>
        <div className="v2-hero-content">
          <h1>{schoolData.name}</h1>
          <hr className="v2-divider" />
          <p>{schoolData.tagline}</p>
          <button className="v2-btn-classic">INQUIRE NOW</button>
        </div>
      </header>

      {/* V2 Info Blocks */}
      <section className="v2-info-blocks">
         <div className="v2-info-grid">
           <div className="v2-info-card dark">
              <h3>Our Heritage</h3>
              <p>{schoolData.about.substring(0, 80)}...</p>
              <Link to="/history" className="v2-read-more"><ChevronRight/> Read More</Link>
           </div>
           <div className="v2-info-card image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800)'}}>
           </div>
           <div className="v2-info-card brand">
              <h3>Academic Rigor</h3>
              <p>Discover our globally recognized curriculum and exceptional faculty.</p>
              <Link to="/academics" className="v2-read-more"><ChevronRight/> Explore Programs</Link>
           </div>
         </div>
      </section>
      
      {/* V2 Stats (Different Layout) */}
      <section className="v2-stats-banner">
        <div className="v2-stats-inner">
          {schoolData.stats.map((stat, idx) => (
            <div key={idx} className="v2-stat-item">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
      
      {/* V2 Testimonials */}
      <section className="v2-testimonials-section">
        <h2>TESTIMONIALS</h2><hr className="v2-divider" />
        <div className="v2-testimonials-grid">
          {schoolData.testimonials.map(t => (
            <div key={t.id} className="v2-testimonial-card">
              <p>"{t.text}"</p>
              <div className="v2-testimonial-footer">
                <img src={t.image} alt={t.author} />
                <div><strong>{t.author}</strong><span>{t.role}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeVariant2;
