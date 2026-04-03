import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import ResultsVariant1 from './variants/ResultsVariant1';
import ResultsVariant2 from './variants/ResultsVariant2';
import ResultsVariant3 from './variants/ResultsVariant3';

const Results = () => {
  const { activeTemplate } = useContext(TemplateContext);
  switch (activeTemplate) {
    case 'variant1': return <ResultsVariant1 />;
    case 'variant2': return <ResultsVariant2 />;
    case 'variant3': return <ResultsVariant3 />;
    default: return <ResultsVariant1 />;
  }
};
export default Results;
