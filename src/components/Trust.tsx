import React from 'react';

import {
  Star,
  ArrowUpRight,
  MessageSquare,
  Heart,
  Quote
} from 'lucide-react';

// ==========================================
// DEVRAN KEBAB - AVIS CLIENTS
// ==========================================

const GOOGLE_URL =
  'https://www.google.com/maps/search/?api=1&query=Devran+Kebab+20+Rue+Georges+Trouillot+Lons-le-Saunier';

const GOOGLE_REVIEW_URL =
  'https://g.page/r/CQFysekwAdeKEAE/review';

// ==========================================
// CONFIGURATION DE LA NOTE GOOGLE
// ==========================================

const GOOGLE_RATING = 4.7;

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const Trust: React.FC = () => {

  const formattedRating =
    GOOGLE_RATING.toLocaleString('fr-FR');

  return (

    <section
      id="avis"
      aria-label="Avis Google de Devran Kebab"
      className="space-y-4"
    >

      {/* NOTE GOOGLE */}

      <div className="relative overflow-hidden rounded-2xl bg-brand-black p-5 text-white sm:p-7">

        <Quote
          size={150}
          className="pointer-events-none absolute -bottom-8 -right-6 text-white opacity-5"
          aria-hidden="true"
        />

        <div className="relative">

          {/* EN-TÊTE */}

          <div className="flex items-center justify-between gap-3">

            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-300">

              Notre note Google

            </span>

            <span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold text-white">

              Avis clients

            </span>

          </div>

          {/* NOTE ACCESSIBLE */}

          <p className="sr-only">

            Note de {formattedRating} étoiles sur 5.

          </p>

          {/* NOTE ET ÉTOILES */}

          <div
            className="mt-5 flex flex-wrap items-center justify-between gap-4"
            aria-hidden="true"
          >

            <div className="flex items-end gap-2">

              <span className="font-display text-7xl leading-none sm:text-8xl">

                {formattedRating}

              </span>

              <span className="mb-1 font-display text-3xl text-gray-400">

                /5

              </span>

            </div>

            {/* ÉTOILES PROPORTIONNELLES */}

            <div className="flex gap-1.5">

              {[0, 1, 2, 3, 4].map(index => {

                const fill = Math.max(
                  0,
                  Math.min(1, GOOGLE_RATING - index)
                ) * 100;

                return (

                  <div
                    key={index}
                    className="relative h-6 w-6 sm:h-8 sm:w-8"
                  >

                    <Star
                      className="h-full w-full text-gray-600"
                      fill="currentColor"
                      strokeWidth={0}
                    />

                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        width: `${fill}%`
                      }}
                    >

                      <Star
                        className="h-6 w-6 max-w-none text-yellow-400 sm:h-8 sm:w-8"
                        fill="currentColor"
                        strokeWidth={0}
                      />

                    </div>

                  </div>

                );

              })}

            </div>

          </div>

          <p className="mt-5 text-sm leading-relaxed text-gray-300">

            Retrouvez les expériences de nos clients
            directement sur notre fiche Google.

          </p>

          {/* CONSULTER LES AVIS */}

          <a
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-white px-4 py-4 text-sm font-bold text-brand-black transition-colors hover:bg-gray-100"
          >

            Consulter les avis Google

            <ArrowUpRight
              size={20}
              aria-hidden="true"
            />

          </a>

        </div>

      </div>

      {/* REMERCIEMENTS */}

      <div className="rounded-2xl border border-red-100 bg-red-50 p-4 sm:p-5">

        <div className="flex items-start gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-red">

            <Heart
              size={22}
              fill="currentColor"
              aria-hidden="true"
            />

          </div>

          <div>

            <h3 className="font-bold text-brand-black">

              Merci pour votre confiance.

            </h3>

            <p className="mt-1 text-sm leading-relaxed text-gray-600">

              Votre satisfaction est notre plus belle
              récompense. Merci de faire partie de
              l'aventure Devran Kebab.

            </p>

          </div>

        </div>

      </div>

      {/* INVITATION À LAISSER UN AVIS */}

      <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gray text-brand-red">

            <MessageSquare
              size={24}
              aria-hidden="true"
            />

          </div>

          <div>

            <span className="text-[10px] font-bold uppercase tracking-widest text-rose-700">

              Votre expérience compte

            </span>

            <h3 className="mt-1 font-display text-2xl text-brand-black sm:text-3xl">

              VOUS AVEZ MANGÉ CHEZ NOUS ?

            </h3>

          </div>

        </div>

        <p className="mt-4 text-sm leading-relaxed text-gray-600">

          Partagez votre expérience avec nous.
          Votre avis nous aide à nous améliorer
          et à faire découvrir notre restaurant.

        </p>

        {/* DÉPOSER UN AVIS */}

        <a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Déposer un avis Google sur Devran Kebab"
          className="mt-5 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-brand-red px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-rose-700 active:scale-[0.98]"
        >

          <Star
            size={20}
            aria-hidden="true"
          />

          Laisser un avis Google

          <ArrowUpRight
            size={18}
            aria-hidden="true"
          />

        </a>

        <p className="mt-3 text-center text-xs text-gray-500">

          Votre avis sera publié directement sur Google.

        </p>

      </div>

    </section>

  );

};

export default Trust;
