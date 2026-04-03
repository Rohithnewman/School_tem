import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './GalleryVariant2.css';

const GalleryVariant2 = () => {
  return (
    <div className="v2-events-container">
      <nav className="v2-nav">
        <div className="v2-nav-inner">
          <div className="v2-logo">
            <div className="v2-crest">O</div>
            <span><Link to="/">{schoolData.name.toUpperCase()}</Link></span>
          </div>
          <ul className="v2-nav-links">
            <li><Link to="/teachers">FACULTY</Link></li>
            <li><Link to="/gallery" style={{color: '#8e44ad', borderBottomColor: '#8e44ad'}}>GALLERY</Link></li>
            <li><Link to="/admissions">ADMISSIONS</Link></li>
          </ul>
        </div>
      </nav>

      <section className="v2-gal-hero">
        <h1>Campus Archives</h1>
        <hr className="v2-divider" />
      </section>

      <main className="v2-gal-body">
         <div className="v2-gal-classic-grid">
           {schoolData.gallery.map(img => (
             <figure key={img.id} className="v2-figure">
               <img src={img.url} alt={img.type} />
               <figcaption className="v2-figcaption">
                 <strong>{img.type} Image Archive</strong>
                 <span>{schoolData.name}</span>
               </figcaption>
             </figure>
           ))}
         </div>
      </main>
    </div>
  );
};

export default GalleryVariant2;
