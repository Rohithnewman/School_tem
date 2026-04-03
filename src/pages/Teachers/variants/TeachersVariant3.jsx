import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './TeachersVariant3.css';

const TeachersVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <nav className="v3-dyn-nav">
        <div className="v3-dyn-logo">
          <Link to="/"><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</Link>
        </div>
        <ul className="v3-dyn-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/academics">Academics</Link></li>
          <li><Link to="/teachers" style={{color: '#f43f5e'}}>Faculty</Link></li>
        </ul>
      </nav>

      <main className="v3-dyn-tch-main">
        <div className="v3-dyn-tch-header">
           <h1>Meet Our <span className="v3-highlight-teal">Faculty</span></h1>
           <p>Guiding the leaders of tomorrow with dedication and expertise.</p>
        </div>

        <div className="v3-dyn-tch-grid">
           {schoolData.teachers.map((teacher, index) => (
              <div key={teacher.id} className={`v3-dyn-tch-card style-${index % 3}`}>
                 <div className="v3-dyn-tch-avatar">
                   <img src={teacher.image} alt={teacher.name} />
                 </div>
                 <h3>{teacher.name}</h3>
                 <span className="v3-dyn-tch-dept">{teacher.department}</span>
                 <p>{teacher.bio}</p>
              </div>
           ))}
        </div>
      </main>
    </div>
  );
};

export default TeachersVariant3;
