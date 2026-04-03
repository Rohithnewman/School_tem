import React from 'react';
import { schoolData } from '../../../data/schoolData';
import { Trophy, Zap } from 'lucide-react';
import './ResultsVariant3.css';

const ResultsVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <main className="v3-dyn-results-main">
        <header className="v3-dyn-results-header">
          <h1><span className="v3-highlight-coral">Results</span> & Glory</h1>
          <p>Our students consistently dominate the Samacheer Kalvi board exams.</p>
        </header>
        <div className="v3-dyn-toppers-grid">
          {schoolData.achievements.map((a, idx) => (
            <div key={idx} className="v3-dyn-topper-card">
              <img src={a.topperImage} alt={a.topper} className="v3-dyn-topper-img" />
              <span className="v3-dyn-year-pill">{a.year}</span>
              <h3>{a.exam}</h3>
              <div className="v3-dyn-score-row">
                <div className="v3-score-chip bg-teal"><strong>{a.passPercent}</strong><small>Pass</small></div>
                <div className="v3-score-chip bg-mustard"><strong>{a.centums}</strong><small>Centums</small></div>
                <div className="v3-score-chip bg-coral"><strong>{a.topScore}</strong><small>Top</small></div>
              </div>
              <p className="v3-dyn-topper-label"><Trophy size={16} /> {a.topper}</p>
            </div>
          ))}
        </div>
        <section className="v3-dyn-comp-section">
          <h2><Zap size={28} /> Competitive Triumphs</h2>
          <div className="v3-dyn-comp-pills">
            {schoolData.competitiveResults.map((c, idx) => (
              <div key={idx} className="v3-dyn-comp-blob">
                <h3>{c.exam}</h3>
                <p><strong>{c.qualified}</strong> Qualified</p>
                <span className="v3-dyn-rank-highlight">{c.topRank}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
export default ResultsVariant3;
