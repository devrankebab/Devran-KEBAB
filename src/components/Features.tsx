import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Zap,
  Heart,
  ChefHat,
  Coffee,
  Leaf
} from 'lucide-react';

const Features: React.FC = () => {

  const points = [

    {
      icon: ShieldCheck,
      title: '100% Veau',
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

  return (

    <section
      id="features"
      className="relative py-14 md:py-24 lg:py-28 bg-brand-black text-white rounded-[2rem] md:rounded-[3rem] lg:rounded-[4rem] mx-3 md:mx-4 my-8 md:my-12 overflow-hidden scroll-mt-36"
    >

      {/* DÉCORATION DE FOND */}

      <div
        className="absolute top-0 right-0 w-96 h-96 bg-brand-red opacity-20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="absolute bottom-0 left-0 w-72 h-72 bg-brand-red opacity-10 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* EN-TÊTE */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-20"
        >

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">

            <span className="w-2 h-2 rounded-full bg-brand-red" />

            L'exigence au quotidien

          </div>

          <h2 className="font-display text-[clamp(42px,7vw,90px)] leading-[0.95] tracking-tight">

            PLUS QU'UN KEBAB.
            <br />

            <span className="text-brand-red">

              UN SAVOIR-FAIRE.

            </span>

          </h2>

          <p className="text-gray-300 text-base md:text-lg font-medium leading-relaxed mt-6 max-w-2xl">

            Chez Devran Kebab, chaque détail compte.
            De la sélection de nos ingrédients à votre accueil,
            nous cultivons le goût, la qualité et la générosité.

          </p>

        </motion.div>


        {/* LES SIX ENGAGEMENTS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

          {points.map((point, index) => {

            const Icon = point.icon;

            return (

              <motion.article
                key={point.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1
                }}
                className="relative group bg-white/[0.04] border border-white/10 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 hover:bg-white/[0.07] hover:border-brand-red/60 transition-colors duration-500 overflow-hidden"
              >

                {/* NUMÉROTATION DÉCORATIVE */}

                <span
                  className="absolute top-3 right-5 font-display text-6xl md:text-7xl text-white/[0.06] select-none"
                  aria-hidden="true"
                >

                  {String(index + 1).padStart(2, '0')}

                </span>


                {/* ICÔNE */}

                <div className="relative w-14 h-14 md:w-16 md:h-16 bg-brand-red text-white rounded-2xl flex items-center justify-center shadow-lg shadow-brand-red/20 rotate-3 group-hover:rotate-0 transition-transform duration-300 mb-6">

                  <Icon
                    size={30}
                    strokeWidth={1.8}
                  />

                </div>


                {/* TITRE */}

                <h3 className="font-display text-2xl md:text-3xl tracking-tight mb-3 relative">

                  {point.title}

                </h3>


                {/* DESCRIPTION */}

                <p className="text-gray-300 text-sm font-medium leading-relaxed relative">

                  {point.desc}

                </p>


                {/* LIGNE DÉCORATIVE */}

                <div className="mt-6 h-[3px] w-10 bg-brand-red rounded-full group-hover:w-20 transition-all duration-500" />

              </motion.article>

            );

          })}

        </div>


        {/* SIGNATURE DE MARQUE */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 md:mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left"
        >

          <div>

            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">

              Notre philosophie

            </p>

            <p className="font-display text-2xl md:text-4xl">

              LA VIE EST BELLE.

            </p>

          </div>

          <div className="flex items-center gap-3">

            <Heart
              size={24}
              className="text-brand-red"
              fill="currentColor"
            />

            <span className="text-gray-300 text-sm font-bold">

              DEVRAN KEBAB — Lons-le-Saunier

            </span>

          </div>

        </motion.div>

      </div>

    </section>

  );

};

export default Features;
