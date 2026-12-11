import React, { useEffect, useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';

import logoHeader from '../logo-header.jpeg';
import { getOpeningStatus } from '../config/openingHours';
import Announcement from './Announcement';

const Navbar: React.FC = () => {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [status, setStatus] = useState(() => getOpeningStatus());

  // Actualisation automatique du statut d'ouverture

  useEffect(() => {

    const interval = setInterval(() => {
      setStatus(getOpeningStatus());
    }, 15000);

    return () => clearInterval(interval);

  }, []);

  // Navigation entre les sections

  const scrollTo = (id: string) => {

    setMobileMenuOpen(false);

    if (id === 'accueil') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

      return;
    }

    requestAnimationFrame(() => {

      const element = document.getElementById(id);
      const navbar = document.getElementById('site-navbar');

      if (element) {

        const offset = (navbar?.offsetHeight || 100) + 15;

        const position =
          element.getBoundingClientRect().top +
          window.scrollY -
          offset;

        window.scrollTo({
          top: position,
          behavior: 'smooth'
        });

      }

    });

  };

  const links = [
    { label: 'Accueil', id: 'accueil' },
    { label: 'La carte', id: 'menu' },
    { label: 'Notre savoir-faire', id: 'features' },
    { label: 'Nous trouver', id: 'location' }
  ];

  return (

    <header
      id="site-navbar"
      className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100"
    >

      {/* BARRE DE NAVIGATION */}

      <nav aria-label="Navigation principale">

        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-20 xl:h-24 flex justify-between items-center gap-4">

          {/* LOGO */}

          <button
            type="button"
            onClick={() => scrollTo('accueil')}
            aria-label="Retour à l'accueil"
            className="flex items-center shrink-0"
          >

            <img
              src={logoHeader}
              alt="Devran Kebab"
              className="h-12 sm:h-14 xl:h-16 w-auto object-contain rounded-md"
            />

          </button>


          {/* NAVIGATION ORDINATEUR */}

          <div className="hidden xl:flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-gray-700">

            {links.map((link) => (

              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="px-4 py-3 border border-gray-200 rounded-full hover:border-brand-red hover:text-brand-red hover:bg-white bg-gray-50 transition-all duration-300 whitespace-nowrap"
              >

                {link.label}

              </button>

            ))}

          </div>


          {/* STATUT D'OUVERTURE */}

          <div
            className="hidden sm:flex items-center gap-2 shrink-0"
            aria-live="polite"
          >

            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                status.isOpen
                  ? 'bg-green-500 animate-pulse'
                  : 'bg-red-500'
              }`}
            />

            <div className="flex flex-col">

              <span
                className={`text-xs font-black ${
                  status.isOpen
                    ? 'text-green-700'
                    : 'text-brand-red'
                }`}
              >

                {status.label}

              </span>

              <span className="text-[10px] text-gray-500 font-medium max-w-[170px]">

                {status.detail}

              </span>

            </div>

          </div>


          {/* BOUTON DE COMMANDE */}

          <a
            href="tel:0384860875"
            className="hidden lg:flex items-center justify-center gap-2 btn-primary !py-3 !px-5 text-xs font-extrabold rounded-full shadow-md hover:scale-105 transition-transform whitespace-nowrap"
          >

            <Phone size={16} />

            03 84 86 08 75

          </a>


          {/* BOUTON TELEPHONE MOBILE */}

          <div className="flex xl:hidden items-center gap-2">

            <a
              href="tel:0384860875"
              aria-label="Appeler Devran Kebab"
              className="lg:hidden w-11 h-11 flex items-center justify-center bg-brand-red text-white rounded-full shadow-md"
            >

              <Phone size={19} />

            </a>


            {/* MENU HAMBURGER */}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={
                mobileMenuOpen
                  ? 'Fermer le menu'
                  : 'Ouvrir le menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className="w-11 h-11 flex items-center justify-center border border-gray-200 rounded-full hover:bg-gray-100 transition-colors"
            >

              {mobileMenuOpen
                ? <X size={23} />
                : <Menu size={23} />
              }

            </button>

          </div>

        </div>


        {/* STATUT D'OUVERTURE SUR TELEPHONE */}

        <div
          className="sm:hidden flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 py-2 bg-gray-50 border-t border-gray-100"
          aria-live="polite"
        >

          <span
            className={`w-2 h-2 rounded-full ${
              status.isOpen
                ? 'bg-green-500 animate-pulse'
                : 'bg-red-500'
            }`}
          />

          <span
            className={`text-[10px] font-black ${
              status.isOpen
                ? 'text-green-700'
                : 'text-brand-red'
            }`}
          >

            {status.label}

          </span>

          <span className="text-[10px] text-gray-500">

            — {status.detail}

          </span>

        </div>


        {/* MENU DEROULANT MOBILE */}

        {mobileMenuOpen && (

          <div
            id="mobile-menu"
            className="xl:hidden bg-white border-t border-gray-100 shadow-xl max-h-[60vh] overflow-y-auto"
          >

            <div className="px-5 py-5 flex flex-col gap-2">

              {links.map((link) => (

                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="w-full text-left px-5 py-4 rounded-xl bg-gray-50 font-bold uppercase text-sm tracking-wide hover:bg-red-50 hover:text-brand-red transition-colors"
                >

                  {link.label}

                </button>

              ))}

              <a
                href="tel:0384860875"
                className="btn-primary flex items-center justify-center gap-3 rounded-xl py-4 mt-2"
              >

                <Phone size={19} />

                Commander par téléphone

              </a>

            </div>

          </div>

        )}

      </nav>


      {/* BANDEAU D'ANNONCE AUTOMATIQUE */}

      <Announcement />

    </header>

  );

};

export default Navbar;
