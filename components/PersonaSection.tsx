import React, { useState } from 'react';
import { PERSONAS } from '../constants';
import { SectionId } from '../types';

const PersonaSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id={SectionId.RELATIONSHIPS} className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Relationship Creators</h2>
          <p className="mt-4 text-xl text-gray-500">
            Current problems and how Sense solves them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12 items-stretch">
          {PERSONAS.map((persona) => (
            <div
              key={persona.id}
              className={`
                relative rounded-xl border-2 flex flex-col h-full transition-all duration-300
                ${activeId === persona.id 
                  ? 'border-emerald-500 bg-emerald-50/50 ring-4 ring-emerald-100 scale-[1.02] z-10' 
                  : 'border-gray-200 bg-white hover:border-emerald-300 hover:shadow-lg'
                }
              `}
            >
              <div className="p-6 flex-grow flex flex-col">
                <div className="text-sm font-bold text-emerald-600 uppercase tracking-wide mb-3">
                  {persona.role}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{persona.title}</h3>
                <div className="bg-red-50 rounded-lg p-3 mb-4 border border-red-100">
                   <p className="text-xs font-semibold text-red-600 uppercase mb-1">Current Problem:</p>
                   <p className="text-sm text-gray-700 leading-snug">
                     {persona.problem}
                   </p>
                </div>
              </div>
              
              <button
                onClick={() => setActiveId(activeId === persona.id ? null : persona.id)}
                className={`
                  w-full py-3 px-4 text-sm font-bold uppercase tracking-wider transition-colors rounded-b-lg border-t
                  ${activeId === persona.id
                    ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                    : 'bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100 hover:text-emerald-600'
                  }
                `}
              >
                {activeId === persona.id ? 'Close Solution' : 'See the Solution'}
              </button>
            </div>
          ))}
        </div>

        {/* Expanded Content Area */}
        <div className="relative min-h-[100px]">
           {PERSONAS.map((persona) => (
             <div 
                key={persona.id}
                className={`
                  transition-all duration-500 ease-in-out overflow-hidden
                  ${activeId === persona.id ? 'opacity-100 max-h-[2000px] translate-y-0' : 'opacity-0 max-h-0 -translate-y-4 absolute top-0 w-full pointer-events-none'}
                `}
             >
               <div className="bg-white border-2 border-emerald-100 rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
                 
                 <div className="grid md:grid-cols-12 gap-12 relative z-10">
                   <div className="md:col-span-7 flex flex-col">
                     {/* Title Box */}
                     <div className="inline-block border-2 border-emerald-600 px-4 py-2 mb-6 self-start">
                        <h3 className="text-xl font-bold text-gray-900 uppercase tracking-wide">
                          Sense Solutions for {persona.title}s
                        </h3>
                     </div>

                     {/* Value Prop (moved to top per slide layout) */}
                     <div className="mb-8 pl-4 border-l-4 border-emerald-500">
                        <p className="text-xl text-emerald-900 font-medium italic leading-relaxed">
                          "{persona.valueProp}"
                        </p>
                     </div>
                     
                     {/* Description Text */}
                     <div className="text-lg text-gray-600 mb-8 leading-relaxed space-y-4">
                       {persona.description.split('\n\n').map((paragraph, idx) => (
                         <p key={idx}>{paragraph}</p>
                       ))}
                     </div>
                   </div>
                   
                   {/* Features Column */}
                   <div className="md:col-span-5">
                     <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 h-full">
                       <h4 className="font-bold text-gray-900 mb-6 flex items-center text-lg">
                         <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3">
                           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                           </svg>
                         </div>
                         Module & Features
                       </h4>
                       <ul className="space-y-3">
                         {persona.features.map((feature, idx) => (
                           <li key={idx} className="flex items-start">
                             <span className="text-emerald-500 mr-3 mt-1.5">•</span>
                             <span className="text-gray-700 text-sm font-medium leading-normal">{feature}</span>
                           </li>
                         ))}
                       </ul>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           ))}
           
           {!activeId && (
             <div className="text-center py-16 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
               <p className="text-gray-400 font-medium">Select a role above to reveal the solution features.</p>
             </div>
           )}
        </div>
      </div>
    </section>
  );
};

export default PersonaSection;