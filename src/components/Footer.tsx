import React, { useState } from 'react';

import {
  Instagram,
  Phone,
  MapPin,
  ArrowUp,
  ArrowUpRight,
  Mail
} from 'lucide-react';

import logoHeader from '../logo-header.webp';

import LegalModal, {
  type LegalPage
} from './LegalModal';

import { LEGAL } from '../config/legal';

import {
  openCookiePreferences
} from '../config/analytics';

// ==========================================
// DEVRAN KEBAB - PIED DE PAGE
// ==========================================

const INSTAGRAM_URL =
  'https://www.instagram.com/devran.kebab/';

const MAP_URL =
  'https://www.google.com/maps/dir/?api=1&destination=20+Rue+Georges+Trouillot+39000+Lons-le-Saunier';

// ==========================================
// LIENS DE NAVIGATION
// ==========================================

const links = [

  {
    label: 'Notre carte',
    id: 'menu',
    modal: false
  },

  {
    label: 'Nos horaires',
    id: 'horaires',
    modal: true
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
    label: 'Questions fréquentes',
    id: 'faq',
    modal: true
  },

  {
    label: 'Nous trouver',
    id: 'location',
    modal: true
  }

];

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const Footer: React.FC = () => {

  const year = new Date().getFullYear();

  const [legalPage, setLegalPage] =
    useState<LegalPage | null>(null);

  // ==========================================
  // NAVIGATION ENTRE LES SECTIONS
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

    <>

      <footer className="relative overflow-hidden bg-brand-black py-7 text-white sm:py-9 lg:py-10">

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-4">

          {/* CONTENU PRINCIPAL */}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">

            {/* IDENTITÉ DU RESTAURANT */}

            <div className="lg:col-span-4">

              <div className="flex items-center justify-between gap-4">

                <a
                  href="#accueil"
                  onClick={event =>
                    handleNavigation(event, 'accueil')
                  }
                  aria-label="Retour à l'accueil de Devran Kebab"
                  className="inline-flex shrink-0"
                >

                  <img
                    src={logoHeader}
                    alt="Devran Kebab"
                    width={1655}
                    height={724}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-auto rounded-lg object-contain sm:h-14"
                  />

                </a>

                {/* INSTAGRAM */}

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Suivre Devran Kebab sur Instagram"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition-colors hover:border-brand-red hover:bg-brand-red"
                >

                  <Instagram
                    size={21}
                    aria-hidden="true"
                  />

                </a>

              </div>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-300">

                Votre restaurant de kebab traditionnel
                à Lons-le-Saunier. Le goût, la qualité
                et la générosité.

              </p>

              <span className="mt-3 block text-xs font-bold tracking-wide text-red-400">

                LA VIE EST BELLE CHEZ DEVRAN KEBAB.

              </span>

            </div>

            {/* NAVIGATION */}

            <div className="lg:col-span-4">

              <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-white">

                Navigation rapide

              </h2>

              <nav
                aria-label="Navigation du pied de page"
                className="grid grid-cols-2 gap-x-3 gap-y-1"
              >

                {links.map(link => (

                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={event =>
                      handleNavigation(event, link.id)
                    }
                    aria-haspopup={
                      link.modal ? 'dialog' : undefined
                    }
                    className="group flex min-h-9 items-center gap-1.5 py-2 text-xs font-medium leading-relaxed text-gray-300 transition-colors hover:text-white sm:text-sm"
                  >

                    <span>

                      {link.label}

                    </span>

                    <ArrowUpRight
                      size={12}
                      className="shrink-0 text-red-400"
                      aria-hidden="true"
                    />

                  </a>

                ))}

              </nav>

            </div>

            {/* COORDONNÉES */}

            <div className="min-w-0 sm:col-span-2 lg:col-span-4">

              <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-white">

                Contact et accès

              </h2>

              <div className="space-y-2">

                {/* ADRESSE */}

                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-10 items-center gap-3 rounded-lg py-1 text-gray-300 transition-colors hover:text-white"
                >

                  <MapPin
                    size={19}
                    className="shrink-0 text-red-400"
                    aria-hidden="true"
                  />

                  <span className="text-sm leading-relaxed">

                    {LEGAL.address}

                    <br />

                    {LEGAL.postalCode} {LEGAL.city}

                  </span>

                </a>

                {/* TÉLÉPHONES */}

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">

                  <a
                    href="tel:0384860875"
                    className="flex min-h-10 items-center gap-2 text-sm font-bold text-gray-300 transition-colors hover:text-white"
                  >

                    <Phone
                      size={17}
                      className="shrink-0 text-red-400"
                      aria-hidden="true"
                    />

                    {LEGAL.phone}

                  </a>

                  <a
                    href="tel:0610915963"
                    className="flex min-h-10 items-center gap-2 text-sm font-bold text-gray-300 transition-colors hover:text-white"
                  >

                    <Phone
                      size={17}
                      className="shrink-0 text-red-400"
                      aria-hidden="true"
                    />

                    {LEGAL.mobile}

                  </a>

                </div>

                {/* ADRESSE E-MAIL */}

                <a
                  href={`mailto:${LEGAL.email}`}
                  className="flex min-h-10 items-center gap-3 text-gray-300 transition-colors hover:text-white"
                >

                  <Mail
                    size={18}
                    className="shrink-0 text-red-400"
                    aria-hidden="true"
                  />

                  <span className="min-w-0 break-all text-sm">

                    {LEGAL.email}

                  </span>

                </a>

              </div>

            </div>

          </div>

          {/* INFORMATIONS LÉGALES */}

          <div className="mt-6 border-t border-white/10 pt-4 sm:mt-8">

            <nav
              aria-label="Informations légales et confidentialité"
              className="flex flex-wrap items-center gap-x-5 gap-y-1"
            >

              <button
                type="button"
                onClick={() => setLegalPage('legal')}
                aria-haspopup="dialog"
                className="min-h-10 py-2 text-xs text-gray-300 underline-offset-4 transition-colors hover:text-white hover:underline"
              >

                Mentions légales

              </button>

              <button
                type="button"
                onClick={() => setLegalPage('privacy')}
                aria-haspopup="dialog"
                className="min-h-10 py-2 text-xs text-gray-300 underline-offset-4 transition-colors hover:text-white hover:underline"
              >

                Politique de confidentialité

              </button>

              <button
                type="button"
                onClick={openCookiePreferences}
                className="min-h-10 py-2 text-xs text-gray-300 underline-offset-4 transition-colors hover:text-white hover:underline"
              >

                Gestion des cookies

              </button>

            </nav>

            {/* COPYRIGHT ET RETOUR EN HAUT */}

            <div className="mt-3 flex items-center justify-between gap-4">

              <p className="text-[11px] leading-relaxed text-gray-400 sm:text-xs">

                © {year} Devran Kebab.
                Tous droits réservés.

              </p>

              <a
                href="#accueil"
                onClick={event =>
                  handleNavigation(event, 'accueil')
                }
                aria-label="Retour en haut de page"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition-colors hover:border-brand-red hover:bg-brand-red"
              >

                <ArrowUp
                  size={20}
                  aria-hidden="true"
                />

              </a>

            </div>

          </div>

        </div>

      </footer>

      {/* FENÊTRE LÉGALE */}

      {legalPage && (

        <LegalModal
          page={legalPage}
          onClose={() => setLegalPage(null)}
        />

      )}

    </>

  );

};

export default Footer;
