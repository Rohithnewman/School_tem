import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './FacilitiesVariant3.css';

const FacilitiesVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <nav className="v3-dyn-nav">
        <div className="v3-dyn-logo">
          <Link to="/"><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</Link>
        </div>
        <ul className="v3-dyn-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/academics">Academics</Link></li>
          <li><Link to="/facilities" style={{color: '#f43f5e'}}>Facilities</Link></li>
        </ul>
      </nav>

      <main className="v3-dyn-fac-main">
        <div className="v3-dyn-fac-header">
           <h1>Campus <span className="v3-highlight-teal">Hotspots</span></h1>
           <p>Modern amenities supporting world-class education.</p>
        </div>

        <div className="v3-dyn-fac-grid">
           {schoolData.facilities.map((fac, idx) => (
             <div key={idx} className={`v3-dyn-fac-card bg-${['teal','coral','mustard'][idx % 3]}`}>
                <h2>{fac.title}</h2>
                <div className="v3-fac-pill">{fac.desc}</div>
             </div>
           ))}
        </div>
      </main>
    </div>
  );
};

export default FacilitiesVariant3;
