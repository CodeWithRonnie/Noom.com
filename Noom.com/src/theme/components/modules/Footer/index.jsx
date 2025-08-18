import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { ModuleFields, TextField, RichTextField, RepeaterField, LinkField } from '@hubspot/cms-components/fields';

const SocialLink = ({ socialNetwork, link }) => {
  const icons = {
    Facebook: <Facebook size={18} />,
    Twitter: <Twitter size={18} />,
    Instagram: <Instagram size={18} />,
    Linkedin: <Linkedin size={18} />,
    Youtube: <Youtube size={18} />,
  };
  return (
    <a href={link.href} className="flex items-center justify-center w-10 h-10 bg-white/10 rounded-full text-white no-underline transition-all duration-300 hover:bg-coral-500 hover:-translate-y-0.5" aria-label={socialNetwork}>
      {icons[socialNetwork]}
    </a>
  );
};

const FooterLinkColumn = ({ title, links }) => (
  <div>
    <h3 className="text-base font-bold text-white mb-6 uppercase tracking-wider">{title}</h3>
    <ul className="list-none p-0 m-0">
      {links.map((item, index) => (
        <li key={index} className="mb-3">
          <a href={item.link.href} className="text-gray-400 no-underline text-sm leading-normal transition-colors duration-300 hover:text-coral-500">
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export function Component({ fieldValues }) {
  return (
    <footer className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2 max-w-sm">
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-3xl font-bold tracking-tight">NOOM</span>
              <span className="text-xl font-normal text-coral-500 opacity-90">health</span>
            </div>
            <p className="text-base leading-relaxed text-gray-400 mb-8">
              {fieldValues.description}
            </p>
            <div className="flex gap-4">
              {fieldValues.social_links.map((item, index) => (
                <SocialLink key={index} socialNetwork={item.network} link={item.link} />
              ))}
            </div>
          </div>
          <FooterLinkColumn title="Products" links={fieldValues.product_links} />
          <FooterLinkColumn title="Solutions" links={fieldValues.solution_links} />
          <FooterLinkColumn title="Company" links={fieldValues.company_links} />
        </div>
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} NoomCare. All rights reserved.</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-8">
            {fieldValues.legal_links.map((item, index) => (
              <a key={index} href={item.link.href} className="text-gray-400 no-underline text-sm transition-colors duration-300 hover:text-white">
                {item.text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export const fields = (
  <ModuleFields>
    <TextField name="description" label="Brand Description" default="The science-based solution to reduce weight and cardiometabolic risk with behavioral change for lasting results." />
    <RepeaterField name="social_links" label="Social Links" default={[{ network: 'Facebook', link: { href: '#' } }, { network: 'Twitter', link: { href: '#' } }]}>
      <TextField name="network" label="Social Network" />
      <LinkField name="link" label="Profile URL" />
    </RepeaterField>
    <RepeaterField name="product_links" label="Product Links" default={[{ text: 'Weight Management', link: { href: '#' } }]}>
      <TextField name="text" label="Link Text" />
      <LinkField name="link" label="Link URL" />
    </RepeaterField>
    <RepeaterField name="solution_links" label="Solution Links" default={[{ text: 'For Individuals', link: { href: '#' } }]}>
      <TextField name="text" label="Link Text" />
      <LinkField name="link" label="Link URL" />
    </RepeaterField>
    <RepeaterField name="company_links" label="Company Links" default={[{ text: 'About Us', link: { href: '#' } }]}>
      <TextField name="text" label="Link Text" />
      <LinkField name="link" label="Link URL" />
    </RepeaterField>
    <RepeaterField name="legal_links" label="Legal Links" default={[{ text: 'Privacy Policy', link: { href: '#' } }, { text: 'Terms of Service', link: { href: '#' } }]}>
      <TextField name="text" label="Link Text" />
      <LinkField name="link" label="Link URL" />
    </RepeaterField>
  </ModuleFields>
);

export const meta = {
  label: 'Footer',
  is_available_for_new_content: true,
};
