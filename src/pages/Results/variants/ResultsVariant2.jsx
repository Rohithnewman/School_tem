import React from 'react';
import { schoolData } from '../../../data/schoolData';
import './ResultsVariant2.css';

const ResultsVariant2 = () => {
  return (
    <div className="v2-results-container">
      <section className="v2-results-hero"><h1>Academic Scorecard</h1><hr className="v2-divider" /></section>
      <main className="v2-results-body">
        <h2>Board Examination Results</h2>
        <table className="v2-results-table">
          <thead><tr><th>Year</th><th>Examination</th><th>Pass %</th><th>Centums</th><th>Top Score</th><th>Topper</th></tr></thead>
          <tbody>
            {schoolData.achievements.map((a, idx) => (
              <tr key={idx}><td>{a.year}</td><td>{a.exam}</td><td className="v2-pass">{a.passPercent}</td><td>{a.centums}</td><td>{a.topScore}</td><td className="v2-topper-name">{a.topper}</td></tr>
            ))}
          </tbody>
        </table>
        <h2 style={{marginTop: '4rem'}}>Competitive Examinations</h2>
        <table className="v2-results-table">
          <thead><tr><th>Exam</th><th>Year</th><th>Students Qualified</th><th>Best Rank</th></tr></thead>
          <tbody>
            {schoolData.competitiveResults.map((c, idx) => (
              <tr key={idx}><td>{c.exam}</td><td>{c.year}</td><td>{c.qualified}</td><td className="v2-rank">{c.topRank}</td></tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};
export default ResultsVariant2;
