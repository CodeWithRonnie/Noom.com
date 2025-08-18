import React from 'react';
import { ModuleFields, TextField, RichTextField, RepeaterField, ImageField } from '@hubspot/cms-components/fields';

const PathCard = ({ image }) => (
  <div className="rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
    <img src={image.src} alt={image.alt} className="w-full h-60 object-cover" />
  </div>
);

export function Component({ fieldValues }) {
  const { title, subtitle, cards } = fieldValues;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">{title}</h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: subtitle }}></p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <PathCard key={index} image={card.image} />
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
      default="A smarter path to lasting cardiometabolic health."
    />
    <RichTextField 
      name="subtitle" 
      label="Subtitle" 
      default="Noom developed a clinical solution with psychology to micronutrients intervention designed to address heart health risks, while increasing your organization's costs."
    />
    <RepeaterField
      name="cards"
      label="Path Cards"
      default={[
        {
          image: { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', alt: 'Patient consultation' }
        },
        {
          image: { src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', alt: 'Family health' }
        },
        {
          image: { src: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', alt: 'Healthcare professional' }
        }
      ]}
    >
      <ImageField name="image" label="Card Image" />
    </RepeaterField>
  </ModuleFields>
);

export const meta = {
  label: 'Path Section',
  is_available_for_new_content: true,
};
