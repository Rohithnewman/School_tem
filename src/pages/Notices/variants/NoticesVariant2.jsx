import React, { useState } from 'react';
import { schoolData } from '../../../data/schoolData';
import './NoticesVariant2.css';

const NoticesVariant2 = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const categories = ['all', 'exam', 'holiday', 'fee', 'competition', 'emergency', 'general'];
  const filtered = activeFilter === 'all' ? schoolData.notices : schoolData.notices.filter(n => n.category === activeFilter);

  return (
    <div className="v2-notices-container">
      <section className="v2-notices-hero"><h1>Circulars & Notices</h1><hr className="v2-divider" /></section>
      <main className="v2-notices-body">
        <div className="v2-notice-cats">
          {categories.map(cat => (
            <button key={cat} className={`v2-cat-btn ${activeFilter === cat ? 'active' : ''}`} onClick={() => setActiveFilter(cat)}>{cat.toUpperCase()}</button>
          ))}
        </div>
        <table className="v2-notice-table">
          <thead><tr><th>Date</th><th>Subject</th><th>Type</th><th>Action</th></tr></thead>
          <tbody>
            {filtered.map(n => (
              <tr key={n.id} className={n.category === 'emergency' ? 'emergency-row' : ''}>
                <td className="v2-nt-date">{n.date}</td>
                <td>{n.title}</td>
                <td><span className={`v2-nt-type ${n.category}`}>{n.category}</span></td>
                <td><a href={n.pdfLink} className="v2-nt-dl">Download</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};
export default NoticesVariant2;
