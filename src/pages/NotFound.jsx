import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div style={{
      minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Inter', sans-serif", textAlign: 'center', padding: '2rem 1.25rem', background: '#f8fafc'
    }}>
      <div style={{ fontSize: 'clamp(6rem, 15vw, 10rem)', fontWeight: 900, color: '#e5e7eb', lineHeight: 1, fontFamily: "'Playfair Display', serif" }}>404</div>
      <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 800, color: '#111827', margin: '1rem 0' }}>Page Not Found</h1>
      <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '500px', lineHeight: 1.6, marginBottom: '2rem' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#111827', color: 'white',
          padding: '0.85rem 2rem', borderRadius: '99px', textDecoration: 'none', fontWeight: 600, transition: 'all 0.3s'
        }}>
          <Home size={18} /> Go Home
        </Link>
        <button onClick={() => window.history.back()} style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: '#4b5563',
          padding: '0.85rem 2rem', borderRadius: '99px', border: '2px solid #e5e7eb', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit'
        }}>
          <ArrowLeft size={18} /> Go Back
        </button>
      </div>
    </div>
  );
};

export default NotFound;
