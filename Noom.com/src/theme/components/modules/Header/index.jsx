import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { ModuleFields, RepeaterField, TextField, LinkField } from '@hubspot/cms-components/fields';

const NavItem = ({ title, items, activeDropdown, handleDropdownToggle }) => {
  const isOpen = activeDropdown === title;

  return (
    <div className="relative">
      <button
        className="flex items-center gap-1.5 text-white text-sm font-medium tracking-wider transition-opacity duration-200 hover:opacity-80"
        onClick={() => handleDropdownToggle(title)}
      >
        {title.toUpperCase()}
        <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-5 bg-white rounded-xl shadow-2xl min-w-[240px] py-4 z-10">
          <div className="flex flex-col">
            {items.map((item, index) => (
              <a key={index} href={item.link.href} className="px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-coral-500 transition-colors duration-200">
                {item.text}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export function Component({ fieldValues }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const headerRef = useRef(null);

  const handleDropdownToggle = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 py-6" ref={headerRef}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="/" className="flex items-baseline gap-1 no-underline">
          <span className="text-white text-2xl font-bold tracking-tight">NOOM</span>
          <span className="text-white text-base font-normal opacity-90">health</span>
        </a>
        <nav className="hidden md:flex gap-8 items-center">
          <NavItem title="For Individuals" items={fieldValues.individuals_links} activeDropdown={activeDropdown} handleDropdownToggle={handleDropdownToggle} />
          <NavItem title="For Organizations" items={fieldValues.organizations_links} activeDropdown={activeDropdown} handleDropdownToggle={handleDropdownToggle} />
          <NavItem title="Company" items={fieldValues.company_links} activeDropdown={activeDropdown} handleDropdownToggle={handleDropdownToggle} />
          <a href="#" className="text-white text-sm font-medium tracking-wider transition-opacity duration-200 hover:opacity-80">EN</a>
        </nav>
      </div>
    </header>
  );
}

export const fields = (
  <ModuleFields>
    <RepeaterField
      name="individuals_links"
      label="'For Individuals' Links"
      default={[
        { text: 'Weight Loss', link: { href: '/weight-loss' } },
        { text: 'Diabetes Prevention', link: { href: '/diabetes-prevention' } },
      ]}
    >
      <TextField name="text" label="Link Text" />
      <LinkField name="link" label="Link URL" />
    </RepeaterField>
    <RepeaterField
      name="organizations_links"
      label="'For Organizations' Links"
      default={[
        { text: 'For Employers', link: { href: '/for-employers' } },
        { text: 'Request Demo', link: { href: '/request-demo' } },
      ]}
    >
      <TextField name="text" label="Link Text" />
      <LinkField name="link" label="Link URL" />
    </RepeaterField>
    <RepeaterField
      name="company_links"
      label="'Company' Links"
      default={[
        { text: 'About Us', link: { href: '/about-us' } },
        { text: 'Careers', link: { href: '/careers' } },
      ]}
    >
      <TextField name="text" label="Link Text" />
      <LinkField name="link" label="Link URL" />
    </RepeaterField>
  </ModuleFields>
);

export const meta = {
  label: 'Header',
  is_available_for_new_content: true,
};
