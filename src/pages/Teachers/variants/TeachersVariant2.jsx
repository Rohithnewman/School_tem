import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './TeachersVariant2.css';

const TeachersVariant2 = () => {
  return (
    <div className="v2-tch-container">
      <nav className="v2-nav">
        <div className="v2-nav-inner">
          <div className="v2-logo">
            <div className="v2-crest">O</div>
            <span><Link to="/">{schoolData.name.toUpperCase()}</Link></span>
          </div>
          <ul className="v2-nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/admissions">ADMISSIONS</Link></li>
            <li><Link to="/teachers" style={{color: '#8e44ad', borderBottomColor: '#8e44ad'}}>FACULTY</Link></li>
          </ul>
        </div>
      </nav>

      <section className="v2-tch-hero">
        <h1>Faculty & Staff Directory</h1>
        <hr className="v2-divider" />
      </section>

      <main className="v2-tch-body">
        <table className="v2-directory-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Biography</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {schoolData.teachers.map(teacher => (
              <tr key={teacher.id}>
                <td className="v2-tch-name">
                  <div className="v2-tch-avatar" style={{backgroundImage: `url(${teacher.image})`}}></div>
                  <strong>{teacher.name}</strong>
                </td>
                <td>{teacher.department}</td>
                <td className="v2-tch-bio-cell">{teacher.bio}</td>
                <td><button className="v2-btn-link">Email</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default TeachersVariant2;
