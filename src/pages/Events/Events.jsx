import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import EventsVariant1 from './variants/EventsVariant1';
import EventsVariant2 from './variants/EventsVariant2';
import EventsVariant3 from './variants/EventsVariant3';

const Events = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <EventsVariant1 />;
    case 'variant2':
      return <EventsVariant2 />;
    case 'variant3':
      return <EventsVariant3 />;
    default:
      return <EventsVariant1 />;
  }
};

export default Events;
