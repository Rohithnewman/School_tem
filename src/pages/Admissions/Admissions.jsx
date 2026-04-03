import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import AdmissionsVariant1 from './variants/AdmissionsVariant1';
import AdmissionsVariant2 from './variants/AdmissionsVariant2';
import AdmissionsVariant3 from './variants/AdmissionsVariant3';

const Admissions = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <AdmissionsVariant1 />;
    case 'variant2':
      return <AdmissionsVariant2 />;
    case 'variant3':
      return <AdmissionsVariant3 />;
    default:
      return <AdmissionsVariant1 />;
  }
};

export default Admissions;
