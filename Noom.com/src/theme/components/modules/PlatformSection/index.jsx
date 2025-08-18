import React from 'react';
import { ModuleFields, TextField, RepeaterField, ImageField } from '@hubspot/cms-components/fields';

const Feature = ({ image, title }) => (
  <div className="text-center">
    <div className="w-36 h-36 rounded-2xl overflow-hidden mx-auto mb-5 shadow-lg transition-transform duration-300 hover:-translate-y-1">
      <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
    </div>
    <h3 className="text-base font-semibold text-gray-700 leading-snug max-w-[140px] mx-auto">{title}</h3>
  </div>
);

export function Component({ fieldValues }) {
  const { title, features } = fieldValues;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-16 leading-tight">{title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <Feature key={index} image={feature.image} title={feature.title} />
          ))}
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
      default="One platform for total population health."
    />
    <RepeaterField
      name="features"
      label="Platform Features"
      default={[
        {
          image: { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', alt: 'Digital health coaching' },
          title: 'Digital health coaching'
        },
        {
          image: { src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', alt: 'Personalized nutrition' },
          title: 'Personalized nutrition'
        },
        {
          image: { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', alt: 'Medical monitoring' },
          title: 'Medical monitoring'
        },
        {
          image: { src: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', alt: 'Lifestyle tracking' },
          title: 'Lifestyle tracking'
        },
        {
          image: { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', alt: 'Clinical support' },
          title: 'Clinical support'
        }
      ]}
    >
      <ImageField name="image" label="Feature Image" />
      <TextField name="title" label="Feature Title" />
    </RepeaterField>
  </ModuleFields>
);

export const meta = {
  label: 'Platform Section',
  is_available_for_new_content: true,
};
