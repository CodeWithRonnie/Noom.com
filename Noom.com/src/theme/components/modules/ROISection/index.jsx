import React from 'react';
import { ModuleFields, TextField, RichTextField } from '@hubspot/cms-components/fields';

export function Component({ fieldValues }) {
  const { title, description, chart_title, result_text, roi_label, roi_value } = fieldValues;

  return (
    <section className="py-20 bg-[#F5F3F0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="max-w-md lg:text-left text-center mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">{title}</h2>
            <p className="text-base text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: description }}></p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug">{chart_title}</h3>
            </div>
            
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <div className="h-10 flex rounded-full overflow-hidden bg-gray-200">
                  <div className="bg-red-200" style={{ width: '15%' }}></div>
                  <div className="bg-amber-300" style={{ width: '25%' }}></div>
                  <div className="bg-coral-600" style={{ width: '60%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 px-2">
                  <span>Low</span>
                  <span>25</span>
                  <span>50</span>
                  <span>75</span>
                  <span>High</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-gray-700 mb-4 leading-normal" dangerouslySetInnerHTML={{ __html: result_text }}></p>
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-gray-600 font-medium">{roi_label}</span>
                  <span className="text-5xl font-bold text-gray-900 leading-none">{roi_value}</span>
                </div>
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
    <TextField 
      name="title" 
      label="Title" 
      default="Run the numbers."
    />
    <RichTextField 
      name="description" 
      label="Description" 
      default="Based on research of healthcare claims data, Noom's weight loss program can generate more than 2x ROI for users with a 25 BMI score and above. You can use it as a tool to help calculate potential health cost savings for your organization."
    />
    <TextField 
      name="chart_title" 
      label="Chart Title" 
      default="What is your benefits-eligible employee population with a 25+ BMI?"
    />
    <RichTextField 
      name="result_text" 
      label="Result Text" 
      default="<strong>Noom data suggests average cost savings, per person, per year is $600.</strong>"
    />
    <TextField 
      name="roi_label" 
      label="ROI Label" 
      default="Your ROI with Noom:"
    />
    <TextField 
      name="roi_value" 
      label="ROI Value" 
      default="1.45x"
    />
  </ModuleFields>
);

export const meta = {
  label: 'ROI Section',
  is_available_for_new_content: true,
};
