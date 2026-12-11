import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  UtensilsCrossed,
  Phone,
  MapPin
} from 'lucide-react';

const StickyCall: React.FC = () => {

  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {

    const handleScroll = () => {

      const menu = document.getElementById('menu');
      const navbar = document.getElementById('site-navbar');
      const offset = (navbar?.offsetHeight || 100) + 40;

      if (menu && menu.getBoundingClientRect().top <= offset &&
          menu.getBoundingClientRect().bottom > offset) {

        setActiveSection('menu');

      } else if (window.scrollY < 200) {

        setActiveSection('accueil');

      } else {

        setActiveSection('');

      }

    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };

  }, []);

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

      const offset = (navbar?.offsetHeight || 100) + 10;

      window.scrollTo({
        top:
          element.getBoundingClientRect().top +
          window.scrollY -
          offset,
        behavior: 'smooth'
      });

    }

  };

  return (

    <>

      {/* Espace pour éviter de masquer le bas du site */}

      <div
        className="md:hidden shrink-0"
        style={{
          height: 'calc(96px + env(safe-area-inset-bottom))'
        }}
        aria-hidden="true"
      />

      {/* NAVIGATION MOBILE */}

      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        aria-label="Navigation mobile rapide"
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-100 shadow-[0_-8px_35px_rgba(0,0,0,0.10)]"
        style={{
          paddingBottom: 'env(safe-area-inset-bottom)'
        }}
      >

        <div className="grid grid-cols-4 items-center gap-1 px-2 py-3">

          {/* ACCUEIL */}

          <button
            type="button"
            onClick={() => scrollTo('accueil')}
            aria-current={
              activeSection === 'accueil' ? 'location' : undefined
            }
            className={`flex flex-col items-center justify-center gap-1.5 py-2 rounded-xl transition-colors ${
              activeSection === 'accueil'
                ? 'text-brand-red'
                : 'text-gray-500'
            }`}
          >

            <Home size={23} strokeWidth={2} />

            <span className="text-[10px] font-black uppercase tracking-wide">
              Accueil
            </span>

          </button>


          {/* CARTE */}

          <button
            type="button"
            onClick={() => scrollTo('menu')}
            aria-current={
              activeSection === 'menu' ? 'location' : undefined
            }
            className={`flex flex-col items-center justify-center gap-1.5 py-2 rounded-xl transition-colors ${
              activeSection === 'menu'
                ? 'text-brand-red'
                : 'text-gray-500'
            }`}
          >

            <UtensilsCrossed size={23} strokeWidth={2} />

            <span className="text-[10px] font-black uppercase tracking-wide">
              La carte
            </span>

          </button>


          {/* COMMANDER */}

          <a
            href="tel:0384860875"
            className="flex flex-col items-center justify-center gap-1 bg-brand-red text-white rounded-2xl py-3 px-1 shadow-lg active:scale-95 transition-transform"
          >

            <Phone size={23} strokeWidth={2.5} />

            <span className="text-[9px] font-black uppercase">
              Commander
            </span>

          </a>


          {/* ITINERAIRE */}

          <a
            href="https://www.google.com/maps/dir/?api=1&destination=20+Rue+Georges+Trouillot+39000+Lons-le-Saunier"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1.5 py-2 rounded-xl text-gray-500 hover:text-brand-red transition-colors"
          >

            <MapPin size={23} strokeWidth={2} />

            <span className="text-[10px] font-black uppercase tracking-wide">
              Itinéraire
            </span>

          </a>

        </div>

      </motion.nav>

    </>

  );

};

export default StickyCall;
