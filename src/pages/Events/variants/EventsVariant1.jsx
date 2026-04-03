import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { schoolData } from '../../../data/schoolData';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import './EventsVariant1.css';

const EventsVariant1 = () => {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? schoolData.events : schoolData.events.filter(e => e.status === filter);

  return (
    <div className="v1-events-container">
      <main className="v1-events-main">
        <header className="v1-events-header">
          <h1>Campus Events</h1>
          <p>Discover what's happening at {schoolData.name}. Join us for academic, athletic, and cultural gatherings.</p>
        </header>

        <div className="v1-events-filters">
          {['all','upcoming','past'].map(f => (
            <button key={f} className={`v1-event-filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="v1-events-grid">
          {filtered.map(event => (
            <article key={event.id} className="v1-event-card">
              <div className="v1-event-img-wrapper">
                <img src={event.image} alt={event.title} loading="lazy" />
                <span className={`v1-event-status ${event.status}`}>{event.status}</span>
              </div>
              <div className="v1-event-body">
                <div className="v1-event-meta">
                  <span className="v1-meta-item"><Calendar size={16}/> {event.date}</span>
                  <span className="v1-meta-item"><MapPin size={16}/> Main Campus</span>
                </div>
                <h2>{event.title}</h2>
                <p>{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default EventsVariant1;
