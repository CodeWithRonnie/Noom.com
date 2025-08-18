import React from 'react';
import { ModuleFields, TextField, RichTextField, RepeaterField, LinkField } from '@hubspot/cms-components/fields';

const SocialLink = ({ socialNetwork, link }) => {
  // Using SVG icons directly to avoid external dependencies
  const getIcon = (network) => {
    const size = 18;
    const commonProps = {
      width: size,
      height: size,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    };

    switch(network) {
      case 'Facebook':
        return (
          <svg {...commonProps} viewBox="0 0 24 24">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
          </svg>
        );
      case 'Twitter':
        return (
          <svg {...commonProps} viewBox="0 0 24 24">
            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
          </svg>
        );
      case 'Instagram':
        return (
          <svg {...commonProps} viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        );
      case 'Linkedin':
        return (
          <svg {...commonProps} viewBox="0 0 24 24">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
        );
      case 'Youtube':
        return (
          <svg {...commonProps} viewBox="0 0 24 24">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <a 
      href={link.href} 
      className="flex items-center justify-center w-10 h-10 bg-white/10 rounded-full text-white no-underline transition-all duration-300 hover:bg-coral-500 hover:-translate-y-0.5" 
      aria-label={socialNetwork}
    >
      {getIcon(socialNetwork)}
    </a>
  );
};

const FooterLinkColumn = ({ title, links }) => (
  <div className="footer-link-column">
    <h3>{title}</h3>
    <ul>
      {links?.map((item, index) => (
        <li key={index}>
          <a href={item.link.href}>
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

function Footer({ fieldValues }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-text">NOOM</span>
              <span className="logo-accent">health</span>
            </div>
            <p className="footer-description">
              {fieldValues.description}
            </p>
            <div className="social-links">
              {fieldValues.social_links?.map((item, index) => (
                <SocialLink key={index} socialNetwork={item.network} link={item.link} />
              ))}
            </div>
          </div>
          
          <div className="footer-links">
            {fieldValues.link_columns?.map((column, index) => (
              <FooterLinkColumn key={index} title={column.title} links={column.links} />
            ))}
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">
            {fieldValues.copyright?.replace('{year}', new Date().getFullYear())}
          </p>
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
