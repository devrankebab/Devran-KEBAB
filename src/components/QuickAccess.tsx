import React from 'react';

import {
  UtensilsCrossed,
  Clock3,
  Star,
  MapPin,
  Store,
  MessageCircle,
  ArrowUpRight
} from 'lucide-react';

// ==========================================
// DEVRAN KEBAB - NAVIGATION RAPIDE
// ==========================================

export type QuickAccessSection =
  | 'menu'
  | 'hours'
  | 'reviews'
  | 'location'
  | 'history'
  | 'faq';

type QuickAccessProps = {
  onSelect: (section: QuickAccessSection) => void;
};

// ==========================================
// CONFIGURATION DES BOUTONS
// ==========================================

const items = [

  {
    id: 'menu',
    title: 'Notre carte',
    description: 'Découvrez nos spécialités',
    icon: UtensilsCrossed,
    featured: true
  },

  {
    id: 'hours',
    title: 'Nos horaires',
    description: 'Préparez votre visite',
    icon: Clock3,
    featured: false
  },

  {
    id: 'reviews',
    title: 'Avis clients',
    description: 'Votre confiance',
    icon: Star,
    featured: false
  },

  {
    id: 'location',
    title: 'Nous trouver',
    description: 'Accès et itinéraire',
    icon: MapPin,
    featured: false
  },

  {
    id: 'history',
    title: 'Notre histoire',
    description: 'Découvrez notre identité',
    icon: Store,
    featured: false
  },

  {
    id: 'faq',
    title: 'Vos questions',
    description: 'Toutes nos réponses',
    icon: MessageCircle,
    featured: false
  }

] as const;

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

export default function QuickAccess({
  onSelect
}: QuickAccessProps) {

  return (

    <section
      id="quick-access"
      aria-labelledby="quick-access-title"
      className="relative bg-brand-white px-4 py-8 sm:px-6 lg:py-12 scroll-mt-36"
    >

      <div className="mx-auto max-w-7xl">

        {/* TITRE */}

        <div className="mb-6 text-center">

          <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red">

            DEVRAN KEBAB

          </span>

          <h2
            id="quick-access-title"
            className="text-2xl font-bold text-brand-black sm:text-3xl"
          >

            Tout à portée de main

          </h2>

          <p className="mt-2 text-sm text-gray-600">

            Retrouvez facilement toutes nos informations.

          </p>

        </div>

        {/* GRILLE DE NAVIGATION */}

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">

          {items.map(item => {

            const Icon = item.icon;

            return (

              <button

                key={item.id}

                type="button"

                onClick={() => onSelect(item.id)}

                aria-haspopup={
                  item.id === 'menu'
                    ? undefined
                    : 'dialog'
                }

                className={`
                  group
                  relative
                  flex
                  min-w-0
                  min-h-[140px]
                  flex-col
                  items-start
                  justify-between
                  overflow-hidden
                  rounded-2xl
                  border
                  p-4
                  text-left
                  transition-all
                  duration-200
                  motion-safe:hover:-translate-y-1
                  motion-safe:active:scale-[0.98]
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-red-600
                  ${
                    item.featured
                      ? 'border-brand-red bg-brand-red text-white'
                      : 'border-gray-200 bg-white text-brand-black hover:border-brand-red/40 hover:shadow-md'
                  }
                `}

              >

                {/* ICÔNE PRINCIPALE */}

                <div
                  className={`
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    ${
                      item.featured
                        ? 'bg-white/15 text-white'
                        : 'bg-red-50 text-brand-red'
                    }
                  `}
                >

                  <Icon
                    size={22}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                </div>

                {/* FLÈCHE */}

                <ArrowUpRight

                  size={16}

                  aria-hidden="true"

                  className={`
                    absolute
                    right-3
                    top-3
                    transition-colors
                    ${
                      item.featured
                        ? 'text-white/80'
                        : 'text-gray-400 group-hover:text-brand-red'
                    }
                  `}

                />

                {/* TEXTE */}

                <div className="mt-4">

                  <h3 className="text-sm font-bold sm:text-base">

                    {item.title}

                  </h3>

                  <p
                    className={`
                      mt-1
                      text-xs
                      leading-relaxed
                      ${
                        item.featured
                          ? 'text-white'
                          : 'text-gray-600'
                      }
                    `}
                  >

                    {item.description}

                  </p>

                </div>

              </button>

            );

          })}

        </div>

      </div>

    </section>

  );

}
