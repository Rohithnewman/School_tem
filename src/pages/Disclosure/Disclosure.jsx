import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import DisclosureVariant1 from './variants/DisclosureVariant1';
import DisclosureVariant2 from './variants/DisclosureVariant2';
import DisclosureVariant3 from './variants/DisclosureVariant3';

const Disclosure = () => {
  const { activeTemplate } = useContext(TemplateContext);
  switch (activeTemplate) {
    case 'variant1': return <DisclosureVariant1 />;
    case 'variant2': return <DisclosureVariant2 />;
    case 'variant3': return <DisclosureVariant3 />;
    default: return <DisclosureVariant1 />;
  }
};
export default Disclosure;
