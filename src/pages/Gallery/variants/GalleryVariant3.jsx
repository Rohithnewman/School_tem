import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './GalleryVariant3.css';

const GalleryVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <nav className="v3-dyn-nav">
        <div className="v3-dyn-logo">
          <Link to="/"><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</Link>
        </div>
        <ul className="v3-dyn-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/gallery" style={{color: '#f43f5e'}}>Gallery</Link></li>
        </ul>
      </nav>

      <main className="v3-dyn-gal-main">
        <div className="v3-dyn-gal-header">
           <h1>Photo <span className="v3-highlight-mustard">Gallery</span></h1>
           <div className="v3-dyn-gal-tabs">
             <button className="v3-dyn-tab active">All</button>
             <button className="v3-dyn-tab">Campus</button>
             <button className="v3-dyn-tab">Academics</button>
           </div>
        </div>

        <div className="v3-dyn-gal-masonry">
           {schoolData.gallery.map((img, idx) => (
             <div key={img.id} className={`v3-dyn-gal-item ${idx % 4 === 0 ? 'large' : ''}`}>
               <img src={img.url} alt={img.type} />
               <div className="v3-dyn-gal-caption">
                 {img.type}
               </div>
             </div>
           ))}
        </div>
      </main>
    </div>
  );
};

export default GalleryVariant3;
