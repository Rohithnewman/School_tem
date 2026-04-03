import React, { useState } from 'react';
import { schoolData } from '../../../data/schoolData';
import './GalleryVariant1.css';

const GalleryVariant1 = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const categories = ['all', 'campus', 'academic', 'cultural', 'sports'];
  const filtered = activeCategory === 'all' ? schoolData.gallery : schoolData.gallery.filter(img => img.category === activeCategory);

  return (
    <div className="v1-gal-container">
      <main className="v1-gal-main">
        <header className="v1-gal-header">
          <h1>Visual Journey</h1>
          <p>Explore our campus life, academic facilities, and vibrant student community.</p>
        </header>

        <div className="v1-gal-filters">
          {categories.map(cat => (
            <button key={cat} className={`v1-gal-filter-btn ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="v1-gal-masonry">
          {filtered.map((img, idx) => (
             <div key={img.id} className={`v1-gal-item ${idx % 3 === 0 ? 'large' : ''}`}>
               <img src={img.url} alt={img.type} loading="lazy" />
               <div className="v1-gal-overlay">
                  <span>{img.type}</span>
               </div>
             </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default GalleryVariant1;
