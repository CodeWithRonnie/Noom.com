import React from 'react';
import { ModuleFields, TextField, RichTextField, RepeaterField } from '@hubspot/cms-components/fields';

const StatItem = ({ stat }) => (
  <div className="text-center">
    <div className="text-5xl font-bold text-white mb-4 leading-none">{stat.number}</div>
    <div className="text-sm text-white leading-snug opacity-95" dangerouslySetInnerHTML={{ __html: stat.description }}></div>
  </div>
);

export function Component({ fieldValues }) {
  const { title, subtitle, stats } = fieldValues;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">{title}</h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto" dangerouslySetInnerHTML={{ __html: subtitle }}></p>
        </div>
        
        <div className="bg-coral-600 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {stats.map((stat, index) => (
              <React.Fragment key={index}>
                <StatItem stat={stat} />
                {index < stats.length - 1 && (
                  <div className="hidden md:block w-px h-20 bg-white/30 place-self-center"></div>
                )}
              </React.Fragment>
            ))}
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
      default="A revolutionary approach with real results."
    />
    <RichTextField 
      name="subtitle" 
      label="Subtitle" 
      default="Proven outcomes in CVD risk reduction supported by data science, RCT evidence, medical science in metabolic drivers."
    />
    <RepeaterField
      name="stats"
      label="Stats"
      default={[
        {
          number: '-25%',
          description: 'Employees achieving across the eligible population*'
        },
        {
          number: '1.4x',
          description: 'More weight loss by week 8 through 18th months with overall outcomes improvements on quality of life.*'
        },
        {
          number: '75%',
          description: 'Of members with losses of 5% of body weight within 16 weeks and 6 months of program.*'
        }
      ]}
    >
      <TextField name="number" label="Stat Number" />
      <RichTextField name="description" label="Stat Description" />
    </RepeaterField>
  </ModuleFields>
);

export const meta = {
  label: 'Stats Section',
  is_available_for_new_content: true,
};
