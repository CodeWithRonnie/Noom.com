import React from 'react';
import { ModuleFields, TextField, RichTextField, ImageField, LinkField } from '@hubspot/cms-components/fields';

export function Component({ fieldValues }) {
  const { title, subtitle, background_image, cta_text, cta_link } = fieldValues;
  
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden mt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src={background_image.src} 
          alt={background_image.alt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl text-center mx-auto">
            <h1 className="text-white text-5xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">{title}</h1>
            {subtitle && (
              <p className="text-white text-lg md:text-xl leading-normal mb-10 opacity-95 max-w-2xl mx-auto" dangerouslySetInnerHTML={{ __html: subtitle }}></p>
            )}
            {cta_text && cta_link.href && (
              <a href={cta_link.href} className="bg-coral-600 text-white font-semibold py-4 px-8 rounded-full text-base transition-all duration-300 hover:bg-coral-700 hover:-translate-y-0.5 inline-block">
                {cta_text}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export const fields = (
  <ModuleFields>
    <TextField 
      name="title" 
      label="Title" 
      default="Page Title"
    />
    <RichTextField 
      name="subtitle" 
      label="Subtitle"
    />
    <ImageField 
      name="background_image" 
      label="Background Image"
      default={{
        src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2670&q=80',
        alt: 'Default background image'
      }}
    />
    <TextField 
      name="cta_text" 
      label="CTA Button Text"
    />
    <LinkField 
      name="cta_link" 
      label="CTA Button Link"
    />
  </ModuleFields>
);

export const meta = {
  label: 'Page Hero',
  is_available_for_new_content: true,
};
