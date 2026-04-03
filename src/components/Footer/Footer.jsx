import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TemplateContext } from '../../context/TemplateContext';
import { schoolData } from '../../data/schoolData';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { activeTemplate } = useContext(TemplateContext);

  return (
    <footer className={`global-footer ${activeTemplate}`}>
      <div className="footer-content-wrapper">
        <div className="footer-brand">
          <h2>{schoolData.name}</h2>
          <p>{schoolData.tagline}</p>
          <div className="footer-socials">
            <Facebook size={20} />
            <Twitter size={20} />
            <Instagram size={20} />
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/academics">Academics</Link></li>
            <li><Link to="/admissions">Admissions</Link></li>
            <li><Link to="/results">Results</Link></li>
            <li><Link to="/notices">Notice Board</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/activities">Activities</Link></li>
            <li><Link to="/facilities">Facilities</Link></li>
            <li><Link to="/disclosure">Disclosure</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li><MapPin size={16} /> 123 Education Avenue, Chennai, TN</li>
            <li><Phone size={16} /> +91 44 2345 6789</li>
            <li><Mail size={16} /> info@srisaraswathischool.edu.in</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {schoolData.name}. All rights reserved.</p>
        <p className="footer-credits">A {schoolData.disclosure.trustName} Institution</p>
      </div>
    </footer>
  );
};

export default Footer;
