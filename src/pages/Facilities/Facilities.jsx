import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import FacilitiesVariant1 from './variants/FacilitiesVariant1';
import FacilitiesVariant2 from './variants/FacilitiesVariant2';
import FacilitiesVariant3 from './variants/FacilitiesVariant3';

const Facilities = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <FacilitiesVariant1 />;
    case 'variant2':
      return <FacilitiesVariant2 />;
    case 'variant3':
      return <FacilitiesVariant3 />;
    default:
      return <FacilitiesVariant1 />;
  }
};

export default Facilities;
