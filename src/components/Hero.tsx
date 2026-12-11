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
      className="relative min-h-screen flex items-center pt-32 pb-20 lg:pt-28 lg:pb-24 bg-brand-white text-brand-black overflow-hidden"
    >

      {/* Décoration de fond */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-red-50 rounded-full blur-3xl opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 w-full z-10 relative">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* PARTIE TEXTE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8"
          >

            {/* Badge qualité */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-brand-red rounded-full text-xs font-black uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-red" />
              Premium & Fait Maison
            </div>

            {/* TITRE PRINCIPAL */}
            <h1 className="text-[clamp(48px,7vw,100px)] font-display mb-8 leading-[0.9] tracking-tight text-brand-black">
              LA VIE EST BELLE
              <br />
              CHEZ
              <br />
              <span className="text-brand-red">
                DEVRAN KEBAB.
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-xl font-medium leading-relaxed">
              Le vrai kebab 100% veau à Lons-le-Saunier.
              Des ingrédients frais, une viande d'exception
              et un savoir-faire artisanal.
            </p>

            {/* BOUTONS */}
            <div className="flex flex-col sm:flex-row gap-4">

              <a
                href="tel:0384860875"
                className="btn-primary w-full sm:w-auto px-8 py-5 text-lg flex items-center justify-center gap-3 active:scale-95 hover:scale-[1.02] transition-all"
              >
                <Phone size={20} />
                Commander par téléphone
              </a>

              <button
                type="button"
                onClick={scrollToMenu}
                className="w-full sm:w-auto px-8 py-5 text-lg font-bold border-2 border-brand-black rounded-2xl flex items-center justify-center gap-3 hover:bg-brand-black hover:text-white active:scale-95 transition-all duration-300"
              >
                Découvrir notre carte
                <ArrowDown size={20} />
              </button>

            </div>

            {/* LOCALISATION */}
            <div className="flex items-center gap-3 mt-8">

              <MapPin
                size={24}
                className="text-brand-red shrink-0"
              />

              <div className="flex flex-col">
                <span className="text-sm font-black uppercase tracking-wider">
                  Lons-le-Saunier
                </span>

                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                  20 Rue Georges Trouillot
                </span>
              </div>

            </div>

            {/* ARGUMENTS COMMERCIAUX */}
            <div className="mt-12 grid grid-cols-3 gap-3 md:gap-8">

              <div className="border-l-4 border-brand-red pl-3 md:pl-4">
                <h4 className="font-display text-lg md:text-2xl">
                  100% Veau
                </h4>

                <p className="mt-1 text-[10px] md:text-xs text-gray-500 uppercase font-black tracking-wide">
                  Origine Bouchère
                </p>
              </div>

              <div className="border-l-4 border-brand-red pl-3 md:pl-4">
                <h4 className="font-display text-lg md:text-2xl">
                  Fait Maison
                </h4>

                <p className="mt-1 text-[10px] md:text-xs text-gray-500 uppercase font-black tracking-wide">
                  Recette Tradition
                </p>
              </div>

              <div className="border-l-4 border-brand-red pl-3 md:pl-4">
                <h4 className="font-display text-lg md:text-2xl">
                  Thé Offert
                </h4>

                <p className="mt-1 text-[10px] md:text-xs text-gray-500 uppercase font-black tracking-wide">
                  Accueil Turc
                </p>
              </div>

            </div>

          </motion.div>

          {/* PARTIE PHOTOGRAPHIE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-4 relative mt-4 lg:mt-0 max-w-sm lg:max-w-none w-full mx-auto"
          >

            {/* BADGE GOOGLE CLIQUABLE */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Devran+Kebab+20+Rue+Georges+Trouillot+Lons-le-Saunier"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Consulter les avis Google de Devran Kebab"
              className="absolute -top-5 -right-2 lg:-top-10 lg:-right-6 badge-float z-20 bg-white p-4 lg:p-6 rounded-3xl shadow-2xl border border-gray-50 text-center hover:scale-105 transition-transform"
            >

              <div className="text-brand-red font-black text-3xl lg:text-4xl mb-2">
                4.8/5
              </div>

              <div className="text-yellow-400 flex justify-center gap-1 mb-2">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill="currentColor"
                    strokeWidth={0}
                  />
                ))}

              </div>

              <div className="text-[10px] text-gray-500 font-black uppercase tracking-wide">
                Avis Google
              </div>

              <div className="text-[10px] text-brand-red font-bold mt-1">
                Consulter les avis
              </div>

            </a>

            {/* PHOTOGRAPHIE ACTUELLE DU KEBAB */}
            <div className="rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden shadow-2xl border-[8px] lg:border-[12px] border-white rotate-2 bg-brand-gray relative aspect-[4/5] lg:aspect-[3/4] group">

              <img
                src={kebabHeroImg}
                alt="Sandwich kebab Devran Kebab à Lons-le-Saunier"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="eager"
                fetchPriority="high"
              />

            </div>

          </motion.div>

        </div>

      </div>

      {/* SIGNATURE DE MARQUE */}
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
