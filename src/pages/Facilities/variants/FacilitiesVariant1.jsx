import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { MonitorPlay, FlaskConical, Bus, Library, Theater, Dumbbell, UtensilsCrossed, HeartPulse, Cctv, Monitor } from 'lucide-react';
import './FacilitiesVariant1.css';

const iconMap = { MonitorPlay, FlaskConical, Bus, Library, Theater, Dumbbell, UtensilsCrossed, HeartPulse, Cctv, Monitor };

const FacilitiesVariant1 = () => {
  return (
    <div className="v1-fac-container">
      <main className="v1-fac-main">
        <header className="v1-fac-header">
           <h1>Campus Facilities</h1>
           <p>State-of-the-art infrastructure facilitating holistic student development.</p>
        </header>

        <div className="v1-fac-grid">
           {schoolData.facilities.map((fac, idx) => {
              const Icon = iconMap[fac.icon] || MonitorPlay;
              return (
                <div key={idx} className="v1-fac-card">
                   {fac.image && <div className="v1-fac-img-wrap"><img src={fac.image} alt={fac.title} loading="lazy" /></div>}
                   <div className="v1-fac-card-body">
                     <div className="v1-fac-icon-wrap"><Icon size={28} /></div>
                     <h3>{fac.title}</h3>
                     <p>{fac.desc}</p>
                   </div>
                </div>
              );
           })}
        </div>
      </main>
    </div>
  );
};

export default FacilitiesVariant1;
