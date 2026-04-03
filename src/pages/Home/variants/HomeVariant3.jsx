import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { PlayCircle, Award, Star, BookOpen } from 'lucide-react';
import './HomeVariant3.css';

const HomeVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      {/* V3 Dynamic Nav */}
      <nav className="v3-dyn-nav">
        <div className="v3-dyn-logo">
          <Link to="/"><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</Link>
        </div>
        <ul className="v3-dyn-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/academics">Academics</Link></li>
          <li><Link to="/events">Events</Link></li>
          <li><Link to="/admissions">Admissions</Link></li>
        </ul>
        <button className="v3-dyn-btn primary">Apply Now</button>
      </nav>

      {/* V3 Dynamic Hero */}
      <header className="v3-dyn-hero">
         <div className="v3-dyn-hero-text">
           <div className="v3-dyn-pill"><Star size={16}/> UKG to 12th Standard</div>
           <h1 className="v3-dyn-title">
             Education that<br/> Sparks <span className="v3-highlight-coral">Joy</span>.
           </h1>
           <p className="v3-dyn-subtitle">{schoolData.tagline}</p>
           <div className="v3-dyn-actions">
              <button className="v3-dyn-btn primary large">Explore Campus</button>
              <button className="v3-dyn-btn secondary large"><PlayCircle size={20}/> Watch Video</button>
           </div>
         </div>
         <div className="v3-dyn-hero-visual">
            <div className="v3-dyn-blob-shape">
               <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800" alt="Students" />
            </div>
            <div className="v3-dyn-floating-card top-right">
               <Award size={24} color="#f59e0b"/>
               <div>
                 <strong>100%</strong>
                 <span>Pass Rate</span>
               </div>
            </div>
            <div className="v3-dyn-floating-card bottom-left">
               <BookOpen size={24} color="#06b6d4"/>
               <div>
                 <strong>Samacheer</strong>
                 <span>Syllabus</span>
               </div>
            </div>
         </div>
      </header>

      {/* V3 Stats */}
      <section className="v3-dyn-stats">
        {schoolData.stats.map((s, i) => (
          <div key={i} className="v3-dyn-stat-blob"><strong>{s.value}</strong><span>{s.label}</span></div>
        ))}
      </section>

      {/* V3 Testimonials */}
      <section className="v3-dyn-testimonials">
        <h2>Voices of <span className="v3-highlight-coral">Trust</span></h2>
        <div className="v3-dyn-testimonials-grid">
          {schoolData.testimonials.map(t => (
            <div key={t.id} className="v3-dyn-testimonial-card">
              <p>"{t.text}"</p>
              <div className="v3-dyn-testi-author"><img src={t.image} alt={t.author} /><div><strong>{t.author}</strong><span>{t.role}</span></div></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeVariant3;
