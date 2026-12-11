import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

import {
  Star,
  ArrowUpRight,
  MessageSquare,
  Heart,
  Quote
} from 'lucide-react';

const GOOGLE_URL =
  'https://www.google.com/maps/search/?api=1&query=Devran+Kebab+20+Rue+Georges+Trouillot+Lons-le-Saunier';

const GOOGLE_REVIEW_URL =
  'https://g.page/r/CQFysekwAdeKEAE/review';

const Trust: React.FC = () => {

  const rating = 4.7;

  const formattedRating =
    rating.toLocaleString('fr-FR');

  const reduceMotion = useReducedMotion();

  return (

    <section
      id="avis"
      aria-labelledby="trust-title"
      className="relative py-16 md:py-32 bg-white overflow-hidden scroll-mt-36"
    >

      {/* DÉCORATION DE FOND */}

      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-red-50 blur-3xl opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-4 relative">

        {/* EN-TÊTE */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6
          }}
          className="max-w-3xl mb-10 md:mb-16"
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-brand-red rounded-full text-[10px] font-black uppercase tracking-widest mb-6">

            <Heart
              size={13}
              aria-hidden="true"
            />

            Votre confiance, notre fierté

          </div>

          <h2
            id="trust-title"
            className="font-display text-[clamp(42px,6vw,80px)] leading-[0.95] text-brand-black"
          >

            MERCI POUR

            <br />

            <span className="text-brand-red">

              VOTRE CONFIANCE.

            </span>

          </h2>

          <p className="text-gray-600 text-base md:text-lg font-medium leading-relaxed mt-6 max-w-xl">

            Votre satisfaction est notre plus belle récompense.
            Merci à tous ceux qui partagent leur expérience
            chez Devran Kebab.

          </p>

        </motion.div>


        {/* NOTE GOOGLE */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.6
            }}
            className="lg:col-span-5 bg-brand-black text-white rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden"
          >

            <Quote
              size={160}
              className="absolute -right-8 -bottom-8 text-white opacity-5 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative">

              <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-300">

                Notre note Google

              </span>

              {/* NOTE ACCESSIBLE */}

              <p className="sr-only">

                Note de {formattedRating} étoiles sur 5.

              </p>

              <div
                className="flex items-end gap-3 mt-4"
                aria-hidden="true"
              >

                <span className="font-display text-[90px] md:text-[120px] leading-none">

                  {formattedRating}

                </span>

                <span className="text-gray-300 font-display text-4xl mb-2">

                  /5

                </span>

              </div>

              {/* ÉTOILES PROPORTIONNELLES */}

              <div
                className="flex gap-2 mt-5 mb-6"
                aria-hidden="true"
              >

                {[0, 1, 2, 3, 4].map(index => {

                  const fill = Math.max(
                    0,
                    Math.min(1, rating - index)
                  ) * 100;

                  return (

                    <div
                      key={index}
                      className="relative w-7 h-7 md:w-8 md:h-8"
                    >

                      <Star
                        className="w-full h-full text-gray-600"
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />

                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ width: `${fill}%` }}
                      >

                        <Star
                          className="w-7 h-7 md:w-8 md:h-8 max-w-none text-yellow-400"
                          fill="currentColor"
                          strokeWidth={0}
                          aria-hidden="true"
                        />

                      </div>

                    </div>

                  );

                })}

              </div>

              <p className="text-sm text-gray-300 leading-relaxed">

                Retrouvez les expériences de nos clients
                directement sur notre fiche Google.

              </p>

              <a
                href={GOOGLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full flex items-center justify-between gap-3 bg-white text-brand-black px-5 py-4 rounded-xl font-black text-sm hover:bg-gray-100 transition-colors"
              >

                Consulter tous les avis

                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                />

              </a>

            </div>

          </motion.div>


          {/* INVITATION À LAISSER UN AVIS */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.15
            }}
            className="lg:col-span-7 bg-brand-gray border border-gray-100 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-center"
          >

            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-brand-red mb-6">

              <MessageSquare
                size={30}
                aria-hidden="true"
              />

            </div>

            <span className="text-rose-700 text-xs font-black uppercase tracking-widest mb-3">

              Votre expérience compte

            </span>

            <h3 className="font-display text-4xl md:text-5xl leading-tight">

              VOUS AVEZ MANGÉ

              <br />

              CHEZ NOUS ?

            </h3>

            <p className="text-gray-600 font-medium leading-relaxed mt-5 max-w-lg">

              Que vous soyez un habitué ou que ce soit votre
              première visite, votre avis nous aide à continuer
              de nous améliorer et à faire découvrir notre
              restaurant.

            </p>

            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Déposer un avis Google sur Devran Kebab"
              className="mt-8 bg-brand-red text-white px-6 py-5 rounded-xl font-black flex items-center justify-center gap-3 w-full sm:w-fit hover:bg-rose-700 active:scale-95 transition-all"
            >

              <Star
                size={21}
                aria-hidden="true"
              />

              Donner votre avis

              <ArrowUpRight
                size={18}
                aria-hidden="true"
              />

            </a>

            <p className="text-xs text-gray-600 font-medium mt-4">

              Partagez votre expérience sur notre fiche Google.

            </p>

          </motion.div>

        </div>


        {/* SIGNATURE DE MARQUE */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0 }
          }
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8
          }}
          className="mt-12 md:mt-16 flex flex-wrap items-center justify-center gap-3 text-center"
        >

          <div
            className="hidden sm:block h-px w-16 bg-gray-200"
            aria-hidden="true"
          />

          <span className="font-display text-xl md:text-3xl tracking-tight">

            LA VIE EST BELLE CHEZ DEVRAN KEBAB

          </span>

          <Heart
            size={24}
            className="text-brand-red"
            fill="currentColor"
            aria-hidden="true"
          />

          <div
            className="hidden sm:block h-px w-16 bg-gray-200"
            aria-hidden="true"
          />

        </motion.div>

      </div>

    </section>

  );

};

export default Trust;
