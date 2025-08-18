import React from 'react';
import { ModuleFields, TextField, RichTextField, RepeaterField, LinkField } from '@hubspot/cms-components/fields';

// Styles as a separate constant to keep the component clean
const styles = `
  .cta-section {
    position: relative;
    padding: 96px 0;
    background: linear-gradient(to right, var(--color-primary-dark), var(--color-primary));
    overflow: hidden;
  }
  .cta-background {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3Cpattern id='grid' width='10' height='10' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 10 0 L 0 0 0 10' fill='none' stroke='rgba(255,255,255,0.05)' stroke-width='0.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grid)'/%3E%3C/svg%3E");
    opacity: 0.3;
  }
  .cta-container {
    position: relative;
    z-index: 10;
    max-width: 1280px;
    padding: 0 24px;
    margin: 0 auto;
    text-align: center;
  }
  .cta-content {
    max-width: 768px;
    margin: 0 auto;
  }
  .cta-title {
    font-size: 48px;
    font-weight: 700;
    color: white;
    margin-bottom: 24px;
    line-height: 1.2;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  .cta-description {
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 40px;
    font-size: 18px;
    line-height: 1.6;
  }
  .cta-buttons {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
    margin-bottom: 16px;
  }
  .cta-button {
    display: inline-flex;
    align-items: center;
    padding: 16px 32px;
    font-size: 18px;
    font-weight: 600;
    text-decoration: none;
    border-radius: 6px;
    transition: all 0.2s ease;
  }
  .btn-primary {
    background-color: white;
    color: var(--color-primary);
  }
  .btn-outline {
    background: transparent;
    color: white;
    border: 2px solid white;
  }
  .cta-icon {
    width: 20px;
    height: 20px;
    margin-left: 8px;
    fill: none;
    stroke: currentColor;
  }
  .stats-container {
    margin-top: 64px;
    padding-top: 48px;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    display: flex;
    flex-direction: column;
    gap: 48px;
  }
  .stat-item {
    text-align: center;
  }
  .stat-number {
    font-size: 36px;
    font-weight: 700;
    color: white;
    margin-bottom: 8px;
  }
  .stat-text {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.8);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  @media (min-width: 640px) {
    .stats-container {
      flex-direction: row;
      justify-content: center;
      gap: 48px;
    }
  }
  @media (max-width: 768px) {
    .cta-title {
      font-size: 36px;
    }
    .cta-buttons {
      flex-direction: column;
      width: 100%;
    }
    .cta-button {
      width: 100%;
      justify-content: center;
    }
  }
`;

export function Component({ fieldValues }) {
  return (
    <section className="cta-section">
      <div className="cta-background"></div>
      <div className="cta-container">
        <div className="cta-content">
          <h2 className="cta-title">
            {fieldValues.title}
          </h2>
          <div className="cta-description">
            <RichTextField name="description" default="A short description about this call to action." />
          </div>
          <div className="cta-buttons">
            <a 
              href={fieldValues.primaryCtaUrl} 
              className="cta-button btn-primary"
            >
              {fieldValues.primaryCtaText}
              <svg className="cta-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a 
              href={fieldValues.secondaryCtaUrl} 
              className="cta-button btn-outline"
            >
              {fieldValues.secondaryCtaText}
            </a>
          </div>
          {fieldValues.stats && fieldValues.stats.length > 0 && (
            <div className="stats-container">
              {fieldValues.stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-text">{stat.text}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <style jsx>{styles}</style>
    </section>
  );
}

Component.displayName = 'CTASection';

export const fields = (
  <ModuleFields>
    <TextField 
      name="title" 
      label="Title" 
      default="Ready to transform your organization's health outcomes?" 
    />
    <RichTextField 
      name="description" 
      label="Description" 
      default="Join thousands of leading organizations already using NoomCare to reduce healthcare costs while improving employee wellbeing and productivity." 
    />
    <TextField 
      name="primaryCtaText" 
      label="Primary CTA Text" 
      default="Get Started Today" 
    />
    <TextField 
      name="primaryCtaUrl" 
      label="Primary CTA URL" 
      default="/get-started" 
    />
    <TextField 
      name="secondaryCtaText" 
      label="Secondary CTA Text" 
      default="Watch Demo" 
    />
    <TextField 
      name="secondaryCtaUrl" 
      label="Secondary CTA URL" 
      default="/demo" 
    />
    <RepeaterField 
      name="stats" 
      label="Statistics" 
      default={[
        { number: '500K+', text: 'Active Members' }, 
        { number: '89%', text: 'Member Satisfaction' }, 
        { number: '$2.5K', text: 'Avg Annual Savings' }
      ]}
    >
      <TextField name="number" label="Stat Number" />
      <TextField name="text" label="Stat Text" />
    </RepeaterField>
  </ModuleFields>
);

export const meta = {
  label: 'CTA Section',
  is_available_for_new_content: true,
};
