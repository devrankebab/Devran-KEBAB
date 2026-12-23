import React from 'react';

import {
  Phone,
  ArrowRight,
  MapPin,
  Star
} from 'lucide-react';

import kebabHeroImg from '../kebab-hero.webp';

// ==========================================
// DEVRAN KEBAB - PAGE D'ACCUEIL
// ==========================================

const GOOGLE_URL =
  'https://www.google.com/maps/search/?api=1&query=Devran+Kebab+20+Rue+Georges+Trouillot+Lons-le-Saunier';

const Hero: React.FC = () => {

  return (

    <section
      id="accueil"
      className="relative overflow-hidden bg-brand-white text-brand-black pt-24 pb-6 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12 scroll-mt-36"
    >

      {/* DÉCORATION DE FOND */}

      <div
        className="absolute -top-40 -right-40 h-[450px] w-[450px] rounded-full bg-red-50 opacity-60 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

        <div className="grid grid-cols-1 items-center gap-x-12 gap-y-5 lg:grid-cols-12 lg:grid-rows-[auto_auto]">

          {/* TITRE PRINCIPAL */}

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">

            {/* BADGE QUALITÉ */}

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-brand-red sm:text-xs lg:mb-5">

              <span
                className="h-1.5 w-1.5 rounded-full bg-brand-red"
                aria-hidden="true"
              />

              Premium & Fait Maison

            </div>

            {/* SLOGAN */}

            <h1 className="font-display text-[clamp(34px,8.5vw,88px)] leading-[0.95] tracking-tight">

              LA VIE EST BELLE

              <br />

              CHEZ{' '}

              <span className="block text-brand-red">

                DEVRAN KEBAB.

              </span>

            </h1>

          </div>

          {/* PHOTOGRAPHIE DU KEBAB */}

          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:max-w-[440px]">

            {/* IMAGE WEBP OPTIMISÉE */}

            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] border-[5px] border-white bg-brand-gray shadow-xl sm:aspect-[4/3] lg:aspect-[4/5] lg:rounded-[2.5rem] lg:border-[8px]">

              <img

                src={kebabHeroImg}

                alt="Sandwich kebab Devran Kebab à Lons-le-Saunier"

                width={1080}

                height={1440}

                loading="eager"

                fetchPriority="high"

                decoding="async"

                className="h-full w-full object-cover"

              />

            </div>

            {/* BADGE GOOGLE */}

            <a

              href={GOOGLE_URL}

              target="_blank"

              rel="noopener noreferrer"

              aria-label="Consulter les avis Google de Devran Kebab, note de 4,7 sur 5"

              className="absolute right-3 top-3 z-20 flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-3 py-2 shadow-lg transition-transform hover:scale-105 lg:right-4 lg:top-4 lg:px-4 lg:py-3"

            >

              <Star

                size={23}

                className="shrink-0 fill-amber-400 text-amber-400"

                aria-hidden="true"

              />

              <div>

                <div className="text-lg font-black leading-none text-brand-black lg:text-2xl">

                  4,7/5

                </div>

                <div className="mt-1 text-[10px] font-semibold text-gray-600">

                  Avis Google

                </div>

              </div>

            </a>

          </div>

          {/* DESCRIPTION ET ACTIONS */}

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start">

            {/* DESCRIPTION */}

            <p className="mb-5 max-w-xl text-sm font-medium leading-relaxed text-gray-600 sm:text-base lg:mb-6 lg:text-lg">

              Le vrai kebab 100 % veau à Lons-le-Saunier.
              Des ingrédients frais et un savoir-faire artisanal.

            </p>

            {/* BOUTONS PRINCIPAUX */}

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">

              <a

                href="#menu"

                className="btn-primary flex min-h-[50px] items-center justify-center gap-2 px-3 py-3.5 text-sm font-bold transition-transform active:scale-95 sm:px-6 sm:text-base lg:py-4"

              >

                Voir la carte

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </a>

              <a

                href="tel:0384860875"

                className="flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border-2 border-brand-black px-3 py-3.5 text-sm font-bold transition-colors hover:bg-brand-black hover:text-white active:scale-95 sm:px-6 sm:text-base lg:py-4"

              >

                <Phone
                  size={18}
                  aria-hidden="true"
                />

                Commander

              </a>

            </div>

            {/* LOCALISATION COMPACTE */}

            <a

              href={GOOGLE_URL}

              target="_blank"

              rel="noopener noreferrer"

              className="mt-4 flex min-h-11 items-center gap-2 text-xs font-medium text-gray-600 transition-colors hover:text-brand-red sm:text-sm lg:mt-6"

            >

              <MapPin

                size={18}

                className="shrink-0 text-brand-red"

                aria-hidden="true"

              />

              <span>

                20 Rue Georges Trouillot, Lons-le-Saunier

              </span>

            </a>

            {/* ENGAGEMENTS QUALITÉ */}

            <div className="mt-4 grid grid-cols-3 divide-x divide-gray-200 rounded-xl border border-gray-100 bg-gray-50/80 py-3 lg:mt-6 lg:py-4">

              <div className="px-2 text-center">

                <p className="font-display text-base text-brand-black sm:text-lg lg:text-xl">

                  100 % Veau

                </p>

                <p className="mt-1 text-[9px] font-semibold text-gray-600 sm:text-xs">

                  Origine bouchère

                </p>

              </div>

              <div className="px-2 text-center">

                <p className="font-display text-base text-brand-black sm:text-lg lg:text-xl">

                  Fait Maison

                </p>

                <p className="mt-1 text-[9px] font-semibold text-gray-600 sm:text-xs">

                  Recette traditionnelle

                </p>

              </div>

              <div className="px-2 text-center">

                <p className="font-display text-base text-brand-black sm:text-lg lg:text-xl">

                  Thé Offert

                </p>

                <p className="mt-1 text-[9px] font-semibold text-gray-600 sm:text-xs">

                  Accueil turc

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

};

export default Hero;
