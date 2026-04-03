import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { Linkedin, Mail } from 'lucide-react';
import './TeachersVariant1.css';

const TeachersVariant1 = () => {
  return (
    <div className="v1-tch-container">
      <nav className="v1-nav">
        <div className="v1-nav-inner">
          <div className="v1-logo"><Link to="/">{schoolData.name}</Link></div>
          <ul className="v1-nav-links">
            <li><Link to="/">Explore</Link></li>
            <li><Link to="/admissions">Admissions</Link></li>
            <li><Link to="/teachers" style={{color: '#3b82f6'}}>Faculty</Link></li>
          </ul>
        </div>
      </nav>

      <main className="v1-tch-main">
        <header className="v1-tch-header">
          <h1>Our Faculty</h1>
          <p>Meet the brilliant minds shaping our students' futures.</p>
        </header>

        <div className="v1-tch-grid">
          {schoolData.teachers.map(teacher => (
            <div key={teacher.id} className="v1-tch-card">
              <div className="v1-tch-img">
                <img src={teacher.image} alt={teacher.name} loading="lazy" />
              </div>
              <div className="v1-tch-info">
                <h3>{teacher.name}</h3>
                <span className="v1-tch-dept">{teacher.department}</span>
                <p>{teacher.bio}</p>
                <div className="v1-tch-socials">
                  <a href="#"><Mail size={18}/></a>
                  <a href="#"><Linkedin size={18}/></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default TeachersVariant1;
