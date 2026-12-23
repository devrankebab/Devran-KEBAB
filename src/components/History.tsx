import React from 'react';

import {
  Heart,
  MapPin,
  ChefHat,
  Users
} from 'lucide-react';

// ==========================================
// DEVRAN KEBAB - NOTRE HISTOIRE
// ==========================================

const values = [
  {
    icon: ChefHat,
    title: 'La passion du goût',
    description:
      'Des recettes traditionnelles et un savoir-faire artisanal.'
  },
  {
    icon: Users,
    title: 'Le sens du partage',
    description:
      'Un accueil chaleureux et des moments de convivialité.'
  },
  {
    icon: MapPin,
    title: 'Un ancrage local',
    description:
      'Au cœur de Lons-le-Saunier, dans le Jura.'
  }
];

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const History: React.FC = () => {

  return (

    <section
      id="histoire"
      aria-labelledby="history-title"
      className="space-y-4"
    >

      {/* NOTRE IDENTITÉ */}

      <div className="relative overflow-hidden rounded-2xl bg-brand-black p-5 text-white sm:p-7">

        <Heart
          size={180}
          className="pointer-events-none absolute -bottom-12 -right-10 text-white opacity-5"
          aria-hidden="true"
        />

        <div className="relative">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">

            <Heart
              size={13}
              className="text-red-400"
              aria-hidden="true"
            />

            Notre identité

          </div>

          <h3
            id="history-title"
            className="font-display text-4xl leading-none sm:text-5xl"
          >

            UNE PASSION.

            <br />

            <span className="text-red-400">

              DES VALEURS.

            </span>

          </h3>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">

            Chez Devran Kebab, la restauration est
            avant tout une histoire de passion,
            de partage et de générosité.

          </p>

          <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-medium text-gray-300">

            <MapPin
              size={17}
              className="text-red-400"
              aria-hidden="true"
            />

            Lons-le-Saunier · Jura

          </div>

        </div>

      </div>

      {/* NOTRE SAVOIR-FAIRE */}

      <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">

        <div className="mb-4 flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-brand-red">

            <ChefHat
              size={24}
              aria-hidden="true"
            />

          </div>

          <div>

            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-red">

              Tradition et authenticité

            </span>

            <h3 className="mt-1 font-display text-2xl text-brand-black">

              Notre savoir-faire

            </h3>

          </div>

        </div>

        <div className="space-y-3 text-sm leading-relaxed text-gray-600 sm:text-base">

          <p>

            Installés au cœur de Lons-le-Saunier,
            nous vous faisons découvrir des
            spécialités inspirées de la tradition
            culinaire turque, à travers des recettes
            gourmandes et un accueil chaleureux.

          </p>

          <p>

            Pour une pause déjeuner, un repas entre
            amis ou un moment en famille, notre
            ambition reste la même : vous faire
            passer un bon moment autour d'un bon repas.

          </p>

        </div>

        <div className="mt-5 border-l-[3px] border-brand-red pl-4">

          <p className="font-display text-xl text-brand-black sm:text-2xl">

            Une envie ? Une adresse.

          </p>

          <span className="mt-1 block text-xs font-bold text-brand-red">

            L'équipe Devran Kebab

          </span>

        </div>

      </div>

      {/* NOS VALEURS */}

      <div>

        <h3 className="mb-3 font-display text-2xl text-brand-black">

          Nos valeurs

        </h3>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">

          {values.map(value => {

            const Icon = value.icon;

            return (

              <article
                key={value.title}
                className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-brand-gray p-4 md:flex-col md:p-5"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-red shadow-sm">

                  <Icon
                    size={22}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <h4 className="font-display text-xl text-brand-black">

                    {value.title}

                  </h4>

                  <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm">

                    {value.description}

                  </p>

                </div>

              </article>

            );

          })}

        </div>

      </div>

    </section>

  );

};

export default History;
