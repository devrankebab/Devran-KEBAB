import React, { useState } from 'react';

import {
  Instagram,
  Phone,
  MapPin,
  ArrowUp,
  ArrowUpRight,
  Mail
} from 'lucide-react';

import logoHeader from '../logo-header.jpeg';

import LegalModal, {
  type LegalPage
} from './LegalModal';

import { LEGAL } from '../config/legal';

import {
  openCookiePreferences
} from '../config/analytics';

const INSTAGRAM_URL =
  'https://www.instagram.com/devran.kebab/';

const MAP_URL =
  'https://www.google.com/maps/dir/?api=1&destination=20+Rue+Georges+Trouillot+39000+Lons-le-Saunier';

const Footer: React.FC = () => {

  const year = new Date().getFullYear();

  const [legalPage, setLegalPage] =
    useState<LegalPage | null>(null);

  const scrollTo = (id: string) => {

    if (id === 'accueil') {

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

      return;

    }

    const element = document.getElementById(id);
    const navbar = document.getElementById('site-navbar');

    if (element) {

      const offset = (navbar?.offsetHeight || 100) + 15;

      window.scrollTo({
        top:
          element.getBoundingClientRect().top +
          window.scrollY -
          offset,
        behavior: 'smooth'
      });

    }

  };

  const links = [

    { label: 'Accueil', id: 'accueil' },
    { label: 'Notre carte', id: 'menu' },
    { label: 'Notre savoir-faire', id: 'features' },
    { label: 'Notre histoire', id: 'histoire' },
    { label: 'Avis clients', id: 'avis' },
    { label: 'Questions fréquentes', id: 'faq' },
    { label: 'Nous trouver', id: 'location' }

  ];

  return (

    <>

      <footer className="relative bg-brand-black text-white pt-12 md:pt-16 pb-28 md:pb-8 overflow-hidden">

        {/* DÉCORATION DE FOND */}

        <div
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-red opacity-10 rounded-full blur-[100px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-4 relative">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12">

            {/* IDENTITÉ DU RESTAURANT */}

            <div className="lg:col-span-5">

              <button
                type="button"
                onClick={() => scrollTo('accueil')}
                aria-label="Retour à l'accueil"
                className="inline-block"
              >

                <img
                  src={logoHeader}
                  alt="Devran Kebab"
                  loading="lazy"
                  className="h-16 md:h-20 w-auto object-contain rounded-xl"
                />

              </button>

              <p className="text-gray-400 text-sm font-medium leading-relaxed mt-5 max-w-sm">

                Votre restaurant de kebab traditionnel
                à Lons-le-Saunier. Retrouvez le goût,
                la qualité et la générosité dans chacune
                de nos spécialités.

              </p>

              {/* INSTAGRAM */}

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suivre devran.kebab sur Instagram"
                className="inline-flex items-center gap-3 mt-6 group"
              >

                <div className="w-12 h-12 bg-white/10 border border-white/10 rounded-xl flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red transition-colors">

                  <Instagram size={23} />

                </div>

                <div>

                  <span className="block text-white text-sm font-bold">

                    @devran.kebab

                  </span>

                  <span className="text-gray-400 text-xs">

                    Retrouvez-nous sur Instagram

                  </span>

                </div>

              </a>

            </div>

            {/* NAVIGATION */}

            <div className="lg:col-span-3">

              <h3 className="font-display text-2xl mb-5">

                Navigation

              </h3>

              <div className="w-8 h-[3px] bg-brand-red mb-6" />

              <nav
                aria-label="Navigation du pied de page"
                className="flex flex-col items-start gap-3"
              >

                {links.map(link => (

                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-gray-400 text-sm font-medium hover:text-white transition-colors flex items-center gap-2 group text-left"
                  >

                    <span>{link.label}</span>

                    <ArrowUpRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 text-brand-red transition-opacity"
                      aria-hidden="true"
                    />

                  </button>

                ))}

              </nav>

            </div>

            {/* COORDONNÉES */}

            <div className="lg:col-span-4 min-w-0">

              <h3 className="font-display text-2xl mb-5">

                Contact

              </h3>

              <div className="w-8 h-[3px] bg-brand-red mb-6" />

              <div className="space-y-5">

                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >

                  <MapPin
                    size={21}
                    className="text-brand-red shrink-0"
                  />

                  <div>

                    <p className="text-sm font-bold group-hover:text-brand-red transition-colors">

                      {LEGAL.address}

                    </p>

                    <p className="text-gray-400 text-sm mt-1">

                      {LEGAL.postalCode} {LEGAL.city}

                    </p>

                  </div>

                </a>

                <a
                  href="tel:0384860875"
                  className="flex items-center gap-3 hover:text-brand-red transition-colors"
                >

                  <Phone
                    size={20}
                    className="text-brand-red shrink-0"
                  />

                  <span className="text-sm font-bold">

                    {LEGAL.phone}

                  </span>

                </a>

                <a
                  href="tel:0610915963"
                  className="flex items-center gap-3 hover:text-brand-red transition-colors"
                >

                  <Phone
                    size={20}
                    className="text-brand-red shrink-0"
                  />

                  <span className="text-sm font-bold">

                    {LEGAL.mobile}

                  </span>

                </a>

                {/* ADRESSE E-MAIL */}

                <a
                  href={`mailto:${LEGAL.email}`}
                  className="flex items-center gap-3 hover:text-brand-red transition-colors"
                >

                  <Mail
                    size={20}
                    className="text-brand-red shrink-0"
                  />

                  <span className="text-sm font-bold break-all">

                    {LEGAL.email}

                  </span>

                </a>

              </div>

              {/* COMMANDE */}

              <a
                href="tel:0384860875"
                className="mt-7 bg-brand-red text-white px-6 py-4 rounded-xl font-black text-sm flex items-center justify-center gap-3 w-full sm:w-fit hover:opacity-90 active:scale-95 transition-all"
              >

                <Phone size={18} />

                Commander par téléphone

              </a>

            </div>

          </div>

          {/* PARTIE INFÉRIEURE */}

          <div className="border-t border-white/10 pt-7">

            <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

              <p className="text-gray-500 text-xs font-medium text-center sm:text-left">

                © {year} Devran Kebab.
                Tous droits réservés.

              </p>

              <button
                type="button"
                onClick={() => scrollTo('accueil')}
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                aria-label="Retour en haut de page"
              >

                <span className="text-xs font-bold">

                  Retour en haut

                </span>

                <span className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">

                  <ArrowUp size={19} />

                </span>

              </button>

            </div>

            {/* INFORMATIONS LÉGALES */}

            <nav
              aria-label="Informations légales et confidentialité"
              className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-3 mt-6 text-xs text-gray-400"
            >

              <button
                type="button"
                onClick={() => setLegalPage('legal')}
                className="py-2 hover:text-white underline-offset-4 hover:underline transition-colors"
              >

                Mentions légales

              </button>

              <span
                className="text-gray-600"
                aria-hidden="true"
              >

                ·

              </span>

              <button
                type="button"
                onClick={() => setLegalPage('privacy')}
                className="py-2 hover:text-white underline-offset-4 hover:underline transition-colors"
              >

                Politique de confidentialité

              </button>

              <span
                className="text-gray-600"
                aria-hidden="true"
              >

                ·

              </span>

              <button
                type="button"
                onClick={openCookiePreferences}
                className="py-2 hover:text-white underline-offset-4 hover:underline transition-colors"
              >

                Gestion des cookies

              </button>

            </nav>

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
