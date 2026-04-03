import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { FileText, MessagesSquare, CheckCircle, Download, AlertCircle } from 'lucide-react';
import './AdmissionsVariant1.css';

const AdmissionsVariant1 = () => {
  return (
    <div className="v1-adm-container">
      <div className="v1-adm-content">
        <div className="v1-adm-header">
          <h1>Join Our Legacy</h1>
          <p>The journey to excellence begins here. Follow our streamlined application process for the 2026-27 intake.</p>
        </div>

        <div className="v1-adm-steps">
          <div className="v1-step-card"><div className="v1-step-icon"><FileText size={32} /></div><h3>1. Submit Application</h3><p>Complete the online form and upload required transcripts.</p></div>
          <div className="v1-step-card"><div className="v1-step-icon"><MessagesSquare size={32} /></div><h3>2. Entrance Test & Interview</h3><p>Written aptitude test for Classes III and above, followed by a family interaction.</p></div>
          <div className="v1-step-card"><div className="v1-step-icon"><CheckCircle size={32} /></div><h3>3. Enrollment</h3><p>Receive your admission confirmation and complete fee payment.</p></div>
        </div>

        {/* Fee Structure */}
        <section className="v1-adm-fee-section">
          <h2>Fee Structure (Annual) — 2026-27</h2>
          <div className="v1-fee-table-wrap">
            <table className="v1-fee-table">
              <thead><tr><th>Class</th><th>Tuition Fee</th><th>Total (Incl. Others)</th></tr></thead>
              <tbody>
                {schoolData.feeStructure.map((f, i) => (
                  <tr key={i}><td>{f.class}</td><td>{f.tuition}</td><td className="v1-fee-total">{f.total}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="v1-fee-note"><AlertCircle size={14} /> Total includes Tuition, Lab Fee, Library, Sports, and Activity charges. Transport fee extra.</p>
        </section>

        {/* Documents Required */}
        <section className="v1-adm-docs-section">
          <h2>Documents Required</h2>
          <ul className="v1-docs-list">
            {schoolData.admissionDocuments.map((doc, i) => (
              <li key={i}><CheckCircle size={16} className="v1-doc-check" /> {doc}</li>
            ))}
          </ul>
        </section>

        {/* Age Criteria */}
        <section className="v1-adm-age-section">
          <h2>Age Criteria</h2>
          <div className="v1-age-grid">
            {schoolData.ageCriteria.map((a, i) => (
              <div key={i} className="v1-age-card"><strong>{a.class}</strong><span>{a.age}</span></div>
            ))}
          </div>
          <p className="v1-fee-note"><AlertCircle size={14} /> Age as on June 1st of the admission year.</p>
        </section>

        <div className="v1-adm-cta">
          <Link to="/contact" className="v1-btn-primary large">Start Your Application</Link>
          <p className="v1-adm-deadline">Deadline for 2026-27 Intake: May 30, 2026</p>
        </div>
      </div>
    </div>
  );
};

export default AdmissionsVariant1;
