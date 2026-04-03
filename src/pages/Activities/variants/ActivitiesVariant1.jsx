import React from 'react';
import { schoolData } from '../../../data/schoolData';
import { Trophy, Music, BookOpen } from 'lucide-react';
import './ActivitiesVariant1.css';

const ActivitiesVariant1 = () => {
  const { sports, cultural, clubs } = schoolData.activities;
  return (
    <div className="v1-act-container">
      <main className="v1-act-main">
        <header className="v1-act-header"><h1>Co-Curricular Activities</h1><p>Holistic development beyond the classroom — sports, arts, and leadership.</p></header>
        <section className="v1-act-section">
          <h2><Trophy size={24} /> Sports & Athletics</h2>
          <div className="v1-act-grid">{sports.map((s, i) => (<div key={i} className="v1-act-card"><span className="v1-act-emoji">{s.icon}</span><h3>{s.name}</h3><p>{s.achievements}</p></div>))}</div>
        </section>
        <section className="v1-act-section">
          <h2><Music size={24} /> Cultural Programs</h2>
          <div className="v1-act-grid">{cultural.map((c, i) => (<div key={i} className="v1-act-card"><span className="v1-act-emoji">{c.icon}</span><h3>{c.name}</h3><p>{c.desc}</p></div>))}</div>
        </section>
        <section className="v1-act-section">
          <h2><BookOpen size={24} /> Clubs & Societies</h2>
          <div className="v1-act-grid">{clubs.map((cl, i) => (<div key={i} className="v1-act-card"><span className="v1-act-emoji">{cl.icon}</span><h3>{cl.name}</h3><p>{cl.desc}</p></div>))}</div>
        </section>
      </main>
    </div>
  );
};
export default ActivitiesVariant1;
