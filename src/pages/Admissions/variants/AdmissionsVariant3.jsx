import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { FilePlus, Edit3, Send } from 'lucide-react';
import './AdmissionsVariant3.css';

const AdmissionsVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <nav className="v3-dyn-nav">
        <div className="v3-dyn-logo">
          <Link to="/"><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</Link>
        </div>
        <ul className="v3-dyn-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/academics">Academics</Link></li>
          <li><Link to="/admissions" style={{color: '#f43f5e'}}>Admissions</Link></li>
        </ul>
      </nav>

      <main className="v3-dyn-adm-main">
         <div className="v3-dyn-adm-hero">
            <h1>Join the <span className="v3-highlight-mustard">Family</span>.</h1>
            <p className="v3-dyn-adm-tag">UKG to 12th Standard Admissions Now Open</p>
         </div>

         <div className="v3-dyn-steps-track">
            <div className="v3-dyn-step-card">
               <div className="v3-dyn-step-num bg-teal">1</div>
               <h3>Application</h3>
               <p>Purchase the application form from the school office or apply online.</p>
               <FilePlus size={40} className="v3-dyn-step-icon text-teal"/>
            </div>
            <div className="v3-dyn-step-card">
               <div className="v3-dyn-step-num bg-coral">2</div>
               <h3>Entrance Test</h3>
               <p>A basic assessment for primary classes and subject tests for Higher Secondary groups.</p>
               <Edit3 size={40} className="v3-dyn-step-icon text-coral"/>
            </div>
            <div className="v3-dyn-step-card">
               <div className="v3-dyn-step-num bg-mustard">3</div>
               <h3>Enrollment</h3>
               <p>Submit TC, birth certificate, and finalize the admission process.</p>
               <Send size={40} className="v3-dyn-step-icon text-mustard"/>
            </div>
         </div>

         <div className="v3-dyn-adm-cta-box">
           <h2>Ready for the next step?</h2>
           <button className="v3-dyn-btn primary large">Apply Online Generator</button>
         </div>
      </main>
    </div>
  );
};

export default AdmissionsVariant3;
