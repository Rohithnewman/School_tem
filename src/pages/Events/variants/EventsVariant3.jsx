import React from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { Calendar, Tag } from 'lucide-react';
import './EventsVariant3.css';

const EventsVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <nav className="v3-dyn-nav">
        <div className="v3-dyn-logo">
          <Link to="/"><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</Link>
        </div>
        <ul className="v3-dyn-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/academics">Academics</Link></li>
          <li><Link to="/events" style={{color: '#f43f5e'}}>Events</Link></li>
        </ul>
      </nav>

      <main className="v3-dyn-events-main">
        <header className="v3-dyn-events-header">
          <h1>School <span className="v3-highlight-teal">Events</span></h1>
          <p>Stay updated with our vibrant campus life. From Pongal Vizha to Annual Day, there's always something exciting happening.</p>
        </header>

        <div className="v3-dyn-events-grid">
          {schoolData.events.map((event, i) => (
            <div key={event.id} className="v3-dyn-event-card">
              <div className="v3-dyn-ecard-img">
                <img src={event.image} alt={event.title} />
                <div className="v3-dyn-ecard-date-badge">
                  <strong>{event.date.split(' ')[1].replace(',', '')}</strong>
                  <span>{event.date.split(' ')[0].substring(0,3)}</span>
                </div>
              </div>
              <div className="v3-dyn-ecard-body">
                <h2>{event.title}</h2>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default EventsVariant3;
