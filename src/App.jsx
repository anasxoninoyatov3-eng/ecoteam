import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import ParticleCanvas from './components/ParticleCanvas';
import EcoCursor from './components/EcoCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UzbekistanEcology from './components/UzbekistanEcology';
import Solutions from './components/Solutions';
import Calculator from './components/Calculator';
import Faq from './components/Faq';
import Footer from './components/Footer';
import Toast from './components/Toast';
import CookieBanner from './components/CookieBanner';

import TourModal from './components/Modals/TourModal';
import SolutionModal from './components/Modals/SolutionModal';
import ContactModal from './components/Modals/ContactModal';
import GoogleAuthModal from './components/Modals/GoogleAuthModal';

function MainAppContent() {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  
  const { isAuthModalOpen, openAuthModal, closeAuthModal } = useAuth();

  const handleShowToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 5000);
  };

  return (
    <div className="min-h-screen text-white bg-transparent selection:bg-[#00e676] selection:text-black font-body relative overflow-x-hidden">

      {/* Interactive Eco Leaf Cursor */}
      <EcoCursor />

      {/* Background Glowing Sparkler Canvas */}
      <ParticleCanvas />

      {/* Cookie Consent Banner */}
      <CookieBanner onShowToast={handleShowToast} />

      {/* Toast Notification */}
      <Toast message={toastMessage} />

      {/* Hero Section */}
      <header className="relative pt-4" id="home">
        <Navbar
          onOpenContact={() => setIsContactOpen(true)}
          onOpenAuth={openAuthModal}
        />
        <Hero onOpenTour={() => setIsTourOpen(true)} />
      </header>

      {/* Uzbekistan Ecology Initiatives Section */}
      <UzbekistanEcology />

      {/* Global Eco Tech Solutions */}
      <Solutions onSelectSolution={(sol) => setSelectedSolution(sol)} />

      {/* Interactive Carbon Calculator */}
      <Calculator onOpenContact={() => setIsContactOpen(true)} />

      {/* FAQ Accordion */}
      <Faq />

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Modals */}
      <TourModal isOpen={isTourOpen} onClose={() => setIsTourOpen(false)} />

      <SolutionModal
        solution={selectedSolution}
        onClose={() => setSelectedSolution(null)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onSuccess={handleShowToast}
      />

      <GoogleAuthModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        onShowToast={handleShowToast}
      />

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MainAppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}
