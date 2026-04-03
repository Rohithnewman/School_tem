import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { BookOpen } from 'lucide-react';
import './AcademicsVariant3.css';

const AcademicsVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <nav className="v3-dyn-nav">
        <div className="v3-dyn-logo">
          <Link to="/"><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</Link>
        </div>
        <ul className="v3-dyn-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/academics" style={{color: '#f43f5e'}}>Academics</Link></li>
          <li><Link to="/facilities">Facilities</Link></li>
        </ul>
      </nav>

      <main className="v3-dyn-acad-main">
        <div className="v3-dyn-acad-header">
           <h1>Academic <span className="v3-highlight-mustard">Pathways</span></h1>
           <p>Charting the course from Kindergarten to Higher Secondary in the Samacheer syllabus.</p>
        </div>

        <div className="v3-dyn-acad-timeline">
           {schoolData.academics.map((acad, idx) => (
             <div key={acad.id} className="v3-dyn-acad-node">
                <div className={`v3-dyn-acad-circle bg-${['teal','coral','mustard'][idx % 3]}`}>
                   <BookOpen size={24} color="#fff"/>
                </div>
                <div className="v3-dyn-acad-content">
                  <span className={`v3-dyn-acad-badge text-${['teal','coral','mustard'][idx % 3]}`}>{acad.grades}</span>
                  <h2>{acad.stage}</h2>
                  <p>{acad.desc}</p>
                </div>
             </div>
           ))}
        </div>
      </main>
    </div>
  );
};

export default AcademicsVariant3;
