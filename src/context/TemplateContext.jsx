import { createContext, useState, useEffect } from 'react';

export const TemplateContext = createContext();

export const TemplateProvider = ({ children }) => {
  // Try to load template from localStorage or default to 'variant1'
  const [activeTemplate, setActiveTemplate] = useState(() => {
    const saved = localStorage.getItem('school_template_variant');
    return saved || 'variant1';
  });

  useEffect(() => {
    localStorage.setItem('school_template_variant', activeTemplate);
  }, [activeTemplate]);

  return (
    <TemplateContext.Provider value={{ activeTemplate, setActiveTemplate }}>
      {children}
    </TemplateContext.Provider>
  );
};
