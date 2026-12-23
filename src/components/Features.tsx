import React from 'react';

import {
  ShieldCheck,
  Zap,
  Heart,
  ChefHat,
  Coffee,
  Leaf
} from 'lucide-react';

// ==========================================
// DEVRAN KEBAB - NOS ENGAGEMENTS
// ==========================================

const points = [

  {
    icon: ShieldCheck,
    title: '100 % Veau',
    desc: "Une viande de veau d'origine bouchère, sélectionnée pour sa tendreté et sa qualité."
  },

  {
    icon: ChefHat,
    title: 'Fait Maison',
    desc: "Des recettes traditionnelles préparées avec soin et passion."
  },

  {
    icon: Leaf,
    title: 'Ingrédients Frais',
    desc: "Des ingrédients frais pour des saveurs authentiques à chaque bouchée."
  },

  {
    icon: Zap,
    title: 'Service Rapide',
    desc: "Une équipe organisée pour vous servir rapidement, sans négliger la qualité."
  },

  {
    icon: Heart,
    title: 'Générosité',
    desc: "Des portions généreuses et gourmandes pour satisfaire toutes les faims."
  },

  {
    icon: Coffee,
    title: 'Thé Turc Offert',
    desc: "Un moment de convivialité et de partage, dans la tradition de l'accueil turc."
  }

];

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const Features: React.FC = () => {

  return (

    <section
      id="features"
      aria-labelledby="features-title"
      className="mt-6 border-t border-gray-200 pt-6"
    >

      {/* EN-TÊTE */}

      <div className="mb-4">

        <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-red">

          <ShieldCheck
            size={14}
            aria-hidden="true"
          />

          L'exigence au quotidien

        </span>

        <h3
          id="features-title"
          className="mt-3 font-display text-2xl text-brand-black sm:text-3xl"
        >

          Nos <span className="text-brand-red">engagements.</span>

        </h3>

        <p className="mt-2 text-sm leading-relaxed text-gray-600">

          De la sélection de nos ingrédients à votre accueil,
          chaque détail compte.

        </p>

      </div>

      {/* LES SIX ENGAGEMENTS */}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

        {points.map((point, index) => {

          const Icon = point.icon;

          return (

            <article
              key={point.title}
              className="group relative flex min-w-0 items-start gap-3 overflow-hidden rounded-2xl border border-white/10 bg-brand-black p-4 text-white transition-colors hover:border-brand-red sm:flex-col sm:p-5"
            >

              {/* NUMÉROTATION DÉCORATIVE */}

              <span
                className="pointer-events-none absolute -bottom-3 right-2 select-none font-display text-7xl text-white/[0.04]"
                aria-hidden="true"
              >

                {String(index + 1).padStart(2, '0')}

              </span>

              {/* ICÔNE */}

              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white sm:h-12 sm:w-12">

                <Icon
                  size={23}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

              </div>

              {/* CONTENU */}

              <div className="relative min-w-0">

                <h4 className="font-display text-xl leading-tight text-white sm:text-2xl">

                  {point.title}

                </h4>

                <p className="mt-2 text-xs leading-relaxed text-gray-300 sm:text-sm">

                  {point.desc}

                </p>

              </div>

            </article>

          );

        })}

      </div>

    </section>

  );

};

export default Features;
