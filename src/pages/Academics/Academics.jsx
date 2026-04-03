import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import AcademicsVariant1 from './variants/AcademicsVariant1';
import AcademicsVariant2 from './variants/AcademicsVariant2';
import AcademicsVariant3 from './variants/AcademicsVariant3';

const Academics = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <AcademicsVariant1 />;
    case 'variant2':
      return <AcademicsVariant2 />;
    case 'variant3':
      return <AcademicsVariant3 />;
    default:
      return <AcademicsVariant1 />;
  }
};

export default Academics;
