import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import AboutVariant1 from './variants/AboutVariant1';
import AboutVariant2 from './variants/AboutVariant2';
import AboutVariant3 from './variants/AboutVariant3';

const About = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <AboutVariant1 />;
    case 'variant2':
      return <AboutVariant2 />;
    case 'variant3':
      return <AboutVariant3 />;
    default:
      return <AboutVariant1 />;
  }
};

export default About;
