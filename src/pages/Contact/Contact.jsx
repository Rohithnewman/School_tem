import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import ContactVariant1 from './variants/ContactVariant1';
import ContactVariant2 from './variants/ContactVariant2';
import ContactVariant3 from './variants/ContactVariant3';

const Contact = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <ContactVariant1 />;
    case 'variant2':
      return <ContactVariant2 />;
    case 'variant3':
      return <ContactVariant3 />;
    default:
      return <ContactVariant1 />;
  }
};

export default Contact;
