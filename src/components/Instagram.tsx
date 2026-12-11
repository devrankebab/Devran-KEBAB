import React from 'react';
import { motion } from 'motion/react';
import {
  Instagram as InstagramIcon,
  ArrowUpRight,
  Heart
} from 'lucide-react';

import logoHeader from '../logo-header.jpeg';

const INSTAGRAM_URL =
  'https://www.instagram.com/devrankebab/';

const Instagram: React.FC = () => {

  return (

    <section
      id="instagram"
      className="relative py-12 md:py-20 bg-brand-gray scroll-mt-36"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-4">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-brand-black text-white rounded-[2rem] md:rounded-[3rem] p-7 md:p-12 overflow-hidden"
        >

          {/* DÉCORATION DE FOND */}

          <div
            className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-red opacity-20 blur-[100px] pointer-events-none"
            aria-hidden="true"
          />

          <InstagramIcon
            size={280}
            className="absolute -bottom-16 -right-12 text-white/[0.04] rotate-12 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">

            {/* PARTIE TEXTE */}

            <div className="lg:col-span-7">

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 mb-6 text-[10px] font-black uppercase tracking-widest">

                <InstagramIcon
                  size={15}
                  className="text-brand-red"
                />

                Rejoignez notre communauté

              </div>

              <h2 className="font-display text-[clamp(36px,5vw,70px)] leading-[0.95] tracking-tight">

                LA VIE EST BELLE
                <br />

                <span className="text-brand-red">

                  AUSSI SUR INSTAGRAM.

                </span>

              </h2>

              <p className="text-gray-300 text-sm md:text-base font-medium leading-relaxed mt-5 max-w-lg">

                Découvrez nos spécialités, nos nouveautés,
                nos actualités et les coulisses de Devran Kebab.
                Retrouvez-nous directement sur Instagram.

              </p>

            </div>

            {/* APERÇU DU PROFIL INSTAGRAM */}

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Découvrir le profil Instagram de Devran Kebab"
              className="lg:col-span-5 block bg-white text-brand-black rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-7 shadow-2xl group hover:-translate-y-1 transition-transform duration-300"
            >

              {/* EN-TÊTE DU PROFIL */}

              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">

                <div className="flex items-center gap-2">

                  <InstagramIcon
                    size={23}
                    strokeWidth={2}
                  />

                  <span className="font-bold text-lg tracking-tight">

                    Instagram

                  </span>

                </div>

                <ArrowUpRight
                  size={22}
                  className="text-gray-400 group-hover:text-brand-red transition-colors"
                />

              </div>

              {/* PHOTO ET IDENTIFIANT */}

              <div className="flex items-center gap-4">

                <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-full border-[3px] border-brand-red p-1">

                  <img
                    src={logoHeader}
                    alt="Logo Devran Kebab"
                    loading="lazy"
                    className="w-full h-full rounded-full object-contain bg-white"
                  />

                </div>

                <div className="min-w-0">

                  <h3 className="font-black text-lg md:text-xl break-words">

                    DEVRAN KEBAB

                  </h3>

                  <p className="text-sm text-gray-500 mt-1">

                    @devrankebab

                  </p>

                  <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wide mt-2">

                    Restaurant • Lons-le-Saunier

                  </p>

                </div>

              </div>

              {/* BIO DU PROFIL */}

              <div className="mt-5 bg-gray-50 rounded-xl p-4">

                <div className="flex items-center gap-2">

                  <Heart
                    size={16}
                    className="text-brand-red"
                    fill="currentColor"
                  />

                  <span className="font-bold text-sm">

                    La vie est belle chez Devran Kebab.

                  </span>

                </div>

                <p className="text-xs text-gray-500 mt-2 leading-relaxed">

                  Retrouvez toutes nos dernières publications
                  directement sur notre profil Instagram.

                </p>

              </div>

              {/* BOUTON INSTAGRAM */}

              <div className="mt-5 w-full bg-brand-red text-white rounded-xl py-4 px-3 flex items-center justify-center gap-3 font-black text-sm group-hover:bg-brand-black transition-colors duration-300">

                <InstagramIcon size={20} />

                Découvrir notre Instagram

                <ArrowUpRight size={18} />

              </div>

            </a>

          </div>

        </motion.div>

      </div>

    </section>

  );

};

export default Instagram;
