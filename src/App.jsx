import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProcessSection from './components/ProcessSection';
import ServicesSection from './components/ServicesSection';
import TechStackSection from './components/TechStackSection';
import WhyUsSection from './components/WhyUsSection';
import PortfolioSection from './components/PortfolioSection';
import QuoteEstimator from './components/QuoteEstimator';
import ClientCTA from './components/ClientCTA';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [prefilledContactData, setPrefilledContactData] = useState(null);

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToQuoteEstimator = () => {
    const estimatorElem = document.getElementById('quote-estimator');
    if (estimatorElem) {
      estimatorElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle) => {
    setPrefilledContactData({
      service: serviceTitle,
      description: `Inquiry for ${serviceTitle} service.`,
    });
    scrollToContact();
  };

  const handleSelectProject = (projectName) => {
    setPrefilledContactData({
      service: 'Custom Software Development',
      description: `Inquiry regarding a similar project to "${projectName}".`,
    });
    scrollToContact();
  };

  const handleTransferQuote = (quoteData) => {
    setPrefilledContactData(quoteData);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-gray-100 relative">
      {/* Mesh Glow Background */}
      <div className="bg-mesh-grid" />

      {/* Navigation Bar */}
      <Navbar onOpenQuote={scrollToQuoteEstimator} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenQuote={scrollToQuoteEstimator} />
        
        <ProcessSection onOpenQuote={scrollToQuoteEstimator} />
        
        <ServicesSection onSelectService={handleSelectService} />
        
        <TechStackSection />
        
        <WhyUsSection />
        
        <PortfolioSection onSelectProject={handleSelectProject} />
        
        <QuoteEstimator onTransferToForm={handleTransferQuote} />
        
        <ClientCTA onOpenContact={scrollToContact} />
        
        <ContactSection prefilledData={prefilledContactData} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
