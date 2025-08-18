import React from 'react';
import { ModuleFields, TextField, RichTextField, RepeaterField, LinkField, ChoiceField } from '@hubspot/cms-components/fields';

const backgroundClasses = {
  BLOG: 'from-emerald-500 to-emerald-600',
  WEBINAR: 'from-blue-500 to-blue-700',
  'WHITE PAPER': 'from-pink-500 to-pink-700',
};

const ResourceCard = ({ resource }) => (
  <a href={resource.link.href} className="block bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
    <div className={`relative h-64 flex items-center justify-center p-6 text-center text-white bg-gradient-to-br ${backgroundClasses[resource.type]} overflow-hidden`}>
      <div className="absolute inset-0 bg-[url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")] opacity-10"></div>
      <div className="relative z-10">
        <div className="text-sm font-semibold mb-6 opacity-90">NOOM health</div>
        <h3 className="text-3xl font-bold leading-tight max-w-xs">{resource.image_title}</h3>
        {resource.image_subtitle && (
          <p className="text-base opacity-90 mt-2 leading-snug">{resource.image_subtitle}</p>
        )}
      </div>
    </div>
    <div className="p-6">
      <div className="inline-block bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-md uppercase tracking-wider mb-4">{resource.type}</div>
      <h3 className="text-lg font-semibold text-gray-900 leading-snug">{resource.content_title}</h3>
    </div>
  </a>
);

export function Component({ fieldValues }) {
  const { resources, cta_text, cta_link } = fieldValues;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {resources.map((resource, index) => (
            <ResourceCard key={index} resource={resource} />
          ))}
        </div>
        <div className="text-center">
          <a href={cta_link.href} className="bg-coral-600 text-white font-semibold py-4 px-8 rounded-full text-base transition-all duration-300 hover:bg-coral-700 hover:-translate-y-0.5 inline-block">
            {cta_text}
          </a>
        </div>
      </div>
    </section>
  );
}

export const fields = (
  <ModuleFields>
    <RepeaterField
      name="resources"
      label="Resources"
      default={[
        {
          type: 'BLOG',
          image_title: 'Mind over matter.',
          image_subtitle: 'Navigate the psychology of rapid weight loss with Noom',
          content_title: 'Mind Over Matter: Navigate the Psychology of Weight Loss with Noom',
          link: { href: '#' }
        },
        {
          type: 'WEBINAR',
          image_title: "Discover What's New at Noom: H2 Product Update",
          image_subtitle: '',
          content_title: "Discover What's New at Noom: H2 Product Update",
          link: { href: '#' }
        },
        {
          type: 'WHITE PAPER',
          image_title: "Menopause isn't a dirty word.",
          image_subtitle: "It's the missing piece in women's health benefits.",
          content_title: "Why Fertility Benefits Aren't Enough for Women's Health",
          link: { href: '#' }
        }
      ]}
    >
      <ChoiceField 
        name="type" 
        label="Resource Type" 
        choices={[['BLOG', 'Blog'], ['WEBINAR', 'Webinar'], ['WHITE PAPER', 'White Paper']]} 
        default="BLOG"
      />
      <TextField name="image_title" label="Image Title" />
      <TextField name="image_subtitle" label="Image Subtitle" />
      <TextField name="content_title" label="Content Title" />
      <LinkField name="link" label="Link" />
    </RepeaterField>
    <TextField 
      name="cta_text" 
      label="CTA Button Text" 
      default="View our resources"
    />
    <LinkField 
      name="cta_link" 
      label="CTA Button Link" 
      default={{ href: '#' }}
    />
  </ModuleFields>
);

export const meta = {
  label: 'Resources Section',
  is_available_for_new_content: true,
};
