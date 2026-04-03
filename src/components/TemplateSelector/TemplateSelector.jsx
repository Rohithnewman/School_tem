import React, { useContext, useState } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import './TemplateSelector.css';

const TemplateSelector = () => {
  const { activeTemplate, setActiveTemplate } = useContext(TemplateContext);
  const [isOpen, setIsOpen] = useState(false);

  const templates = [
    { id: 'variant1', name: 'High-End Minimalist' },
    { id: 'variant2', name: 'Classic Academic' },
    { id: 'variant3', name: 'Dynamic Vibrant' },
  ];

  return (
    <div className={`template-selector ${isOpen ? 'open' : ''}`}>
      <button className="ts-toggle" onClick={() => setIsOpen(!isOpen)}>
        <span className="ts-toggle-full">{isOpen ? 'Close' : 'Select UI Variant'}</span>
        <span className="ts-toggle-short">{isOpen ? '✕' : '⚙'}</span>
      </button>
      
      <div className="ts-content">
        <h3>Template System</h3>
        <p>Switch layouts instantly</p>
        
        <div className="ts-options">
          {templates.map(tpl => (
            <button
              key={tpl.id}
              className={`ts-option ${activeTemplate === tpl.id ? 'active' : ''}`}
              onClick={() => setActiveTemplate(tpl.id)}
            >
              <span className="ts-option-name">{tpl.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateSelector;
