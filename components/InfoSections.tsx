import React from 'react';
import { SectionId } from '../types';
import { PRICING_DATA } from '../constants';

const TechCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full">
    <h3 className="text-2xl font-bold text-gray-900 mb-6">{title}</h3>
    <div className="text-gray-600">{children}</div>
  </div>
);

export const TechSection: React.FC = () => {
  return (
    <section id={SectionId.TECH} className="py-24 bg-white scroll-mt-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">The Tech in Sense</h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            A PWA platform designed for reliability and ease of use.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          <TechCard title="Sense in the Web">
            <ul className="space-y-4">
              <li className="flex items-center">
                 <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                 </div>
                 <span className="font-medium">Screen Orientation Support</span>
              </li>
              <li className="flex items-center">
                 <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
                 </div>
                 <span className="font-medium">Seamless Onboarding</span>
              </li>
              <li className="flex items-center">
                 <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                 </div>
                 <span className="font-medium">WhatsApp Integration</span>
              </li>
            </ul>
          </TechCard>

          <TechCard title="FieldSense in the Field">
            <p className="mb-6 text-sm italic text-gray-500">
              Rugged tools for real-world conditions.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center">
                 <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                 Location aware field work
              </li>
              <li className="flex items-center">
                 <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                 Scouting & Data Collection
              </li>
              <li className="flex items-center">
                 <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                 Sampling
              </li>
            </ul>
          </TechCard>

          <TechCard title="Summary of Collaboration">
            <div className="flex flex-col gap-3">
               <div className="bg-white p-3 rounded-lg border border-gray-100 text-sm shadow-sm">
                  <span className="font-bold text-gray-900 block">Sharing</span>
                  <span className="text-gray-500">Secure data exchange</span>
               </div>
               <div className="bg-white p-3 rounded-lg border border-gray-100 text-sm shadow-sm">
                  <span className="font-bold text-gray-900 block">Team Work</span>
                  <span className="text-gray-500">Task allocation & monitoring</span>
               </div>
               <div className="bg-white p-3 rounded-lg border border-gray-100 text-sm shadow-sm">
                  <span className="font-bold text-gray-900 block">Managing Processes</span>
                  <span className="text-gray-500">End-to-end workflows</span>
               </div>
            </div>
          </TechCard>
        </div>
      </div>
    </section>
  );
};

export const PricingSection: React.FC = () => {
  return (
    <section id={SectionId.PRICING} className="py-24 bg-emerald-900 text-white scroll-mt-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">Sense Pricing</h2>
          <p className="mt-4 text-emerald-200">
            Tailored value for every stakeholder.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PRICING_DATA.map((tier, idx) => (
            <div key={idx} className="bg-emerald-800/40 backdrop-blur-md p-10 rounded-3xl border border-emerald-500/30 hover:bg-emerald-800/60 transition-colors">
              <h3 className="text-3xl font-bold mb-8 text-white">{tier.role}</h3>
              <ul className="space-y-6">
                {tier.model.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <div className="bg-emerald-500/20 rounded-full p-1 mr-4 mt-0.5">
                      <svg className="w-5 h-5 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg text-emerald-50">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <p className="text-emerald-300 italic max-w-2xl mx-auto">
              "To set up your services catalogue, please contact Sense."
            </p>
        </div>
      </div>
    </section>
  );
};