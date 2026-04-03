import React from 'react';
import { schoolData } from '../../../data/schoolData';
import { Send } from 'lucide-react';
import './ContactVariant3.css';

const ContactVariant3 = () => {
  return (
    <div className="v3-dyn-container">
      <main className="v3-dyn-contact-main">
        <header className="v3-dyn-contact-header">
           <h1><span className="v3-highlight-teal">Connect</span> With Us.</h1>
           <p>Reach out to the admin panel. We are ready to help.</p>
        </header>

        <div className="v3-dyn-contact-grid">
           <div className="v3-dyn-contact-blob">
              <h2>Drop a message</h2>
              <form className="v3-dyn-contact-form" onSubmit={(e) => e.preventDefault()}>
                 <input type="text" placeholder="Your glorious name" />
                 <input type="email" placeholder="Your email address" />
                 <textarea rows="5" placeholder="What's on your mind?"></textarea>
                 <button className="v3-dyn-btn primary large"><Send size={18}/> Send Now</button>
              </form>
           </div>
           
           <div className="v3-dyn-contact-info-list">
              <div className="v3-dyn-info-card bg-coral">
                 <h3>Campus Base</h3>
                 <p>123 Education Avenue, Anna Nagar West, TN</p>
              </div>
              <div className="v3-dyn-info-card bg-mustard">
                 <h3>Direct Line</h3>
                 <p>+91 44 2345 6789</p>
                 <p>+91 98765 43210</p>
              </div>
              <div className="v3-dyn-info-card bg-teal">
                 <h3>Digital Inbox</h3>
                 <p>info@srisaraswathischool.edu.in</p>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
};

export default ContactVariant3;
