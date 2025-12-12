import React, { useEffect, useRef, useState } from 'react';
import { SectionId } from '../types';
import { VENN_DATA_LEFT, VENN_DATA_RIGHT, VENN_DATA_CENTER } from '../constants';

const VennSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Trigger only once
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section 
      id={SectionId.WHY} 
      ref={sectionRef}
      className="py-24 bg-white scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">The Why of Sense</h2>
          <p className="mt-4 text-xl text-gray-500">
            Balancing data control with collaborative power.
          </p>
        </div>

        {/* Legend / Titles for Mobile */}
        <div className="md:hidden grid grid-cols-1 gap-4 mb-8 text-center">
            <div className="font-bold text-blue-900 text-lg">Control your farm data</div>
            <div className="font-bold text-gray-800 text-lg">Shared data</div>
            <div className="font-bold text-purple-900 text-lg">Control your business data</div>
        </div>

        {/* Desktop Container */}
        <div className="relative max-w-6xl mx-auto h-auto md:h-[650px] flex flex-col md:block">
            
            {/* Background Circles - Hidden on small mobile, visible on tablet+ */}
            <div className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none">
                <div className="relative w-full h-full">
                    {/* Left Circle */}
                    <div className={`absolute top-1/2 left-[5%] w-[55%] aspect-square rounded-full border-4 border-blue-900/20 bg-blue-50/50 mix-blend-multiply animate-breathe transition-all duration-1000 ease-out transform -translate-y-1/2 -translate-x-0 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
                    {/* Right Circle */}
                    <div className={`absolute top-1/2 right-[5%] w-[55%] aspect-square rounded-full border-4 border-purple-900/20 bg-purple-50/50 mix-blend-multiply animate-breathe-delayed transition-all duration-1000 delay-300 ease-out transform -translate-y-1/2 -translate-x-0 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
                </div>
            </div>

            {/* Content Container - Grid for layout */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 h-full items-center">
                
                {/* Left Section - Farm Data */}
                <div className={`md:pr-12 lg:pr-16 text-center md:text-right flex flex-col items-center md:items-end justify-center transition-all duration-1000 delay-500 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
                    <h3 className="hidden md:block font-bold text-2xl text-blue-900 mb-6 uppercase tracking-wider">My Farm <br/>DATA</h3>
                    <div className="space-y-3">
                        {VENN_DATA_LEFT.map((item, i) => (
                            <div key={i} className="text-gray-700 font-medium text-base hover:text-blue-700 transition-colors bg-white/60 md:bg-transparent rounded px-2 py-1">
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Center Section - Shared Data */}
                <div className={`md:px-4 text-center flex flex-col items-center justify-center py-8 md:py-0 bg-gray-50 md:bg-transparent rounded-3xl md:rounded-none transition-all duration-1000 delay-700 transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                     {/* Mobile Header */}
                    <h3 className="md:hidden font-bold text-xl text-gray-900 mb-4 uppercase">Shared Data</h3>
                    
                    <div className="space-y-2">
                         {VENN_DATA_CENTER.map((item, i) => (
                            <div key={i} className="text-gray-900 font-bold text-base md:text-lg leading-snug">
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Section - Business Data */}
                <div className={`md:pl-12 lg:pl-16 text-center md:text-left flex flex-col items-center md:items-start justify-center transition-all duration-1000 delay-500 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
                     <h3 className="hidden md:block font-bold text-2xl text-purple-900 mb-6 uppercase tracking-wider">My Business <br/>DATA</h3>
                     <div className="space-y-3">
                        {VENN_DATA_RIGHT.map((item, i) => (
                            <div key={i} className="text-gray-700 font-medium text-base hover:text-purple-700 transition-colors bg-white/60 md:bg-transparent rounded px-2 py-1">
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

            </div>

             {/* Top Labels for Desktop */}
             <div className={`hidden md:flex absolute top-0 w-full justify-between px-20 font-bold text-lg text-gray-500 uppercase tracking-widest pointer-events-none transition-opacity duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                <span className="text-blue-900">Control your farm data</span>
                <span className="text-gray-600">Shared data</span>
                <span className="text-purple-900">Control your business data</span>
             </div>
        </div>
      </div>
    </section>
  );
};

export default VennSection;