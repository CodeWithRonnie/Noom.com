import React from 'react';
import { ModuleFields, TextField, RichTextField, RepeaterField } from '@hubspot/cms-components/fields';

const TestimonialCard = ({ testimonial }) => (
  <div className="bg-white rounded-2xl p-10 shadow-lg flex flex-col justify-between min-h-[300px]">
    <blockquote className="text-lg leading-relaxed text-gray-700 mb-8 flex-grow">
      “{testimonial.quote}”
    </blockquote>
    <div className="border-t border-gray-200 pt-6">
      <div className="text-sm font-bold text-coral-600 tracking-wide mb-2">{testimonial.author}</div>
      <div className="text-xs text-gray-500 uppercase tracking-wide">{testimonial.title}</div>
    </div>
  </div>
);

export function Component({ fieldValues }) {
  const { title, testimonials } = fieldValues;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 leading-tight">{title}</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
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
      default="Lasting results are worth celebrating."
    />
    <RepeaterField
      name="testimonials"
      label="Testimonials"
      default={[
        {
          quote: "We want to ensure our patients are living their healthiest lives and are supported clinically and beyond. By integrating the Noom platform into our care approach, we're enhancing the patient experience with digital tools that support their health goals.",
          author: "LAUREN LISHER",
          title: "SENIOR VICE PRESIDENT OF MOUNT SINAI SOLUTIONS"
        },
        {
          quote: "This partnership with Noom [empowers] the people we serve to take charge of their health through healthier habits and weight management to mitigate chronic conditions, and we're excited to see the benefits it brings to our members.",
          author: "MACK MCGEE",
          title: "VICE PRESIDENT AND CHIEF MARKETING OFFICER OF"
        },
        {
          quote: "I don't think people realize how much savings they get with this [Noom] being provided at work. It's incredible. It just shows the investment within the employee - that they're willing to go above and beyond.",
          author: "JOSHUA, 35",
          title: "NOOM BENEFIT USER THROUGH THEIR EMPLOYER"
        }
      ]}
    >
      <RichTextField name="quote" label="Quote" />
      <TextField name="author" label="Author" />
      <TextField name="title" label="Author's Title" />
    </RepeaterField>
  </ModuleFields>
);

export const meta = {
  label: 'Testimonials Section',
  is_available_for_new_content: true,
};
