import React, { useEffect, useState } from 'react';

import {
  Home,
  UtensilsCrossed,
  Phone,
  MapPin
} from 'lucide-react';

// ==========================================
// DEVRAN KEBAB - NAVIGATION MOBILE
// ==========================================

type ActiveSection =
  | 'accueil'
  | 'menu'
  | 'location'
  | '';

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const StickyCall: React.FC = () => {

  const [activeSection, setActiveSection] =
    useState<ActiveSection>('accueil');

  // ==========================================
  // DÉTECTION DE LA SECTION ACTIVE
  // ==========================================

  useEffect(() => {

    let animationFrame = 0;

    const updateActiveSection = () => {

      const hash = window.location.hash;

      if (hash === '#location') {

        setActiveSection('location');

        return;

      }

      if (
        [
          '#horaires',
          '#hours',
          '#avis',
          '#reviews',
          '#histoire',
          '#history',
          '#features',
          '#faq'
        ].includes(hash)
      ) {

        setActiveSection('');

        return;

      }

      const menu =
        document.getElementById('menu');

      const navbar =
        document.getElementById('site-navbar');

      const offset =
        (navbar?.offsetHeight || 100) + 40;

      if (
        menu &&
        menu.getBoundingClientRect().top <= offset &&
        menu.getBoundingClientRect().bottom > offset
      ) {

        setActiveSection('menu');

      } else if (window.scrollY < 200) {

        setActiveSection('accueil');

      } else {

        setActiveSection('');

      }

    };

    const handleScroll = () => {

      window.cancelAnimationFrame(animationFrame);

      animationFrame = window.requestAnimationFrame(
        updateActiveSection
      );

    };

    updateActiveSection();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      'hashchange',
      updateActiveSection
    );

    window.addEventListener(
      'resize',
      handleScroll
    );

    return () => {

      window.cancelAnimationFrame(animationFrame);

      window.removeEventListener(
        'scroll',
        handleScroll
      );

      window.removeEventListener(
        'hashchange',
        updateActiveSection
      );

      window.removeEventListener(
        'resize',
        handleScroll
      );

    };

  }, []);

  // ==========================================
  // NAVIGATION ENTRE LES SECTIONS
  // ==========================================

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: 'accueil' | 'menu' | 'location'
  ) => {

    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {

      return;

    }

    event.preventDefault();

    setActiveSection(id);

    const targetHash = `#${id}`;

    if (window.location.hash !== targetHash) {

      window.location.hash = id;

    } else {

      window.dispatchEvent(
        new HashChangeEvent('hashchange')
      );

    }

  };

  // ==========================================
  // STYLE DES BOUTONS
  // ==========================================

  const getButtonClass = (id: ActiveSection) => {

    return `flex min-h-[56px] min-w-0 flex-col
      items-center justify-center gap-1
      rounded-xl px-1 py-2 transition-colors ${
        activeSection === id

          ? 'bg-red-50 text-brand-red'

          : 'text-gray-600 hover:bg-gray-50 hover:text-brand-red'
      }`;

  };

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <>

      {/* ESPACE DE SÉCURITÉ EN BAS DE PAGE */}

      <div
        className="shrink-0 md:hidden"
        style={{
          height:
            'calc(80px + env(safe-area-inset-bottom, 0px))'
        }}
        aria-hidden="true"
      />

      {/* NAVIGATION MOBILE FIXE */}

      <nav
        aria-label="Navigation mobile rapide"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.07)] md:hidden"
        style={{
          paddingBottom:
            'env(safe-area-inset-bottom, 0px)'
        }}
      >

        <div className="mx-auto grid max-w-lg grid-cols-4 items-center gap-1.5 px-3 py-2">

          {/* ACCUEIL */}

          <a
            href="#accueil"
            onClick={event =>
              handleNavigation(event, 'accueil')
            }
            aria-current={
              activeSection === 'accueil'
                ? 'location'
                : undefined
            }
            className={getButtonClass('accueil')}
          >

            <Home
              size={22}
              strokeWidth={2}
              aria-hidden="true"
            />

            <span className="text-[10px] font-bold">

              Accueil

            </span>

          </a>

          {/* CARTE INTERACTIVE */}

          <a
            href="#menu"
            onClick={event =>
              handleNavigation(event, 'menu')
            }
            aria-current={
              activeSection === 'menu'
                ? 'location'
                : undefined
            }
            className={getButtonClass('menu')}
          >

            <UtensilsCrossed
              size={22}
              strokeWidth={2}
              aria-hidden="true"
            />

            <span className="text-[10px] font-bold">

              La carte

            </span>

          </a>

          {/* COMMANDE TÉLÉPHONIQUE */}

          <a
            href="tel:0384860875"
            aria-label="Commander par téléphone au 03 84 86 08 75"
            className="flex min-h-[56px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl bg-brand-red px-1 py-2 text-white shadow-sm transition-colors hover:bg-rose-700 active:scale-[0.98]"
          >

            <Phone
              size={22}
              strokeWidth={2.3}
              aria-hidden="true"
            />

            <span className="text-[10px] font-bold">

              Commander

            </span>

          </a>

          {/* LOCALISATION */}

          <a
            href="#location"
            onClick={event =>
              handleNavigation(event, 'location')
            }
            aria-haspopup="dialog"
            className={getButtonClass('location')}
          >

            <MapPin
              size={22}
              strokeWidth={2}
              aria-hidden="true"
            />

            <span className="text-[10px] font-bold">

              Nous trouver

            </span>

          </a>

        </div>

      </nav>

    </>

  );

};

export default StickyCall;
