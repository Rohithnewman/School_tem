import React, { useState } from 'react';
import { schoolData } from '../../../data/schoolData';
import { FileText, Download, Filter } from 'lucide-react';
import './NoticesVariant1.css';

const NoticesVariant1 = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const categories = ['all', 'exam', 'holiday', 'fee', 'competition', 'emergency', 'general'];
  const filtered = activeFilter === 'all' ? schoolData.notices : schoolData.notices.filter(n => n.category === activeFilter);

  return (
    <div className="v1-notices-container">
      <main className="v1-notices-main">
        <header className="v1-notices-header">
          <h1>Notice Board</h1>
          <p>Stay updated with the latest circulars, schedules, and important announcements.</p>
        </header>

        <div className="v1-notices-filters">
          {categories.map(cat => (
            <button key={cat} className={`v1-filter-btn ${activeFilter === cat ? 'active' : ''}`} onClick={() => setActiveFilter(cat)}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="v1-notices-list">
          {filtered.map(notice => (
            <article key={notice.id} className={`v1-notice-row ${notice.category === 'emergency' ? 'emergency' : ''}`}>
              <div className="v1-notice-icon"><FileText size={22} /></div>
              <div className="v1-notice-content">
                <h3>{notice.title}</h3>
                <span className="v1-notice-date">{notice.date}</span>
                <span className={`v1-notice-badge ${notice.category}`}>{notice.category}</span>
              </div>
              <button className="v1-notice-download"><Download size={18} /> PDF</button>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};

export default NoticesVariant1;
