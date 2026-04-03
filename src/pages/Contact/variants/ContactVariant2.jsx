import React from 'react';
import { schoolData } from '../../../data/schoolData';
import './ContactVariant2.css';

const ContactVariant2 = () => {
  return (
    <div className="v2-contact-container">
      <section className="v2-contact-hero">
        <h1>Contact Directory</h1>
        <hr className="v2-divider" />
      </section>

      <main className="v2-contact-body">
        <div className="v2-contact-layout">
           <div className="v2-directory-pane">
              <h2>Institution Details</h2>
              <table className="v2-info-table">
                 <tbody>
                    <tr>
                      <th>Address</th>
                      <td>123 Education Avenue, Anna Nagar West, Chennai, TN 600040</td>
                    </tr>
                    <tr>
                      <th>Office Phone</th>
                      <td>+91 44 2345 6789</td>
                    </tr>
                    <tr>
                      <th>Email</th>
                      <td>info@srisaraswathischool.edu.in</td>
                    </tr>
                    <tr>
                      <th>Timings</th>
                      <td>Mon - Fri, 8:30 AM to 4:00 PM</td>
                    </tr>
                 </tbody>
              </table>
           </div>

           <div className="v2-form-pane">
              <h2>Inquiry Form</h2>
              <form onSubmit={(e) => e.preventDefault()}>
                 <div className="v2-input-row">
                    <input type="text" placeholder="Full Name" />
                    <input type="email" placeholder="Email Address" />
                 </div>
                 <input type="text" placeholder="Subject" className="v2-full-input" />
                 <textarea rows="6" placeholder="Your Message" className="v2-full-input"></textarea>
                 <button className="v2-submit-btn">Send Dispatch</button>
              </form>
           </div>
        </div>
      </main>
    </div>
  );
};

export default ContactVariant2;
