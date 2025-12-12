import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PersonaSection from './components/PersonaSection';
import VennSection from './components/VennSection';
import { TechSection, PricingSection } from './components/InfoSections';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <PersonaSection />
        <VennSection />
        <TechSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
