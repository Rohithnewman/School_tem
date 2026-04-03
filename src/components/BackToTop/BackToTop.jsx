import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import './BackToTop.css';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);
  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <button className={`back-to-top ${visible ? 'show' : ''}`} onClick={scrollUp} aria-label="Back to top">
      <ArrowUp size={22} />
    </button>
  );
};
export default BackToTop;
