import React from 'react';
import { SectionId } from '../types';

const Hero: React.FC = () => {
  return (
    <section id={SectionId.HOME} className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white min-h-[90vh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
            The New HOME of <span className="text-emerald-600">Relationships</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
            Uniting producers, advisers, and service providers in an Apex Alliance.
          </p>
        </div>

        {/* Apex Alliance / Broad Problem Statement */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-16 relative">
          <div className="absolute top-0 left-0 w-2 h-full bg-red-500"></div>
          <div className="p-8 md:p-12 grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:pr-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">The Challenge</h3>
              <p className="text-gray-500 font-medium">Apex Alliance & Production Estimates</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
                "Production estimates remain rooted in traditional methods, with objectivity constrained by seasonal and climatic uncertainties. Late production variances ripple into sales, logistics, and client businesses, amplifying inefficiencies downstream."
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-6">
          <button 
            onClick={() => document.getElementById(SectionId.RELATIONSHIPS)?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg py-4 px-10 rounded-xl transition-all shadow-lg hover:shadow-emerald-200 transform hover:-translate-y-1"
          >
            See the Solutions
          </button>
          <button 
             onClick={() => document.getElementById(SectionId.WHY)?.scrollIntoView({ behavior: 'smooth' })}
             className="bg-white hover:bg-gray-50 text-emerald-800 border-2 border-emerald-100 font-bold text-lg py-4 px-10 rounded-xl transition-all shadow-sm hover:shadow-md"
          >
            Why Sense?
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;