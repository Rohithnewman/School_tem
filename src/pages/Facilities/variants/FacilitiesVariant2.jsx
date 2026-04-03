import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './FacilitiesVariant2.css';

const FacilitiesVariant2 = () => {
  return (
    <div className="v2-events-container">
      <nav className="v2-nav">
        <div className="v2-nav-inner">
          <div className="v2-logo">
            <div className="v2-crest">O</div>
            <span><Link to="/">SRI SARASWATHI</Link></span>
          </div>
          <ul className="v2-nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/academics">ACADEMICS</Link></li>
            <li><Link to="/facilities" style={{color: '#8e44ad', borderBottomColor: '#8e44ad'}}>FACILITIES</Link></li>
          </ul>
        </div>
      </nav>

      <section className="v2-fac-hero">
        <h1>Infrastructure & Facilities</h1>
        <hr className="v2-divider" />
      </section>

      <main className="v2-fac-body">
        <table className="v2-directory-table">
           <thead>
             <tr>
               <th>Facility Name</th>
               <th>Description</th>
             </tr>
           </thead>
           <tbody>
             {schoolData.facilities.map((fac, idx) => (
               <tr key={idx}>
                 <td><strong>{fac.title}</strong></td>
                 <td>{fac.desc}</td>
               </tr>
             ))}
           </tbody>
        </table>
      </main>
    </div>
  );
};

export default FacilitiesVariant2;
