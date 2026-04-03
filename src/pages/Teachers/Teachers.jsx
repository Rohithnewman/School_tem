import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import TeachersVariant1 from './variants/TeachersVariant1';
import TeachersVariant2 from './variants/TeachersVariant2';
import TeachersVariant3 from './variants/TeachersVariant3';

const Teachers = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <TeachersVariant1 />;
    case 'variant2':
      return <TeachersVariant2 />;
    case 'variant3':
      return <TeachersVariant3 />;
    default:
      return <TeachersVariant1 />;
  }
};

export default Teachers;
