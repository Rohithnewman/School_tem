import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './AdmissionsVariant2.css';

const AdmissionsVariant2 = () => {
  return (
    <div className="v2-events-container"> {/* Reusing base container and nav logic */}
      <nav className="v2-nav">
        <div className="v2-nav-inner">
          <div className="v2-logo">
            <div className="v2-crest">O</div>
            <span><Link to="/">{schoolData.name.toUpperCase()}</Link></span>
          </div>
          <ul className="v2-nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/events">EVENTS</Link></li>
            <li><Link to="/admissions" style={{color: '#8e44ad', borderBottomColor: '#8e44ad'}}>ADMISSIONS</Link></li>
          </ul>
        </div>
      </nav>

      <section className="v2-adm-hero">
        <div className="v2-adm-hero-inner">
          <h1>Admissions Information</h1>
          <hr className="v2-divider" />
          <p>We welcome applications from outstanding candidates worldwide.</p>
        </div>
      </section>

      <main className="v2-adm-body">
        <div className="v2-adm-grid">
          <div className="v2-adm-text">
            <h2>Admissions Policy & Procedure</h2>
            <p>{schoolData.about}</p>
            <p>Our admissions committee conducts a holistic review of every application. We consider academic records, standardized test scores, extracurricular involvement, and letters of recommendation.</p>
            
            <h3>Tuition & Fees</h3>
            <table className="v2-table">
              <tbody>
                <tr>
                  <td>Lower School (K-5)</td>
                  <td>$24,000 / year</td>
                </tr>
                <tr>
                  <td>Middle School (6-8)</td>
                  <td>$28,000 / year</td>
                </tr>
                <tr>
                  <td>Upper School (9-12)</td>
                  <td>$32,000 / year</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <aside className="v2-adm-sidebar">
            <div className="v2-adm-box">
              <h3>Important Dates</h3>
              <ul>
                <li><strong>Sept 1:</strong> Applications Open</li>
                <li><strong>Jan 15:</strong> Priority Deadline</li>
                <li><strong>Mar 10:</strong> Decision Letters Sent</li>
              </ul>
              <button className="v2-btn-solid full">Apply Online</button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default AdmissionsVariant2;
