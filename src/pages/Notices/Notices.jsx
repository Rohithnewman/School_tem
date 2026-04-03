import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import NoticesVariant1 from './variants/NoticesVariant1';
import NoticesVariant2 from './variants/NoticesVariant2';
import NoticesVariant3 from './variants/NoticesVariant3';

const Notices = () => {
  const { activeTemplate } = useContext(TemplateContext);
  switch (activeTemplate) {
    case 'variant1': return <NoticesVariant1 />;
    case 'variant2': return <NoticesVariant2 />;
    case 'variant3': return <NoticesVariant3 />;
    default: return <NoticesVariant1 />;
  }
};

export default Notices;
