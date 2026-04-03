import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import ActivitiesVariant1 from './variants/ActivitiesVariant1';
import ActivitiesVariant2 from './variants/ActivitiesVariant2';
import ActivitiesVariant3 from './variants/ActivitiesVariant3';

const Activities = () => {
  const { activeTemplate } = useContext(TemplateContext);
  switch (activeTemplate) {
    case 'variant1': return <ActivitiesVariant1 />;
    case 'variant2': return <ActivitiesVariant2 />;
    case 'variant3': return <ActivitiesVariant3 />;
    default: return <ActivitiesVariant1 />;
  }
};
export default Activities;
