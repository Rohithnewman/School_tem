import React, { useState } from 'react';
import { schoolData } from '../../../data/schoolData';
import { Download, Bell } from 'lucide-react';
import './NoticesVariant3.css';

const NoticesVariant3 = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const categories = ['all', 'exam', 'holiday', 'fee', 'competition', 'emergency', 'general'];
  const filtered = activeFilter === 'all' ? schoolData.notices : schoolData.notices.filter(n => n.category === activeFilter);

  return (
    <div className="v3-dyn-container">
      <main className="v3-dyn-notices-main">
        <header className="v3-dyn-notices-header">
          <h1><span className="v3-highlight-coral">Notice</span> Board</h1>
          <p>All the latest circulars, schedules, and updates in one place.</p>
        </header>
        <div className="v3-dyn-notice-pills">
          {categories.map(cat => (
            <button key={cat} className={`v3-dyn-pill ${activeFilter === cat ? 'active' : ''}`} onClick={() => setActiveFilter(cat)}>{cat}</button>
          ))}
        </div>
        <div className="v3-dyn-notices-grid">
          {filtered.map(notice => (
            <div key={notice.id} className={`v3-dyn-notice-card ${notice.category === 'emergency' ? 'v3-emergency' : ''}`}>
              <Bell size={20} className="v3-bell" />
              <span className={`v3-dyn-cat-tag ${notice.category}`}>{notice.category}</span>
              <h3>{notice.title}</h3>
              <p className="v3-dyn-notice-date">{notice.date}</p>
              <button className="v3-dyn-btn small"><Download size={16} /> Download</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
export default NoticesVariant3;
