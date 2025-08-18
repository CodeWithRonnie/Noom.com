import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { ModuleFields, TextField, RichTextField, RepeaterField, LinkField } from '@hubspot/cms-components/fields';

const Stat = ({ number, text }) => (
  <div className="text-center">
    <div className="text-4xl font-bold text-white mb-2">{number}</div>
    <div className="text-sm text-white/80 uppercase tracking-wider">{text}</div>
  </div>
);

export function Component({ fieldValues }) {
  return (
    <section className="py-24 bg-gradient-to-r from-coral-600 to-coral-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>')] opacity-30"></div>
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight shadow-lg">
            {fieldValues.title}
          </h2>
          <p className="text-xl text-white/95 mb-12 leading-relaxed">
            {fieldValues.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href={fieldValues.primary_button.href} className="inline-flex items-center justify-center gap-2 bg-white text-coral-600 font-bold py-4 px-8 rounded-full text-base transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl shadow-lg">
              {fieldValues.primary_button_text}
              <ArrowRight size={18} />
            </a>
            <a href={fieldValues.secondary_button.href} className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white font-semibold py-4 px-8 rounded-full text-base transition-all duration-300 hover:bg-white hover:text-coral-600 hover:-translate-y-0.5">
              <Play size={16} />
              {fieldValues.secondary_button_text}
            </a>
          </div>
          <div className="mt-16 pt-12 border-t border-white/20 flex flex-col sm:flex-row justify-center gap-12">
            {fieldValues.stats.map((stat, index) => (
              <Stat key={index} number={stat.number} text={stat.text} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export const fields = (
  <ModuleFields>
    <TextField name="title" label="Title" default="Ready to transform your organization's health outcomes?" />
    <RichTextField name="subtitle" label="Subtitle" default="Join thousands of leading organizations already using NoomCare to reduce healthcare costs while improving employee wellbeing and productivity." />
    <TextField name="primary_button_text" label="Primary Button Text" default="Get Started Today" />
    <LinkField name="primary_button" label="Primary Button Link" default={{ href: '#' }} />
    <TextField name="secondary_button_text" label="Secondary Button Text" default="Watch Demo" />
    <LinkField name="secondary_button" label="Secondary Button Link" default={{ href: '#' }} />
    <RepeaterField name="stats" label="Statistics" default={[{ number: '500K+', text: 'Active Members' }, { number: '89%', text: 'Member Satisfaction' }, { number: '$2.5K', text: 'Avg Annual Savings' }]}>
      <TextField name="number" label="Stat Number" />
      <TextField name="text" label="Stat Text" />
    </RepeaterField>
  </ModuleFields>
);

export const meta = {
  label: 'CTA Section',
  is_available_for_new_content: true,
};
