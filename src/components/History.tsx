import React from 'react';
import { motion } from 'motion/react';
import {
  Heart,
  MapPin,
  ChefHat,
  Users,
  Quote
} from 'lucide-react';

const History: React.FC = () => {

  const values = [
    {
      icon: ChefHat,
      title: 'La passion du goût',
      description: 'Des recettes traditionnelles et un savoir-faire artisanal.'
    },
    {
      icon: Users,
      title: 'Le sens du partage',
      description: 'Un accueil chaleureux et des moments de convivialité.'
    },
    {
      icon: MapPin,
      title: 'Un ancrage local',
      description: 'Au cœur de Lons-le-Saunier, dans le Jura.'
    }
  ];

  return (

    <section
      id="histoire"
      className="relative py-16 md:py-28 bg-brand-white overflow-hidden scroll-mt-36"
    >

      {/* DÉCORATION DE FOND */}

      <div
        className="absolute -left-40 top-20 w-96 h-96 rounded-full bg-red-50 blur-3xl opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-4 relative">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* SIGNATURE DE MARQUE */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative bg-brand-red text-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 overflow-hidden min-h-[300px] md:min-h-[450px] flex flex-col justify-center"
          >

            <Quote
              size={230}
              className="absolute -top-10 -right-10 text-white/10 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10">

              <span className="text-xs font-black uppercase tracking-[0.3em] text-white/70">

                Notre philosophie

              </span>

              <div className="font-display text-[clamp(48px,7vw,100px)] leading-[0.9] tracking-tight mt-6">

                LA VIE
                <br />

                EST BELLE.

              </div>

              <Heart
                size={45}
                fill="currentColor"
                className="mt-6"
              />

              <div className="mt-10 pt-5 border-t border-white/30">

                <span className="font-display text-2xl">

                  DEVRAN KEBAB

                </span>

                <p className="text-xs font-bold tracking-widest uppercase text-white/70 mt-2">

                  Lons-le-Saunier • Jura

                </p>

              </div>

            </div>

          </motion.div>


          {/* NOTRE HISTOIRE */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-brand-red rounded-full text-[10px] font-black uppercase tracking-widest mb-6">

              <Heart size={14} />

              Notre identité

            </div>

            <h2 className="font-display text-[clamp(42px,6vw,80px)] leading-[0.95] tracking-tight">

              UNE PASSION.
              <br />

              <span className="text-brand-red">

                DES VALEURS.

              </span>

            </h2>

            <div className="space-y-5 mt-7 text-gray-500 text-base md:text-lg font-medium leading-relaxed">

              <p>

                Chez Devran Kebab, nous croyons que
                la restauration est avant tout une
                histoire de passion, de partage
                et de générosité.

              </p>

              <p>

                Installés au cœur de Lons-le-Saunier,
                nous vous faisons découvrir des
                spécialités inspirées de la tradition
                culinaire turque, à travers des recettes
                gourmandes et un accueil chaleureux.

              </p>

              <p>

                Que vous veniez pour votre pause déjeuner,
                un repas entre amis ou un moment en famille,
                notre ambition reste la même : vous faire
                passer un bon moment autour d'un bon repas.

              </p>

            </div>

            <div className="mt-8 border-l-4 border-brand-red pl-5">

              <p className="font-display text-2xl md:text-3xl">

                Une envie ? Une adresse.

              </p>

              <span className="text-brand-red text-sm font-bold mt-2 block">

                L'équipe Devran Kebab

              </span>

            </div>

          </motion.div>

        </div>


        {/* NOS VALEURS */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mt-12 md:mt-16">

          {values.map((value, index) => {

            const Icon = value.icon;

            return (

              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1
                }}
                className="bg-brand-gray rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 p-6 md:p-8 hover:border-brand-red transition-colors"
              >

                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-red mb-5 shadow-sm">

                  <Icon size={25} />

                </div>

                <h3 className="font-display text-2xl mb-3">

                  {value.title}

                </h3>

                <p className="text-gray-500 text-sm font-medium leading-relaxed">

                  {value.description}

                </p>

              </motion.article>

            );

          })}

        </div>

      </div>

    </section>

  );

};

export default History;
