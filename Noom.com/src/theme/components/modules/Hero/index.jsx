import { ModuleFields, TextField, ImageField } from '@hubspot/cms-components/fields';
import React from 'react';

export function Component({ fieldValues }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>{fieldValues.headline}</h1>
          <p className="hero-subheadline">{fieldValues.subheadline}</p>
          <div className="hero-cta">
            <a href={fieldValues.primaryCtaUrl} className="btn btn-primary">
              {fieldValues.primaryCtaText}
            </a>
            <a href={fieldValues.secondaryCtaUrl} className="btn btn-outline">
              {fieldValues.secondaryCtaText}
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src={fieldValues.image.src} 
            alt={fieldValues.image.alt} 
            width={fieldValues.image.width} 
            height={fieldValues.image.height}
          />
        </div>
      </div>
    </section>
  );
}

export const fields = (
  <ModuleFields>
    <TextField name="headline" label="Headline" default="Your Headline Here" />
    <TextField name="subheadline" label="Subheadline" default="Your subheadline here" />
    <TextField name="primaryCtaText" label="Primary CTA Text" default="Get Started" />
    <TextField name="primaryCtaUrl" label="Primary CTA URL" default="/get-started" />
    <TextField name="secondaryCtaText" label="Secondary CTA Text" default="Learn More" />
    <TextField name="secondaryCtaUrl" label="Secondary CTA URL" default="/about" />
    <ImageField
      name="image"
      label="Hero Image"
      default={{
        src: 'https://www.example.com/placeholder.jpg',
        alt: 'Hero image',
        width: 800,
        height: 600
      }}
    />
  </ModuleFields>
);

export const meta = {
  label: 'Hero',
  icon: 'image',
  category: 'marketing'
};
