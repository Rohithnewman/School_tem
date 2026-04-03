import React, { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TemplateContext } from '../../context/TemplateContext';
import { schoolData } from '../../data/schoolData';
import { Menu, X, ChevronDown } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { activeTemplate } = useContext(TemplateContext);
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => { setIsOpen(false); setMoreOpen(false); };
  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`global-navbar ${activeTemplate}`}>
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" onClick={closeMenu}>
            {activeTemplate === 'variant1' && <span>{schoolData.name}</span>}
            {activeTemplate === 'variant2' && (<><div className="v2-crest">O</div><span>SRI SARASWATHI</span></>)}
            {activeTemplate === 'variant3' && (<><span className="v3-dyn-accent">{schoolData.name.split(' ')[0]}</span> {schoolData.name.substring(schoolData.name.indexOf(' ')+1)}</>)}
          </Link>
        </div>

        <div className={`navbar-links ${isOpen ? 'mobile-open' : ''}`}>
          <button className="mobile-close-btn" onClick={closeMenu}><X size={28} /></button>
          <ul>
            <li><Link to="/" className={isActive('/') ? 'active-link' : ''} onClick={closeMenu}>Home</Link></li>
            <li><Link to="/about" className={isActive('/about') ? 'active-link' : ''} onClick={closeMenu}>About</Link></li>
            <li><Link to="/academics" className={isActive('/academics') ? 'active-link' : ''} onClick={closeMenu}>Academics</Link></li>
            <li><Link to="/admissions" className={isActive('/admissions') ? 'active-link' : ''} onClick={closeMenu}>Admissions</Link></li>
            <li><Link to="/results" className={isActive('/results') ? 'active-link' : ''} onClick={closeMenu}>Results</Link></li>
            <li><Link to="/facilities" className={isActive('/facilities') ? 'active-link' : ''} onClick={closeMenu}>Facilities</Link></li>
            <li className="nav-more-wrapper">
              <button className="nav-more-btn" onClick={() => setMoreOpen(!moreOpen)}>More <ChevronDown size={16} /></button>
              <ul className={`nav-dropdown ${moreOpen ? 'open' : ''}`}>
                <li><Link to="/gallery" onClick={closeMenu}>Gallery</Link></li>
                <li><Link to="/events" onClick={closeMenu}>Events</Link></li>
                <li><Link to="/teachers" onClick={closeMenu}>Faculty</Link></li>
                <li><Link to="/activities" onClick={closeMenu}>Activities</Link></li>
                <li><Link to="/notices" onClick={closeMenu}>Notice Board</Link></li>
                <li><Link to="/disclosure" onClick={closeMenu}>Disclosure</Link></li>
                <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
              </ul>
            </li>
          </ul>
        </div>

        <button className="hamburger-btn" onClick={toggleMenu}><Menu size={28} /></button>
      </div>
    </nav>
  );
};

export default Navbar;
