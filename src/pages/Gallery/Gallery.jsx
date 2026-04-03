import React, { useContext } from 'react';
import { TemplateContext } from '../../context/TemplateContext';
import GalleryVariant1 from './variants/GalleryVariant1';
import GalleryVariant2 from './variants/GalleryVariant2';
import GalleryVariant3 from './variants/GalleryVariant3';

const Gallery = () => {
  const { activeTemplate } = useContext(TemplateContext);

  switch (activeTemplate) {
    case 'variant1':
      return <GalleryVariant1 />;
    case 'variant2':
      return <GalleryVariant2 />;
    case 'variant3':
      return <GalleryVariant3 />;
    default:
      return <GalleryVariant1 />;
  }
};

export default Gallery;
