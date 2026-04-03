import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import './EventsVariant2.css';

const EventsVariant2 = () => {
  return (
    <div className="v2-events-container">
      <nav className="v2-nav">
        <div className="v2-nav-inner">
          <div className="v2-logo">
            <div className="v2-crest">O</div>
            <span><Link to="/">{schoolData.name.toUpperCase()}</Link></span>
          </div>
          <ul className="v2-nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/events" style={{color: '#8e44ad', borderBottomColor: '#8e44ad'}}>EVENTS</Link></li>
            <li><Link to="/admissions">ADMISSIONS</Link></li>
          </ul>
        </div>
      </nav>

      <section className="v2-events-hero">
        <h1>Academic Calendar & Events</h1>
        <hr className="v2-divider" />
      </section>

      <main className="v2-events-list">
        {schoolData.events.map((event, index) => (
          <div key={event.id} className="v2-event-row">
            <div className="v2-event-date-block">
              <span className="v2-day">{event.date.split(' ')[1].replace(',', '')}</span>
              <span className="v2-month">{event.date.split(' ')[0]}</span>
            </div>
            <div className="v2-event-details">
              <h2>{event.title}</h2>
              <p>{event.description}</p>
              <div className="v2-event-actions">
                <button className="v2-btn-link">View Details</button>
                <button className="v2-btn-solid">Register</button>
              </div>
            </div>
            {index % 2 === 0 && (
               <div className="v2-event-visual" style={{backgroundImage: `url(${event.image})`}}></div>
            )}
          </div>
        ))}

        <div className="v2-announcements">
          <h3>Bulletin Board</h3>
          <ul className="v2-bulletin">
            {schoolData.announcements.map(ann => (
              <li key={ann.id}>
                <strong>{ann.date}</strong> &mdash; {ann.title}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

export default EventsVariant2;
