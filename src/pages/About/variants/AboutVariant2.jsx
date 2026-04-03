import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './AboutVariant2.css';

const AboutVariant2 = () => {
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
            <li><Link to="/about" style={{color: '#8e44ad', borderBottomColor: '#8e44ad'}}>ABOUT US</Link></li>
            <li><Link to="/academics">ACADEMICS</Link></li>
          </ul>
        </div>
      </nav>

      <section className="v2-abt-hero">
        <h1>Legacy & Leadership</h1>
        <hr className="v2-divider" />
      </section>

      <main className="v2-abt-body">
         <article className="v2-abt-article">
            <h2>School History</h2>
            <p className="v2-dropcap">{schoolData.leadership.history}</p>
         </article>

         <div className="v2-abt-desk-wrapper">
            <div className="v2-abt-desk">
               <h3>From the Correspondent's Desk</h3>
               <strong>{schoolData.leadership.correspondent.name}</strong>
               <blockquote>{schoolData.leadership.correspondent.message}</blockquote>
            </div>
            <div className="v2-abt-desk">
               <h3>Principal's Message</h3>
               <strong>{schoolData.leadership.principal.name}</strong>
               <blockquote>{schoolData.leadership.principal.message}</blockquote>
            </div>
         </div>
      </main>
    </div>
  );
};

export default AboutVariant2;
