import React, { useEffect } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import MenuSection from './components/MenuSection';
import History from './components/History';
import Trust from './components/Trust';
import Instagram from './components/Instagram';
import FAQ from './components/FAQ';
import Location from './components/Location';
import Footer from './components/Footer';
import StickyCall from './components/StickyCall';
import CookieConsent from './components/CookieConsent';

import {
  setupAnalyticsTracking,
  openCookiePreferences
} from './config/analytics';

function App() {

  // SUIVI DES INTERACTIONS

  useEffect(() => {

    const cleanup = setupAnalyticsTracking();

    return cleanup;

  }, []);

  return (

    <div className="flex flex-col min-h-screen">

      {/* NAVIGATION ET ANNONCES */}
      <Navbar />

      <main className="flex-grow">

        {/* PAGE D'ACCUEIL */}
        <Hero />

        {/* CARTE ET SIMULATEUR DE COMMANDE */}
        <MenuSection />

        {/* NOS ENGAGEMENTS */}
        <Features />

        {/* NOTRE HISTOIRE */}
        <History />

        {/* AVIS GOOGLE */}
        <Trust />

        {/* INSTAGRAM */}
        <Instagram />

        {/* QUESTIONS FRÉQUENTES */}
        <FAQ />

        {/* HORAIRES ET LOCALISATION */}
        <Location />

      </main>

      {/* PIED DE PAGE */}
      <Footer />

      {/* PRÉFÉRENCES DE CONFIDENTIALITÉ */}

      <div className="bg-black text-center px-4 pt-3 pb-28 md:pb-5">

        <button
          type="button"
          onClick={openCookiePreferences}
          className="text-xs text-gray-400 hover:text-white underline underline-offset-4 transition-colors"
        >

          Préférences de confidentialité

        </button>

      </div>

      {/* NAVIGATION MOBILE */}
      <StickyCall />

      {/* CONSENTEMENT AUX STATISTIQUES */}
      <CookieConsent />

    </div>

  );

}

export default App;
