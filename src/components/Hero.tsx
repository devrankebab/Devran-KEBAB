import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowDown, MapPin, Star } from 'lucide-react';
import kebabHeroImg from '../kebab-hero.jpg';

const Hero: React.FC = () => {

  const scrollToMenu = () => {
    const menu = document.getElementById('menu');

    if (menu) {
      menu.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center pt-28 pb-12 lg:pt-28 lg:pb-24 bg-brand-white text-brand-black overflow-hidden"
    >

      {/* Décoration de fond */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-red-50 rounded-full blur-3xl opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-4 w-full z-10 relative">

        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_auto] gap-x-12 gap-y-7 lg:gap-y-8 items-center">

          {/* TITRE PRINCIPAL */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:self-end"
          >

            {/* Badge qualité */}

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-brand-red rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider mb-5 lg:mb-6">

              <span className="w-2 h-2 rounded-full bg-brand-red" />

              Premium & Fait Maison

            </div>

            {/* Slogan */}

            <h1 className="text-[clamp(38px,9vw,100px)] font-display leading-[0.9] tracking-tight text-brand-black">

              LA VIE EST BELLE
              <br />

              CHEZ
              <br />

              <span className="text-brand-red">
                DEVRAN KEBAB.
              </span>

            </h1>

          </motion.div>


          {/* PHOTOGRAPHIE DU KEBAB */}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 relative w-full max-w-[340px] sm:max-w-md lg:max-w-none mx-auto mt-3 lg:mt-0"
          >

            {/* Badge Google */}

            <a
              href="https://www.google.com/maps/search/?api=1&query=Devran+Kebab+20+Rue+Georges+Trouillot+Lons-le-Saunier"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Consulter les avis Google de Devran Kebab"
              className="absolute -top-3 -right-2 lg:-top-10 lg:-right-6 badge-float z-20 bg-white p-3 lg:p-6 rounded-2xl lg:rounded-3xl shadow-2xl border border-gray-50 text-center hover:scale-105 transition-transform"
            >

              <div className="text-brand-red font-black text-2xl lg:text-4xl mb-1">
                4,7/5
              </div>

              <div className="text-yellow-400 flex justify-center gap-0.5 mb-2">

                {[...Array(5)].map((_, i) => (

                  <Star
                    key={i}
                    size={12}
                    fill="currentColor"
                    strokeWidth={0}
                  />

                ))}

              </div>

              <div className="text-[9px] lg:text-[10px] text-gray-500 font-black uppercase tracking-wide">
                Avis Google
              </div>

              <div className="text-[9px] lg:text-[10px] text-brand-red font-bold mt-1">
                Consulter les avis
              </div>

            </a>


            {/* Image originale */}

            <div className="rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl border-[7px] lg:border-[12px] border-white rotate-2 bg-brand-gray relative aspect-[5/4] sm:aspect-[4/5] lg:aspect-[3/4] group">

              <img
                src={kebabHeroImg}
                alt="Sandwich kebab Devran Kebab à Lons-le-Saunier"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="eager"
                fetchPriority="high"
              />

            </div>

          </motion.div>


          {/* DESCRIPTION ET BOUTONS */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-8 lg:col-start-1 lg:row-start-2 lg:self-start"
          >

            {/* Description */}

            <p className="text-base sm:text-lg lg:text-xl text-gray-500 mb-6 lg:mb-10 max-w-xl font-medium leading-relaxed">

              Le vrai kebab 100% veau à Lons-le-Saunier.
              Des ingrédients frais, une viande d'exception
              et un savoir-faire artisanal.

            </p>


            {/* Boutons */}

            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">

              <a
                href="tel:0384860875"
                className="btn-primary w-full sm:w-auto px-5 lg:px-8 py-4 lg:py-5 text-base lg:text-lg flex items-center justify-center gap-3 active:scale-95 hover:scale-[1.02] transition-all"
              >

                <Phone size={20} />

                Commander par téléphone

              </a>


              <button
                type="button"
                onClick={scrollToMenu}
                className="w-full sm:w-auto px-5 lg:px-8 py-4 lg:py-5 text-base lg:text-lg font-bold border-2 border-brand-black rounded-2xl flex items-center justify-center gap-3 hover:bg-brand-black hover:text-white active:scale-95 transition-all duration-300"
              >

                Découvrir notre carte

                <ArrowDown size={20} />

              </button>

            </div>


            {/* Localisation */}

            <a
              href="https://www.google.com/maps/search/?api=1&query=Devran+Kebab+20+Rue+Georges+Trouillot+Lons-le-Saunier"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 mt-6 lg:mt-8 group"
            >

              <MapPin
                size={23}
                className="text-brand-red shrink-0"
              />

              <div className="flex flex-col">

                <span className="text-sm font-black uppercase tracking-wider group-hover:text-brand-red transition-colors">

                  Lons-le-Saunier

                </span>

                <span className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-widest">

                  20 Rue Georges Trouillot

                </span>

              </div>

            </a>


            {/* Engagements qualité */}

            <div className="mt-8 lg:mt-12 grid grid-cols-3 gap-2 sm:gap-5 lg:gap-8">

              {/* 100% Veau */}

              <div className="border-l-[3px] lg:border-l-4 border-brand-red pl-2 lg:pl-4">

                <h4 className="font-display text-base sm:text-xl lg:text-2xl">
                  100% Veau
                </h4>

                <p className="mt-1 text-[9px] sm:text-[10px] lg:text-xs text-gray-500 uppercase font-black tracking-wide">
                  Origine Bouchère
                </p>

              </div>


              {/* Fait Maison */}

              <div className="border-l-[3px] lg:border-l-4 border-brand-red pl-2 lg:pl-4">

                <h4 className="font-display text-base sm:text-xl lg:text-2xl">
                  Fait Maison
                </h4>

                <p className="mt-1 text-[9px] sm:text-[10px] lg:text-xs text-gray-500 uppercase font-black tracking-wide">
                  Recette Tradition
                </p>

              </div>


              {/* Thé offert */}

              <div className="border-l-[3px] lg:border-l-4 border-brand-red pl-2 lg:pl-4">

                <h4 className="font-display text-base sm:text-xl lg:text-2xl">
                  Thé Offert
                </h4>

                <p className="mt-1 text-[9px] sm:text-[10px] lg:text-xs text-gray-500 uppercase font-black tracking-wide">
                  Accueil Turc
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>


      {/* Signature ordinateur */}

      <div className="absolute bottom-8 left-10 hidden lg:flex items-center gap-3 opacity-20 select-none">

        <span className="font-display text-4xl tracking-tighter">
          DEVRAN KEBAB
        </span>

        <span className="font-display text-2xl px-1 text-brand-black">
          -
        </span>

        <span className="font-display text-4xl tracking-tighter">
          ORIGINE FRANCE
        </span>

      </div>

    </section>
  );
};

export default Hero;
