import React, { useEffect, useRef, useState } from 'react';

import {
  Phone,
  Menu,
  X,
  Home,
  UtensilsCrossed,
  Heart,
  Star,
  Instagram,
  HelpCircle,
  MapPin,
  Clock3,
  ChevronRight
} from 'lucide-react';

import logoHeader from '../logo-header.webp';

import { getOpeningStatus } from '../config/openingHours';

import Announcement from './Announcement';

// ==========================================
// DEVRAN KEBAB - NAVIGATION PRINCIPALE
// ==========================================

const desktopLinks = [

  {
    label: 'Accueil',
    id: 'accueil',
    modal: false
  },

  {
    label: 'La carte',
    id: 'menu',
    modal: false
  },

  {
    label: 'Notre histoire',
    id: 'histoire',
    modal: true
  },

  {
    label: 'Avis clients',
    id: 'avis',
    modal: true
  },

  {
    label: 'Nous trouver',
    id: 'location',
    modal: true
  }

];

const mobileLinks = [

  {
    label: 'Accueil',
    id: 'accueil',
    icon: Home,
    modal: false
  },

  {
    label: 'Notre carte',
    id: 'menu',
    icon: UtensilsCrossed,
    modal: false
  },

  {
    label: 'Nos horaires',
    id: 'horaires',
    icon: Clock3,
    modal: true
  },

  {
    label: 'Avis clients',
    id: 'avis',
    icon: Star,
    modal: true
  },

  {
    label: 'Nous trouver',
    id: 'location',
    icon: MapPin,
    modal: true
  },

  {
    label: 'Notre histoire',
    id: 'histoire',
    icon: Heart,
    modal: true
  },

  {
    label: 'Questions fréquentes',
    id: 'faq',
    icon: HelpCircle,
    modal: true
  },

  {
    label: 'Instagram',
    id: 'instagram',
    icon: Instagram,
    modal: false
  }

];

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const Navbar: React.FC = () => {

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [status, setStatus] =
    useState(() => getOpeningStatus());

  const menuButtonRef =
    useRef<HTMLButtonElement>(null);

  const headerRef =
    useRef<HTMLElement>(null);

  // ==========================================
  // ACTUALISATION AUTOMATIQUE DES HORAIRES
  // ==========================================

  useEffect(() => {

    const interval = window.setInterval(() => {

      setStatus(getOpeningStatus());

    }, 15000);

    return () => window.clearInterval(interval);

  }, []);

  // ==========================================
  // FERMETURE DU MENU MOBILE
  // ==========================================

  useEffect(() => {

    if (!mobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {

      if (event.key === 'Escape') {

        setMobileMenuOpen(false);

        menuButtonRef.current?.focus();

      }

    };

    const handleOutsideClick = (event: PointerEvent) => {

      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {

        setMobileMenuOpen(false);

      }

    };

    const handleHashChange = () => {

      setMobileMenuOpen(false);

    };

    window.addEventListener(
      'keydown',
      handleEscape
    );

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    );

    window.addEventListener(
      'hashchange',
      handleHashChange
    );

    return () => {

      window.removeEventListener(
        'keydown',
        handleEscape
      );

      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );

      window.removeEventListener(
        'hashchange',
        handleHashChange
      );

    };

  }, [mobileMenuOpen]);

  // ==========================================
  // FERMETURE SUR GRAND ÉCRAN
  // ==========================================

  useEffect(() => {

    const handleResize = () => {

      if (window.innerWidth >= 1280) {

        setMobileMenuOpen(false);

      }

    };

    window.addEventListener(
      'resize',
      handleResize
    );

    return () => {

      window.removeEventListener(
        'resize',
        handleResize
      );

    };

  }, []);

  // ==========================================
  // NAVIGATION
  // ==========================================

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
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

    setMobileMenuOpen(false);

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
  // AFFICHAGE
  // ==========================================

  return (

    <header
      ref={headerRef}
      id="site-navbar"
      className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm"
    >

      <nav aria-label="Navigation principale">

        {/* BARRE PRINCIPALE */}

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[76px] lg:px-6 xl:h-20">

          {/* LOGO */}

          <a
            href="#accueil"
            onClick={event =>
              handleNavigation(event, 'accueil')
            }
            aria-label="Retour à l'accueil de Devran Kebab"
            className="flex shrink-0 items-center"
          >

            <img
              src={logoHeader}
              alt="Devran Kebab"
              width={1655}
              height={724}
              loading="eager"
              decoding="async"
              className="h-10 w-auto rounded-md object-contain sm:h-12 xl:h-14"
            />

          </a>

          {/* NAVIGATION ORDINATEUR */}

          <div className="hidden items-center gap-1 xl:flex">

            {desktopLinks.map(link => (

              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={event =>
                  handleNavigation(event, link.id)
                }
                aria-haspopup={
                  link.modal ? 'dialog' : undefined
                }
                className="whitespace-nowrap rounded-xl px-3 py-3 text-xs font-bold text-gray-700 transition-colors hover:bg-red-50 hover:text-brand-red"
              >

                {link.label}

              </a>

            ))}

          </div>

          {/* HORAIRES ORDINATEUR */}

          <a
            href="#horaires"
            onClick={event =>
              handleNavigation(event, 'horaires')
            }
            aria-haspopup="dialog"
            className="hidden shrink-0 items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2 transition-colors hover:border-red-200 hover:bg-red-50 sm:flex"
          >

            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                status.isOpen

                  ? 'bg-green-500'

                  : 'bg-red-500'
              }`}
            />

            <span
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="flex flex-col"
            >

              <span
                className={`text-xs font-bold ${
                  status.isOpen

                    ? 'text-green-700'

                    : 'text-brand-red'
                }`}
              >

                {status.label}

              </span>

              <span className="max-w-[155px] text-[10px] leading-relaxed text-gray-600">

                {status.detail}

              </span>

            </span>

            <ChevronRight
              size={14}
              className="text-gray-500"
              aria-hidden="true"
            />

          </a>

          {/* COMMANDE ORDINATEUR */}

          <a
            href="tel:0384860875"
            aria-label="Commander par téléphone au 03 84 86 08 75"
            className="hidden shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-red px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-rose-700 lg:flex"
          >

            <Phone
              size={17}
              aria-hidden="true"
            />

            Commander

          </a>

          {/* COMMANDES MOBILE */}

          <div className="flex shrink-0 items-center gap-2 xl:hidden">

            <a
              href="tel:0384860875"
              aria-label="Appeler Devran Kebab"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red text-white lg:hidden"
            >

              <Phone
                size={18}
                aria-hidden="true"
              />

            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() =>
                setMobileMenuOpen(previous => !previous)
              }
              aria-label={
                mobileMenuOpen

                  ? 'Fermer le menu'

                  : 'Ouvrir le menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                mobileMenuOpen

                  ? 'border-brand-red bg-red-50 text-brand-red'

                  : 'border-gray-200 bg-white text-brand-black hover:bg-gray-50'
              }`}
            >

              {mobileMenuOpen

                ? <X size={22} aria-hidden="true" />

                : <Menu size={22} aria-hidden="true" />

              }

            </button>

          </div>

        </div>

        {/* HORAIRES MOBILE */}

        <a
          href="#horaires"
          onClick={event =>
            handleNavigation(event, 'horaires')
          }
          aria-haspopup="dialog"
          className="flex min-h-9 items-center justify-center gap-2 border-t border-gray-100 bg-gray-50 px-3 py-2 transition-colors hover:bg-red-50 sm:hidden"
        >

          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rounded-full ${
              status.isOpen

                ? 'bg-green-500'

                : 'bg-red-500'
            }`}
          />

          <span
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5"
          >

            <span
              className={`text-[11px] font-bold ${
                status.isOpen

                  ? 'text-green-700'

                  : 'text-brand-red'
              }`}
            >

              {status.label}

            </span>

            <span className="text-[10px] text-gray-600">

              <span aria-hidden="true">· </span>

              {status.detail}

            </span>

          </span>

          <ChevronRight
            size={14}
            className="shrink-0 text-gray-500"
            aria-hidden="true"
          />

        </a>

        {/* MENU DÉROULANT MOBILE */}

        <div
          id="mobile-menu"
          hidden={!mobileMenuOpen}
          className="max-h-[55dvh] overflow-y-auto overscroll-contain border-t border-gray-100 bg-white shadow-lg xl:hidden"
        >

          {mobileMenuOpen && (

            <div className="mx-auto max-w-xl px-4 py-4">

              <div className="mb-3">

                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-red">

                  DEVRAN KEBAB

                </span>

                <p className="mt-1 text-sm font-bold text-brand-black">

                  Navigation rapide

                </p>

              </div>

              {/* LIENS DE NAVIGATION */}

              <div className="grid grid-cols-2 gap-2">

                {mobileLinks.map(link => {

                  const Icon = link.icon;

                  return (

                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={event =>
                        handleNavigation(event, link.id)
                      }
                      aria-haspopup={
                        link.modal ? 'dialog' : undefined
                      }
                      className="flex min-h-[72px] min-w-0 items-center gap-2.5 rounded-xl border border-gray-200 bg-brand-gray p-3 transition-colors hover:border-red-200 hover:bg-red-50"
                    >

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-red">

                        <Icon
                          size={19}
                          aria-hidden="true"
                        />

                      </span>

                      <span className="min-w-0 flex-1 text-xs font-bold leading-snug text-brand-black">

                        {link.label}

                      </span>

                      <ChevronRight
                        size={13}
                        className="hidden shrink-0 text-gray-400 sm:block"
                        aria-hidden="true"
                      />

                    </a>

                  );

                })}

              </div>

              {/* BOUTON DE COMMANDE */}

              <a
                href="tel:0384860875"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-brand-red px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-rose-700"
              >

                <Phone
                  size={19}
                  aria-hidden="true"
                />

                Commander par téléphone

              </a>

              <p className="mt-3 text-center text-xs text-gray-500">

                03 84 86 08 75

              </p>

            </div>

          )}

        </div>

      </nav>

      {/* BANDEAU D'ANNONCE AUTOMATIQUE */}

      <Announcement />

    </header>

  );

};

export default Navbar;
