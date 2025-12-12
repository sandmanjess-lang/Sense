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
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Helper to render staggered list items
  const renderList = (items: string[], baseDelay: number, colorClass: string) => (
    <div className="flex flex-wrap justify-center gap-2 content-center h-full max-w-xs mx-auto">
      {items.map((item, i) => (
        <div 
          key={i} 
          className={`
            bg-white/80 backdrop-blur-sm shadow-sm border border-white/50
            rounded-full px-3 py-1.5 text-sm font-semibold text-gray-700
            transition-all duration-700 ease-out transform
            hover:scale-110 hover:shadow-md hover:bg-white cursor-default
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}
          style={{ transitionDelay: `${baseDelay + (i * 50)}ms` }}
        >
          <span className={colorClass}>{item}</span>
        </div>
      ))}
    </div>
  );

  return (
    <section 
      id={SectionId.WHY} 
      ref={sectionRef}
      className="py-24 bg-white scroll-mt-24 overflow-hidden relative"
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
        <div className="relative max-w-6xl mx-auto h-auto md:h-[600px] flex flex-col md:block">
            
            {/* Background Circles - Animated */}
            <div className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none">
                <div className="relative w-full h-full">
                    {/* Left Circle - Blue */}
                    <div className={`
                      absolute top-1/2 left-[5%] w-[55%] aspect-square rounded-full 
                      border-2 border-blue-400/30 bg-gradient-to-br from-blue-50/80 to-blue-100/50 
                      mix-blend-multiply animate-breathe shadow-lg shadow-blue-100/50
                      transition-all duration-1000 ease-out transform -translate-y-1/2 
                      ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}
                    `}></div>
                    
                    {/* Right Circle - Purple */}
                    <div className={`
                      absolute top-1/2 right-[5%] w-[55%] aspect-square rounded-full 
                      border-2 border-purple-400/30 bg-gradient-to-bl from-purple-50/80 to-purple-100/50 
                      mix-blend-multiply animate-breathe-delayed shadow-lg shadow-purple-100/50
                      transition-all duration-1000 delay-300 ease-out transform -translate-y-1/2 
                      ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}
                    `}></div>
                </div>
            </div>

            {/* Content Container - Grid for layout */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 h-full items-center">
                
                {/* Left Section - Farm Data */}
                <div className="md:pr-8 text-center md:text-right flex flex-col items-center justify-center h-full">
                    <h3 className={`hidden md:block font-bold text-2xl text-blue-900 mb-6 uppercase tracking-wider transition-opacity duration-700 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                      My Farm <br/>DATA
                    </h3>
                    {renderList(VENN_DATA_LEFT, 600, "text-blue-800")}
                </div>

                {/* Center Section - Shared Data */}
                <div className="md:px-4 text-center flex flex-col items-center justify-center h-full py-8 md:py-0 rounded-3xl md:rounded-none">
                     <h3 className="md:hidden font-bold text-xl text-emerald-800 mb-4 uppercase">Shared Data</h3>
                     
                     <div className="flex flex-wrap justify-center gap-2 content-center max-w-xs mx-auto">
                      {VENN_DATA_CENTER.map((item, i) => (
                        <div 
                          key={i} 
                          className={`
                            bg-emerald-50/90 backdrop-blur-md shadow-sm border border-emerald-200
                            rounded-full px-4 py-2 text-sm font-bold text-gray-900
                            transition-all duration-700 ease-out transform
                            hover:scale-110 hover:shadow-emerald-200/50 hover:bg-white cursor-default
                            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                          `}
                          style={{ transitionDelay: `${900 + (i * 50)}ms` }}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                </div>

                {/* Right Section - Business Data */}
                <div className="md:pl-8 text-center md:text-left flex flex-col items-center justify-center h-full">
                     <h3 className={`hidden md:block font-bold text-2xl text-purple-900 mb-6 uppercase tracking-wider transition-opacity duration-700 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                       My Business <br/>DATA
                     </h3>
                     {renderList(VENN_DATA_RIGHT, 1400, "text-purple-800")}
                </div>

            </div>

             {/* Top Labels for Desktop */}
             <div className={`hidden md:flex absolute -top-8 w-full justify-between px-20 font-bold text-sm text-gray-400 uppercase tracking-widest pointer-events-none transition-opacity duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                <span className="text-blue-900">Control your farm data</span>
                <span className="text-purple-900">Control your business data</span>
             </div>
             
             {/* Center Label for Desktop (Shared) */}
             <div className={`hidden md:flex absolute -top-8 left-1/2 -translate-x-1/2 font-bold text-sm text-emerald-600 uppercase tracking-widest pointer-events-none transition-opacity duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                Shared data
             </div>
        </div>
      </div>
    </section>
  );
};

export default VennSection;