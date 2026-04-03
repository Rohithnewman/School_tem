import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { BookOpen, Target, GraduationCap } from 'lucide-react';
import './AcademicsVariant1.css';

const AcademicsVariant1 = () => {
  return (
    <div className="v1-acad-container">
      <nav className="v1-nav">
        <div className="v1-nav-inner">
          <div className="v1-logo"><Link to="/">{schoolData.name}</Link></div>
          <ul className="v1-nav-links">
            <li><Link to="/">Explore</Link></li>
            <li><Link to="/academics" style={{color: '#3b82f6'}}>Academics</Link></li>
            <li><Link to="/facilities">Facilities</Link></li>
          </ul>
        </div>
      </nav>

      <main className="v1-acad-main">
        <header className="v1-acad-header">
          <h1>Curriculum Framework</h1>
          <p>A comprehensive educational journey from UKG to 12th Standard based on Samacheer Kalvi state board syllabus.</p>
        </header>

        <div className="v1-acad-stages">
           {schoolData.academics.map(stage => (
             <div key={stage.id} className="v1-acad-stage-card">
                <h3>{stage.stage}</h3>
                <span className="v1-acad-grades">{stage.grades}</span>
                <p>{stage.desc}</p>
             </div>
           ))}
        </div>
      </main>
    </div>
  );
};

export default AcademicsVariant1;
