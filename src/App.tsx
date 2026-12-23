import React, {
  useEffect,
  useState,
  lazy,
  Suspense
} from 'react';

import {
  Clock3,
  Star,
  MapPin,
  Store,
  MessageCircle,
  LoaderCircle
} from 'lucide-react';

// ==========================================
// COMPOSANTS PRIORITAIRES
// ==========================================

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import StickyCall from './components/StickyCall';
import CookieConsent from './components/CookieConsent';

import ResponsiveModal from './components/ResponsiveModal';

import QuickAccess, {
  type QuickAccessSection
} from './components/QuickAccess';

import {
  setupAnalyticsTracking
} from './config/analytics';

// ==========================================
// COMPOSANTS À CHARGEMENT DIFFÉRÉ
// ==========================================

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

// ==========================================
// CONFIGURATION DES FENÊTRES
// ==========================================

type ModalSection = Exclude<
  QuickAccessSection,
  'menu'
>;

const modalConfig = {

  hours: {
    title: 'Nos horaires',
    subtitle: 'Préparez votre prochaine visite',
    icon: Clock3
  },

  reviews: {
    title: 'Avis clients',
    subtitle: 'La confiance de nos clients',
    icon: Star
  },

  location: {
    title: 'Nous trouver',
    subtitle: 'DEVRAN KEBAB à Lons-le-Saunier',
    icon: MapPin
  },

  history: {
    title: 'Notre histoire',
    subtitle: 'Découvrez notre identité et nos engagements',
    icon: Store
  },

  faq: {
    title: 'Questions fréquentes',
    subtitle: 'Toutes les réponses à vos questions',
    icon: MessageCircle
  }

};

// ==========================================
// COMPATIBILITÉ AVEC LES LIENS EXISTANTS
// ==========================================

const modalRoutes: Record<string, ModalSection> = {

  features: 'history',

  histoire: 'history',

  history: 'history',

  avis: 'reviews',

  reviews: 'reviews',

  faq: 'faq',

  location: 'location',

  horaires: 'hours',

  hours: 'hours'

};

// ==========================================
// INDICATEUR DE CHARGEMENT
// ==========================================

const LoadingContent = () => (

  <div
    role="status"
    className="flex min-h-[160px] flex-col items-center justify-center gap-3 text-gray-500"
  >

    <LoaderCircle
      size={28}
      className="motion-safe:animate-spin text-brand-red"
      aria-hidden="true"
    />

    <span className="text-sm">

      Chargement...

    </span>

  </div>

);

// ==========================================
// APPLICATION PRINCIPALE
// ==========================================

function App() {

  const [activeModal, setActiveModal] =
    useState<ModalSection | null>(null);

  // ==========================================
  // SUIVI DES INTERACTIONS
  // ==========================================

  useEffect(() => {

    const cleanup = setupAnalyticsTracking();

    return cleanup;

  }, []);

  // ==========================================
  // NAVIGATION RAPIDE
  // ==========================================

  const handleQuickAccess = (
    section: QuickAccessSection
  ) => {

    if (section === 'menu') {

      setActiveModal(null);

      if (window.location.hash !== '#menu') {

        window.location.hash = 'menu';

      } else {

        document.getElementById('menu')
          ?.scrollIntoView({
            behavior: 'instant',
            block: 'start'
          });

      }

      return;

    }

    setActiveModal(section);

  };

  // ==========================================
  // FERMETURE DES FENÊTRES
  // ==========================================

  const closeModal = () => {

    setActiveModal(null);

    let hash = '';

    try {

      hash = decodeURIComponent(
        window.location.hash.substring(1)
      );

    } catch {

      return;

    }

    if (
      Object.prototype.hasOwnProperty.call(
        modalRoutes,
        hash
      )
    ) {

      window.history.replaceState(
        window.history.state,
        '',
        window.location.pathname +
        window.location.search
      );

    }

  };

  // ==========================================
  // GESTION DES LIENS DIRECTS
  // ==========================================

  useEffect(() => {

    let timeoutId: number | undefined;

    let attempts = 0;

    const scrollToSection = () => {

      const hash = window.location.hash;

      if (!hash || hash === '#') {

        setActiveModal(null);

        return;

      }

      let sectionId: string;

      try {

        sectionId = decodeURIComponent(
          hash.substring(1)
        );

      } catch {

        return;

      }

      // Ouverture des fenêtres depuis les liens existants

      if (
        Object.prototype.hasOwnProperty.call(
          modalRoutes,
          sectionId
        )
      ) {

        setActiveModal(
          modalRoutes[sectionId]
        );

        return;

      }

      setActiveModal(null);

      // Navigation classique vers les autres sections

      const section =
        document.getElementById(sectionId);

      if (
        section &&
        section.getAttribute('aria-hidden') !== 'true'
      ) {

        section.scrollIntoView({

          behavior: 'instant',

          block: 'start'

        });

        return;

      }

      if (attempts < 30) {

        attempts++;

        timeoutId = window.setTimeout(
          scrollToSection,
          100
        );

      }

    };

    const handleHashChange = () => {

      window.clearTimeout(timeoutId);

      attempts = 0;

      timeoutId = window.setTimeout(
        scrollToSection,
        100
      );

    };

    handleHashChange();

    window.addEventListener(
      'hashchange',
      handleHashChange
    );

    return () => {

      window.clearTimeout(timeoutId);

      window.removeEventListener(
        'hashchange',
        handleHashChange
      );

    };

  }, []);

  // ==========================================
  // CONTENU DES FENÊTRES
  // ==========================================

  const renderModalContent = () => {

    switch (activeModal) {

      case 'hours':

        return <Location />;

      case 'reviews':

        return <Trust />;

      case 'location':

        return <Location />;

      case 'history':

        return (

          <>

            <History />

            <Features />

          </>

        );

      case 'faq':

        return <FAQ />;

      default:

        return null;

    }

  };

  const currentModal = activeModal
    ? modalConfig[activeModal]
    : null;

  const ModalIcon = currentModal?.icon;

  // ==========================================
  // AFFICHAGE DU SITE
  // ==========================================

  return (

    <div className="flex min-h-screen flex-col">

      {/* NAVIGATION ET ANNONCES */}

      <Navbar />

      <main
        id="main-content"
        className="flex-grow"
      >

        {/* PAGE D'ACCUEIL */}

        <Hero />

        {/* NAVIGATION RAPIDE */}

        <QuickAccess
          onSelect={handleQuickAccess}
        />

        {/* CARTE ET SIMULATEUR DE COMMANDE */}

        <MenuSection />

        {/* INSTAGRAM */}

        <Suspense
          fallback={

            <div
              id="instagram"
              className="min-h-[150px] bg-brand-white"
              aria-hidden="true"
            />

          }
        >

          <Instagram />

        </Suspense>

      </main>

      {/* PIED DE PAGE ET INFORMATIONS LÉGALES */}

      <Suspense
        fallback={

          <div
            className="min-h-[150px] bg-brand-black"
            aria-hidden="true"
          />

        }
      >

        <Footer />

      </Suspense>

      {/* FENÊTRES INTERACTIVES */}

      <ResponsiveModal

        isOpen={activeModal !== null}

        onClose={closeModal}

        title={currentModal?.title || ''}

        subtitle={currentModal?.subtitle}

        icon={
          ModalIcon
            ? <ModalIcon size={24} />
            : undefined
        }

        size="large"

      >

        <Suspense fallback={<LoadingContent />}>

          {renderModalContent()}

        </Suspense>

      </ResponsiveModal>

      {/* NAVIGATION MOBILE */}

      <StickyCall />

      {/* CONSENTEMENT AUX STATISTIQUES */}

      <CookieConsent />

    </div>

  );

}

export default App;
