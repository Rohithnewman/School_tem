import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import HomeVariant1 from './variants/HomeVariant1';
import HomeVariant2 from './variants/HomeVariant2';
import HomeVariant3 from './variants/HomeVariant3';

const Home = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <HomeVariant1 />;
    case 'variant2':
      return <HomeVariant2 />;
    case 'variant3':
      return <HomeVariant3 />;
    default:
      return <HomeVariant1 />;
  }
};

export default Home;
