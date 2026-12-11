import React, { useEffect, useRef, useState } from 'react';

import {
  Phone,
  Menu,
  X,
  Home,
  UtensilsCrossed,
  ChefHat,
  Heart,
  Star,
  Instagram,
  HelpCircle,
  MapPin
} from 'lucide-react';

import logoHeader from '../logo-header.webp';
import { getOpeningStatus } from '../config/openingHours';
import Announcement from './Announcement';

const Navbar: React.FC = () => {

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [status, setStatus] =
    useState(() => getOpeningStatus());

  const menuButtonRef =
    useRef<HTMLButtonElement>(null);

  // ACTUALISATION DES HORAIRES

  useEffect(() => {

    const interval = setInterval(() => {
      setStatus(getOpeningStatus());
    }, 15000);

    return () => clearInterval(interval);

  }, []);

  // FERMETURE DU MENU AVEC ECHAP

  useEffect(() => {

    if (!mobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {

      if (event.key === 'Escape') {

        setMobileMenuOpen(false);

        menuButtonRef.current?.focus();

      }

    };

    window.addEventListener('keydown', handleEscape);

    return () =>
      window.removeEventListener('keydown', handleEscape);

  }, [mobileMenuOpen]);

  // FERMETURE DU MENU SUR GRAND ÉCRAN

  useEffect(() => {

    const handleResize = () => {

      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }

    };

    window.addEventListener('resize', handleResize);

    return () =>
      window.removeEventListener('resize', handleResize);

  }, []);

  // PRÉFÉRENCES D'ANIMATION

  const getScrollBehavior = (): ScrollBehavior => {

    return window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
      ? 'auto'
      : 'smooth';

  };

  // NAVIGATION ENTRE LES SECTIONS

  const scrollTo = (id: string) => {

    setMobileMenuOpen(false);

    if (id === 'accueil') {

      window.scrollTo({
        top: 0,
        behavior: getScrollBehavior()
      });

      return;

    }

    requestAnimationFrame(() => {

      const element = document.getElementById(id);
      const navbar = document.getElementById('site-navbar');
      const mobileMenu = document.getElementById('mobile-menu');

      if (element) {

        const offset =
          (navbar?.offsetHeight || 100) -
          (mobileMenu?.offsetHeight || 0) +
          15;

        window.scrollTo({

          top:
            element.getBoundingClientRect().top +
            window.scrollY -
            offset,

          behavior: getScrollBehavior()

        });

      }

    });

  };

  // NAVIGATION ORDINATEUR

  const desktopLinks = [

    { label: 'Accueil', id: 'accueil' },
    { label: 'La carte', id: 'menu' },
    { label: 'Notre savoir-faire', id: 'features' },
    { label: 'Avis clients', id: 'avis' },
    { label: 'Nous trouver', id: 'location' }

  ];

  // NAVIGATION MOBILE

  const mobileLinks = [

    {
      label: 'Accueil',
      id: 'accueil',
      icon: Home
    },

    {
      label: 'Notre carte',
      id: 'menu',
      icon: UtensilsCrossed
    },

    {
      label: 'Notre savoir-faire',
      id: 'features',
      icon: ChefHat
    },

    {
      label: 'Notre histoire',
      id: 'histoire',
      icon: Heart
    },

    {
      label: 'Avis clients',
      id: 'avis',
      icon: Star
    },

    {
      label: 'Instagram',
      id: 'instagram',
      icon: Instagram
    },

    {
      label: 'Questions fréquentes',
      id: 'faq',
      icon: HelpCircle
    },

    {
      label: 'Nous trouver',
      id: 'location',
      icon: MapPin
    }

  ];

  return (

    <header
      id="site-navbar"
      className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100"
    >

      <nav aria-label="Navigation principale">

        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-[72px] xl:h-24 flex justify-between items-center gap-3">

          {/* LOGO OPTIMISÉ WEBP */}

          <button
            type="button"
            onClick={() => scrollTo('accueil')}
            aria-label="Retour à l'accueil"
            className="flex items-center shrink-0"
          >

            <img
              src={logoHeader}
              alt="Devran Kebab"
              width={1655}
              height={724}
              loading="eager"
              decoding="async"
              className="h-12 sm:h-14 xl:h-16 w-auto object-contain rounded-md"
            />

          </button>

          {/* NAVIGATION ORDINATEUR */}

          <div className="hidden xl:flex items-center gap-1">

            {desktopLinks.map(link => (

              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="px-3 py-3 rounded-full text-xs font-bold uppercase tracking-wide text-gray-700 hover:bg-red-50 hover:text-brand-red transition-colors whitespace-nowrap"
              >

                {link.label}

              </button>

            ))}

          </div>

          {/* STATUT D'OUVERTURE ORDINATEUR */}

          <div
            className="hidden sm:flex items-center gap-2 shrink-0"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >

            <span
              aria-hidden="true"
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                status.isOpen
                  ? 'bg-green-500 motion-safe:animate-pulse'
                  : 'bg-red-500'
              }`}
            />

            <div className="flex flex-col">

              <span className={`text-xs font-black ${
                status.isOpen
                  ? 'text-green-700'
                  : 'text-brand-red'
              }`}>

                {status.label}

              </span>

              <span className="text-[10px] text-gray-600 font-medium max-w-[170px] leading-relaxed">

                {status.detail}

              </span>

            </div>

          </div>

          {/* TÉLÉPHONE ORDINATEUR */}

          <a
            href="tel:0384860875"
            className="hidden lg:flex items-center justify-center gap-2 bg-brand-red text-white px-5 py-3 rounded-full font-black text-xs shadow-sm hover:opacity-90 active:scale-95 transition-all whitespace-nowrap"
          >

            <Phone
              size={16}
              aria-hidden="true"
            />

            03 84 86 08 75

          </a>

          {/* BOUTONS MOBILE */}

          <div className="flex xl:hidden items-center gap-2">

            <a
              href="tel:0384860875"
              aria-label="Appeler Devran Kebab"
              className="lg:hidden w-11 h-11 flex items-center justify-center bg-brand-red text-white rounded-full shadow-sm"
            >

              <Phone
                size={19}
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
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"
            >

              {mobileMenuOpen
                ? <X size={23} aria-hidden="true" />
                : <Menu size={23} aria-hidden="true" />
              }

            </button>

          </div>

        </div>

        {/* STATUT D'OUVERTURE MOBILE */}

        <div
          className="sm:hidden flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 py-2 bg-gray-50 border-t border-gray-100"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >

          <span
            aria-hidden="true"
            className={`w-2 h-2 rounded-full ${
              status.isOpen
                ? 'bg-green-500 motion-safe:animate-pulse'
                : 'bg-red-500'
            }`}
          />

          <span className={`text-[10px] font-black ${
            status.isOpen
              ? 'text-green-700'
              : 'text-brand-red'
          }`}>

            {status.label}

          </span>

          <span className="text-[10px] text-gray-600">

            <span aria-hidden="true">· </span>

            {status.detail}

          </span>

        </div>

        {/* MENU DÉROULANT MOBILE */}

        <div
          id="mobile-menu"
          hidden={!mobileMenuOpen}
          className="xl:hidden border-t border-gray-100 bg-white shadow-xl max-h-[60dvh] overflow-y-auto overscroll-contain"
        >

          {mobileMenuOpen && (

            <div className="max-w-xl mx-auto px-4 py-4">

              <div className="grid grid-cols-2 gap-3">

                {mobileLinks.map(link => {

                  const Icon = link.icon;

                  return (

                    <button
                      key={link.id}
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className="min-w-0 flex flex-col items-center justify-center gap-3 bg-brand-gray border border-gray-100 rounded-2xl px-3 py-5 text-center hover:bg-red-50 hover:border-red-200 transition-colors"
                    >

                      <Icon
                        size={24}
                        className="text-brand-red"
                        aria-hidden="true"
                      />

                      <span className="text-xs font-black text-brand-black leading-snug">

                        {link.label}

                      </span>

                    </button>

                  );

                })}

              </div>

              {/* BOUTON DE COMMANDE */}

              <a
                href="tel:0384860875"
                className="mt-4 w-full bg-brand-red text-white rounded-2xl py-4 px-5 flex items-center justify-center gap-3 font-black text-sm"
              >

                <Phone
                  size={20}
                  aria-hidden="true"
                />

                Commander par téléphone

              </a>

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
