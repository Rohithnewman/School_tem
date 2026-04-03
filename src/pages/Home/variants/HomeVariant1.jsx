import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { ArrowRight, BookOpen, Users, Trophy, Quote } from 'lucide-react';
import './HomeVariant1.css';

const HomeVariant1 = () => {
  return (
    <div className="v1-container">
      {/* V1 Navigation */}
      <nav className="v1-nav">
        <div className="v1-nav-inner">
          <div className="v1-logo">{schoolData.name}</div>
          <ul className="v1-nav-links">
            <li><Link to="/">Explore</Link></li>
            <li><Link to="/academics">Academics</Link></li>
            <li><Link to="/admissions">Admissions</Link></li>
          </ul>
          <button className="v1-btn-primary">Apply Now</button>
        </div>
      </nav>

      {/* V1 Hero Section */}
      <header className="v1-hero">
        <div className="v1-hero-content">
          <span className="v1-badge">Excellence Since {schoolData.foundedYear}</span>
          <h1 className="v1-hero-title">
            Shaping the <em>futurists</em><br/> of tomorrow.
          </h1>
          <p className="v1-hero-subtitle">{schoolData.tagline}</p>
          <div className="v1-hero-actions">
            <Link to="/admissions" className="v1-btn-primary large">
              Apply Now <ArrowRight size={20} />
            </Link>
          </div>
        </div>
        <div className="v1-hero-visual">
          <div className="v1-img-wrapper">
             <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Students on campus" className="v1-hero-img" />
          </div>
        </div>
      </header>

      {/* V1 Stats/Features */}
      <section className="v1-stats">
        <div className="v1-stats-grid">
          {schoolData.stats.map((stat, idx) => (
            <div key={idx} className="v1-stat-card">
              <h3 className="v1-stat-value">{stat.value}</h3>
              <p className="v1-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* V1 About */}
      <section className="v1-about">
        <div className="v1-about-grid">
          <div className="v1-about-text">
            <h2>Our Philosophy</h2>
            <p>{schoolData.about}</p>
            <Link to="/about" className="v1-link-arrow">Read Full Story <ArrowRight size={16}/></Link>
          </div>
          <div className="v1-about-features">
             <div className="v1-feature">
               <BookOpen size={32} className="v1-icon" />
               <h4>Modern Curriculum</h4>
             </div>
             <div className="v1-feature">
               <Users size={32} className="v1-icon" />
               <h4>Global Community</h4>
             </div>
             <div className="v1-feature">
               <Trophy size={32} className="v1-icon" />
               <h4>Award Winning</h4>
             </div>
          </div>
        </div>
      </section>

      {/* V1 Testimonials */}
      <section className="v1-testimonials">
        <h2>What Parents & Alumni Say</h2>
        <div className="v1-testimonials-grid">
          {schoolData.testimonials.map(t => (
            <div key={t.id} className="v1-testimonial-card">
              <Quote size={24} className="v1-quote-icon" />
              <p>"{t.text}"</p>
              <div className="v1-testimonial-author">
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

export default HomeVariant1;
