import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import { schoolData } from '../../data/schoolData';
import './AnnouncementsTicker.css';

const AnnouncementsTicker = () => {
  const { activeTemplate } = useContext(TemplateContext);
  const urgentAnnouncements = schoolData.announcements.filter(a => a.urgent);
  const text = urgentAnnouncements.map(a => a.title).join('   •   ');
  const doubled = text + '   •   ' + text;

  return (
    <div className={`ticker-bar ${activeTemplate}`}>
      <div className="ticker-track">
        <span className="ticker-text">{doubled}</span>
      </div>
    </div>
  );
};

export default AnnouncementsTicker;
