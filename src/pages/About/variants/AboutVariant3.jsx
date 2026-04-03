import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { Quote } from 'lucide-react';
import './AboutVariant3.css';

const AboutVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <nav className="v3-dyn-nav">
        <div className="v3-dyn-logo">
          <Link to="/"><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</Link>
        </div>
        <ul className="v3-dyn-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about" style={{color: '#f43f5e'}}>About</Link></li>
          <li><Link to="/academics">Academics</Link></li>
        </ul>
      </nav>

      <main className="v3-dyn-abt-main">
        <div className="v3-dyn-abt-header">
           <h1>The <span className="v3-highlight-coral">Foundation</span></h1>
           <p>Building the leaders of tomorrow.</p>
        </div>

        <div className="v3-dyn-abt-history-blob">
           <h2>Our History</h2>
           <p>{schoolData.leadership.history}</p>
        </div>

        <div className="v3-dyn-abt-leaders">
           <div className="v3-dyn-leader-blob bg-mustard">
              <span className="v3-abt-role">Correspondent</span>
              <h3>{schoolData.leadership.correspondent.name}</h3>
              <p>"{schoolData.leadership.correspondent.message}"</p>
           </div>
           <div className="v3-dyn-leader-blob bg-teal">
              <span className="v3-abt-role">Principal</span>
              <h3>{schoolData.leadership.principal.name}</h3>
              <p>"{schoolData.leadership.principal.message}"</p>
           </div>
        </div>
      </main>
    </div>
  );
};

export default AboutVariant3;
