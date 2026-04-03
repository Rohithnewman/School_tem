import React from 'react';
import { schoolData } from '../../data/schoolData';
import { MessageCircle } from 'lucide-react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  const url = `https://wa.me/${schoolData.whatsappNumber}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20admissions.`;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Chat on WhatsApp">
      <MessageCircle size={26} />
    </a>
  );
};
export default WhatsAppButton;
