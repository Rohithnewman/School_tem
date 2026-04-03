import React from 'react';
import { schoolData } from '../../../data/schoolData';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './ContactVariant1.css';

const ContactVariant1 = () => {
  return (
    <div className="v1-contact-container">
      <main className="v1-contact-main">
        <header className="v1-contact-header">
           <h1>Get in Touch</h1>
           <p>We are here to answer your questions and guide you through the admissions process.</p>
        </header>

        <div className="v1-contact-grid">
           <div className="v1-contact-info-col">
              <div className="v1-contact-card">
                 <MapPin className="v1-c-icon" size={24} />
                 <h3>Visit Campus</h3>
                 <p>123 Education Avenue<br/>Anna Nagar West, Chennai<br/>Tamil Nadu 600040</p>
              </div>
              <div className="v1-contact-card">
                 <Phone className="v1-c-icon" size={24} />
                 <h3>Call Us</h3>
                 <p>+91 44 2345 6789<br/>+91 98765 43210 (Admissions)</p>
              </div>
              <div className="v1-contact-card">
                 <Mail className="v1-c-icon" size={24} />
                 <h3>Email</h3>
                 <p>info@srisaraswathischool.edu.in<br/>admin@srisaraswathischool.edu.in</p>
              </div>
              <div className="v1-contact-card">
                 <Clock className="v1-c-icon" size={24} />
                 <h3>Office Hours</h3>
                 <p>Monday - Friday: 8:30 AM - 4:00 PM<br/>Saturday: 9:00 AM - 1:00 PM</p>
              </div>
           </div>

           <div className="v1-contact-form-col">
              <form className="v1-contact-form" onSubmit={(e) => e.preventDefault()}>
                 <h2>Send a Message</h2>
                 <div className="v1-form-group">
                   <label>Full Name</label>
                   <input type="text" placeholder="John Doe" />
                 </div>
                 <div className="v1-form-group">
                   <label>Email Address</label>
                   <input type="email" placeholder="john@example.com" />
                 </div>
                 <div className="v1-form-group">
                   <label>Regarding</label>
                   <select>
                     <option>Admissions Inquiry</option>
                     <option>General Information</option>
                     <option>Careers</option>
                   </select>
                 </div>
                 <div className="v1-form-group">
                   <label>Message</label>
                   <textarea rows="5" placeholder="How can we help you?"></textarea>
                 </div>
                 <button className="v1-contact-btn">Submit Inquiry</button>
              </form>
           </div>
        </div>

        {/* Google Maps Embed */}
        <section className="v1-contact-map">
          <h2>Find Us</h2>
          <div className="v1-map-wrapper">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0!2d80.2097!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA0JzU3LjciTiA4MMKwMTInMzQuOSJF!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
              width="100%" height="400" style={{border: 0, borderRadius: '20px'}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="School Location">
            </iframe>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ContactVariant1;
