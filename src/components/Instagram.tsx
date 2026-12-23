import React, { useState } from 'react';

import {
  Instagram as InstagramIcon,
  ArrowUpRight,
  MapPin
} from 'lucide-react';

import logoHeader from '../logo-header.webp';

// ==========================================
// DEVRAN KEBAB - INSTAGRAM
// ==========================================

const INSTAGRAM_URL =
  'https://www.instagram.com/devran.kebab/';

const INSTAGRAM_HANDLE = '@devran.kebab';

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const Instagram: React.FC = () => {

  const [profileImage, setProfileImage] =
    useState('/instagram-profile.jpg');

  return (

    <section
      id="instagram"
      aria-labelledby="instagram-title"
      className="bg-brand-gray py-5 sm:py-8 scroll-mt-36"
    >

      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-4">

        <div className="relative overflow-hidden rounded-2xl bg-brand-black p-4 text-white sm:rounded-3xl sm:p-6 lg:p-7">

          {/* DÉCORATION DISCRÈTE */}

          <InstagramIcon
            size={180}
            className="pointer-events-none absolute -bottom-12 -right-8 rotate-12 text-white/[0.04]"
            aria-hidden="true"
          />

          {/* CONTENU PRINCIPAL */}

          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">

            {/* PROFIL INSTAGRAM */}

            <div className="flex min-w-0 items-center gap-3 sm:gap-5">

              {/* PHOTO DE PROFIL */}

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Découvrir le profil Instagram de Devran Kebab"
                className="h-16 w-16 shrink-0 rounded-full p-[3px] sm:h-20 sm:w-20"
                style={{
                  background:
                    'linear-gradient(45deg, #FEDA75, #FA7E1E, #D62976, #962FBF)'
                }}
              >

                <div className="h-full w-full rounded-full bg-brand-black p-[3px]">

                  <img
                    src={profileImage}
                    alt="Photo de profil Devran Kebab"
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    onError={() => {

                      if (profileImage !== logoHeader) {

                        setProfileImage(logoHeader);

                      }

                    }}
                    className="h-full w-full rounded-full bg-white object-cover"
                  />

                </div>

              </a>

              {/* IDENTITÉ DU COMPTE */}

              <div className="min-w-0">

                <div className="mb-1 flex items-center gap-1.5">

                  <InstagramIcon
                    size={13}
                    className="shrink-0 text-red-400"
                    aria-hidden="true"
                  />

                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">

                    Notre communauté

                  </span>

                </div>

                <h2
                  id="instagram-title"
                  className="font-display text-2xl leading-tight text-white sm:text-3xl"
                >

                  Retrouvez-nous sur Instagram.

                </h2>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">

                  <span className="text-xs font-bold text-red-400 sm:text-sm">

                    {INSTAGRAM_HANDLE}

                  </span>

                  <span className="hidden items-center gap-1 text-xs text-gray-300 sm:flex">

                    <MapPin
                      size={13}
                      aria-hidden="true"
                    />

                    Lons-le-Saunier

                  </span>

                </div>

                <p className="mt-2 hidden text-sm leading-relaxed text-gray-300 lg:block">

                  Nos spécialités, nos nouveautés et les
                  coulisses du restaurant.

                </p>

              </div>

            </div>

            {/* BOUTON INSTAGRAM */}

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Suivre Devran Kebab sur Instagram"
              className="flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-brand-red px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-rose-700 active:scale-[0.98] lg:w-auto"
            >

              <InstagramIcon
                size={20}
                aria-hidden="true"
              />

              Suivre sur Instagram

              <ArrowUpRight
                size={17}
                aria-hidden="true"
              />

            </a>

          </div>

        </div>

      </div>

    </section>

  );

};

export default Instagram;
