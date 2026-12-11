import React, { useEffect, lazy, Suspense } from 'react';

// COMPOSANTS PRIORITAIRES

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import StickyCall from './components/StickyCall';
import CookieConsent from './components/CookieConsent';

import {
  setupAnalyticsTracking
} from './config/analytics';

// COMPOSANTS À CHARGEMENT DIFFÉRÉ

const Features = lazy(() =>
  import('./components/Features')
);

const History = lazy(() =>
  import('./components/History')
);

const Trust = lazy(() =>
  import('./components/Trust')
);

const Instagram = lazy(() =>
  import('./components/Instagram')
);

const FAQ = lazy(() =>
  import('./components/FAQ')
);

const Location = lazy(() =>
  import('./components/Location')
);

const Footer = lazy(() =>
  import('./components/Footer')
);

// ESPACE DE CHARGEMENT TEMPORAIRE

const SectionFallback = ({
  id,
  height = 300
}: {
  id?: string;
  height?: number;
}) => (

  <div
    id={id}
    style={{ minHeight: height }}
    className="w-full bg-brand-white scroll-mt-36"
    aria-hidden="true"
  />

);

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

      <main
        id="main-content"
        className="flex-grow"
      >

        {/* PAGE D'ACCUEIL */}

        <Hero />

        {/* CARTE ET SIMULATEUR DE COMMANDE */}

        <MenuSection />

        {/* NOS ENGAGEMENTS */}

        <Suspense
          fallback={
            <SectionFallback
              id="features"
              height={450}
            />
          }
        >

          <Features />

        </Suspense>

        {/* NOTRE HISTOIRE */}

        <Suspense
          fallback={
            <SectionFallback
              id="histoire"
              height={400}
            />
          }
        >

          <History />

        </Suspense>

        {/* AVIS GOOGLE */}

        <Suspense
          fallback={
            <SectionFallback
              id="avis"
              height={350}
            />
          }
        >

          <Trust />

        </Suspense>

        {/* INSTAGRAM */}

        <Suspense
          fallback={
            <SectionFallback
              id="instagram"
              height={450}
            />
          }
        >

          <Instagram />

        </Suspense>

        {/* QUESTIONS FRÉQUENTES */}

        <Suspense
          fallback={
            <SectionFallback
              id="faq"
              height={450}
            />
          }
        >

          <FAQ />

        </Suspense>

        {/* HORAIRES ET LOCALISATION */}

        <Suspense
          fallback={
            <SectionFallback
              id="location"
              height={500}
            />
          }
        >

          <Location />

        </Suspense>

      </main>

      {/* PIED DE PAGE ET INFORMATIONS LÉGALES */}

      <Suspense
        fallback={
          <div
            className="min-h-[250px] bg-brand-black"
            aria-hidden="true"
          />
        }
      >

        <Footer />

      </Suspense>

      {/* NAVIGATION MOBILE */}

      <StickyCall />

      {/* CONSENTEMENT AUX STATISTIQUES */}

      <CookieConsent />

    </div>

  );

}

export default App;
