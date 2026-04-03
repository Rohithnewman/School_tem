import React from 'react';
import { schoolData } from '../../../data/schoolData';
import './ActivitiesVariant3.css';

const ActivitiesVariant3 = () => {
  const { sports, cultural, clubs } = schoolData.activities;
  return (
    <div className="v3-dyn-container">
      <main className="v3-dyn-act-main">
        <header className="v3-dyn-act-header"><h1>Beyond <span className="v3-highlight-coral">Books</span></h1><p>Sports, Arts, Clubs — Our students shine everywhere.</p></header>
        <section className="v3-act-section"><h2>🏆 Sports Arena</h2>
          <div className="v3-act-grid">{sports.map((s, i) => (<div key={i} className="v3-dyn-act-blob"><span className="v3-act-icon">{s.icon}</span><h3>{s.name}</h3><p>{s.achievements}</p></div>))}</div>
        </section>
        <section className="v3-act-section"><h2>🎭 Cultural Stage</h2>
          <div className="v3-act-grid">{cultural.map((c, i) => (<div key={i} className="v3-dyn-act-blob"><span className="v3-act-icon">{c.icon}</span><h3>{c.name}</h3><p>{c.desc}</p></div>))}</div>
        </section>
        <section className="v3-act-section"><h2>🧪 Clubs & Labs</h2>
          <div className="v3-act-grid">{clubs.map((cl, i) => (<div key={i} className="v3-dyn-act-blob"><span className="v3-act-icon">{cl.icon}</span><h3>{cl.name}</h3><p>{cl.desc}</p></div>))}</div>
        </section>
      </main>
    </div>
  );
};
export default ActivitiesVariant3;
