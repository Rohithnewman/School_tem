import React from 'react';
import { schoolData } from '../../../data/schoolData';
import { Trophy, Star, Award } from 'lucide-react';
import './ResultsVariant1.css';

const ResultsVariant1 = () => {
  return (
    <div className="v1-results-container">
      <main className="v1-results-main">
        <header className="v1-results-header">
          <h1>Results & Achievements</h1>
          <p>A legacy of academic excellence — consistently producing State Board toppers.</p>
        </header>

        <section className="v1-results-toppers">
          <h2>Board Exam Performance</h2>
          <div className="v1-results-grid">
            {schoolData.achievements.map((a, idx) => (
              <div key={idx} className="v1-result-card">
                <img src={a.topperImage} alt={a.topper} className="v1-topper-img" />
                <div className="v1-result-info">
                  <span className="v1-result-year">{a.year}</span>
                  <h3>{a.exam}</h3>
                  <div className="v1-result-stats">
                    <div><strong>{a.passPercent}</strong><span>Pass Rate</span></div>
                    <div><strong>{a.centums}</strong><span>Centums</span></div>
                    <div><strong>{a.topScore}</strong><span>Top Score</span></div>
                  </div>
                  <p className="v1-topper-name"><Trophy size={16} /> Topper: {a.topper}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="v1-competitive-section">
          <h2>Competitive Exam Results (2025-26)</h2>
          <div className="v1-comp-grid">
            {schoolData.competitiveResults.map((c, idx) => (
              <div key={idx} className="v1-comp-card">
                <Award size={28} className="v1-comp-icon" />
                <h3>{c.exam}</h3>
                <p><strong>{c.qualified}</strong> Students Qualified</p>
                <p className="v1-comp-rank">Best: {c.topRank}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
export default ResultsVariant1;
