import React from 'react';
import { motion } from 'motion/react';
import {
  Instagram as InstagramIcon,
  ArrowUpRight,
  MapPin
} from 'lucide-react';

import logoHeader from '../logo-header.jpeg';

const INSTAGRAM_URL =
  'https://www.instagram.com/devran.kebab/';

const Instagram: React.FC = () => {

  return (

    <section
      id="instagram"
      className="relative py-12 md:py-16 bg-brand-gray scroll-mt-36"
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
            className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-red opacity-15 blur-[100px] pointer-events-none"
            aria-hidden="true"
          />

          <InstagramIcon
            size={280}
            className="absolute -bottom-16 -right-12 text-white/[0.04] rotate-12 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">

            {/* PRÉSENTATION */}

            <div className="lg:col-span-7">

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 mb-6 text-[10px] font-black uppercase tracking-widest">

                <InstagramIcon
                  size={15}
                  className="text-brand-red"
                />

                Notre communauté

              </div>

              <h2 className="font-display text-[clamp(36px,5vw,65px)] leading-[0.95] tracking-tight">

                RETROUVEZ-NOUS
                <br />

                <span className="text-brand-red">

                  SUR INSTAGRAM.

                </span>

              </h2>

              <p className="text-gray-300 text-sm md:text-base font-medium leading-relaxed mt-5 max-w-lg">

                Nos spécialités, nos nouveautés,
                nos actualités et les coulisses
                du restaurant. Découvrez tout
                l'univers de Devran Kebab sur Instagram.

              </p>

            </div>

            {/* MINIATURE DU PROFIL */}

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Voir le profil Instagram devran.kebab"
              className="lg:col-span-5 block bg-white text-brand-black rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-7 shadow-2xl group hover:-translate-y-1 transition-transform duration-300"
            >

              {/* EN-TÊTE INSTAGRAM */}

              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">

                <div className="flex items-center gap-2">

                  <InstagramIcon size={23} />

                  <span className="font-bold text-lg tracking-tight">

                    Instagram

                  </span>

                </div>

                <ArrowUpRight
                  size={22}
                  className="text-gray-400 group-hover:text-brand-red transition-colors"
                />

              </div>

              {/* PHOTO ET NOM DU PROFIL */}

              <div className="flex items-center gap-4">

                <div
                  className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-full p-[3px]"
                  style={{
                    background:
                      'linear-gradient(45deg, #FEDA75, #FA7E1E, #D62976, #962FBF)'
                  }}
                >

                  <div className="w-full h-full rounded-full bg-white p-[3px]">

                    <img
                      src="/instagram-profile.jpg"
                      alt="Photo de profil Devran Kebab"
                      loading="lazy"
                      onError={event => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = logoHeader;
                      }}
                      className="w-full h-full rounded-full object-cover bg-white"
                    />

                  </div>

                </div>

                <div className="min-w-0">

                  <span className="font-black text-lg md:text-xl break-words">

                    devran.kebab

                  </span>

                  <p className="text-sm font-bold mt-1">

                    Devran Kebab

                  </p>

                  <p className="text-xs text-gray-400 mt-1">

                    Restaurant

                  </p>

                </div>

              </div>

              {/* BIO DU PROFIL */}

              <div className="mt-6 space-y-2 text-sm leading-relaxed">

                <p className="font-bold">

                  🔥 Devran Kebab – Lons-le-Saunier

                </p>

                <p>

                  🥙 Broche maison 100 % veau

                </p>

                <p>

                  🇹🇷 Saveur authentique, qualité au rendez-vous

                </p>

                <p>

                  📍 Sur place & à emporter

                </p>

              </div>

              {/* LOCALISATION */}

              <div className="flex items-center gap-2 mt-5 text-gray-500 text-xs font-medium">

                <MapPin
                  size={15}
                  className="text-brand-red"
                />

                Lons-le-Saunier, France

              </div>

              {/* BOUTON INSTAGRAM */}

              <div className="mt-6 w-full bg-brand-red text-white rounded-xl py-4 px-3 flex items-center justify-center gap-3 font-black text-sm group-hover:bg-brand-black transition-colors duration-300">

                <InstagramIcon size={20} />

                Voir le profil Instagram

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
