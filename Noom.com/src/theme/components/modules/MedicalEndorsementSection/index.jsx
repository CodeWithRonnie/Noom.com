import React from 'react';
import { ModuleFields, RichTextField, TextField, ImageField } from '@hubspot/cms-components/fields';

export function Component({ fieldValues }) {
  return (
    <section className="py-20 bg-[#F5F3F0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-16">
          <div className="text-center">
            <h2 className="text-5xl font-bold text-gray-900 leading-tight" dangerouslySetInnerHTML={{ __html: fieldValues.title }}></h2>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-[auto,1fr] gap-12 items-center">
            <div className="w-48 h-48 rounded-full p-2 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto md:mx-0">
              <img 
                src={fieldValues.doctor_image.src} 
                alt={fieldValues.doctor_image.alt}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="flex flex-col gap-6 text-center md:text-left">
              <blockquote className="text-lg italic leading-relaxed text-gray-700">
                {fieldValues.quote}
              </blockquote>
              <div className="flex flex-col gap-2">
                <div className="text-sm font-bold text-coral-600 tracking-wider">{fieldValues.doctor_name}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">{fieldValues.doctor_title}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const fields = (
  <ModuleFields>
    <RichTextField 
      name="title" 
      label="Title" 
      default="Recommended by doctors.<br />Backed by experts."
    />
    <ImageField 
      name="doctor_image" 
      label="Doctor's Image" 
      default={{ 
        src: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', 
        alt: 'Dr. Jeffrey Gelles'
      }}
    />
    <RichTextField 
      name="quote" 
      label="Endorsement Quote" 
      default='"At Noom, we help people understand the scientifically the best way to achieve sustainable loss and optimal health to through a personalized program that pairs behavior change with the right medication when needed."' 
    />
    <TextField 
      name="doctor_name" 
      label="Doctor's Name" 
      default="DR. JEFFREY GELLES"
    />
    <TextField 
      name="doctor_title" 
      label="Doctor's Title" 
      default="NOOM'S CHIEF MEDICAL OFFICER"
    />
  </ModuleFields>
);

export const meta = {
  label: 'Medical Endorsement Section',
  is_available_for_new_content: true,
};
