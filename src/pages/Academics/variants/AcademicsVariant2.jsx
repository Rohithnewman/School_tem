import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './AcademicsVariant2.css';

const AcademicsVariant2 = () => {
  return (
    <div className="v2-events-container">
      <nav className="v2-nav">
        <div className="v2-nav-inner">
          <div className="v2-logo">
            <div className="v2-crest">O</div>
            <span><Link to="/">SRI SARASWATHI</Link></span>
          </div>
          <ul className="v2-nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/academics" style={{color: '#8e44ad', borderBottomColor: '#8e44ad'}}>ACADEMICS</Link></li>
            <li><Link to="/facilities">FACILITIES</Link></li>
          </ul>
        </div>
      </nav>

      <section className="v2-acad-hero">
        <h1>Academics & Curriculum</h1>
        <hr className="v2-divider" />
      </section>

      <main className="v2-acad-body">
        <div className="v2-acad-list">
          {schoolData.academics.map(acad => (
             <article key={acad.id} className="v2-acad-box">
                <h2>{acad.stage} <span>[{acad.grades}]</span></h2>
                <p>{acad.desc}</p>
             </article>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AcademicsVariant2;
