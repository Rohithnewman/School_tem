import React from 'react';
import { schoolData } from '../../../data/schoolData';
import './ActivitiesVariant2.css';

const ActivitiesVariant2 = () => {
  const { sports, cultural, clubs } = schoolData.activities;
  return (
    <div className="v2-act-container">
      <section className="v2-act-hero"><h1>Extra-Curricular Programme</h1><hr className="v2-divider" /></section>
      <main className="v2-act-body">
        <h2>Sports & Athletics</h2>
        <table className="v2-act-table"><thead><tr><th>Sport</th><th>Achievements</th></tr></thead>
          <tbody>{sports.map((s, i) => (<tr key={i}><td>{s.icon} {s.name}</td><td>{s.achievements}</td></tr>))}</tbody>
        </table>
        <h2>Cultural Activities</h2>
        <div className="v2-act-list">{cultural.map((c, i) => (<div key={i} className="v2-act-item"><h3>{c.icon} {c.name}</h3><p>{c.desc}</p></div>))}</div>
        <h2>Clubs & Societies</h2>
        <div className="v2-act-list">{clubs.map((cl, i) => (<div key={i} className="v2-act-item"><h3>{cl.icon} {cl.name}</h3><p>{cl.desc}</p></div>))}</div>
      </main>
    </div>
  );
};
export default ActivitiesVariant2;
