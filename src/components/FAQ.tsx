import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Phone, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const questions = [

    {
      question: "Comment passer commande ?",
      answer: "Vous pouvez passer commande directement par téléphone au 03 84 86 08 75 ou auprès de notre équipe au restaurant."
    },

    {
      question: "Puis-je calculer le prix de ma commande avant d'appeler ?",
      answer: "Oui ! Notre carte interactive vous permet de sélectionner vos produits, de modifier les quantités et de calculer le montant estimé de votre commande. Il vous suffit ensuite de nous appeler pour la confirmer."
    },

    {
      question: "Quelle viande utilisez-vous pour le kebab ?",
      answer: "Notre viande de kebab est composée à 100 % de veau d'origine bouchère."
    },

    {
      question: "Peut-on manger sur place ou à emporter ?",
      answer: "Oui, vous pouvez déguster nos spécialités directement au restaurant ou commander à emporter."
    },

    {
      question: "Quels sont vos horaires d'ouverture ?",
      answer: "Nous sommes ouverts du mardi au samedi, de 11h30 à 14h00 et de 18h00 à 22h00. Les éventuelles modifications sont annoncées directement sur notre site."
    },

    {
      question: "Puis-je personnaliser mon sandwich ?",
      answer: "Vous pouvez préciser vos préférences concernant les sauces et les crudités lors de votre commande."
    },

    {
      question: "Proposez-vous un menu pour les enfants ?",
      answer: "Oui, découvrez notre menu Le P'tit Devran, spécialement conçu pour les enfants, directement dans notre carte."
    },

    {
      question: "Comment connaître les allergènes de vos produits ?",
      answer: "Pour toute question concernant les allergènes ou les ingrédients, contactez directement notre équipe avant de passer commande."
    }

  ];

  return (

    <section
      id="faq"
      className="relative py-14 md:py-24 bg-white scroll-mt-36"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-4">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* PRÉSENTATION */}

          <div className="lg:col-span-4">

            <div className="inline-flex items-center gap-2 bg-red-100 text-brand-red px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">

              <HelpCircle size={15} />

              Informations pratiques

            </div>

            <h2 className="font-display text-[clamp(42px,5vw,75px)] leading-[0.95]">

              VOS
              <br />

              <span className="text-brand-red">

                QUESTIONS.

              </span>

            </h2>

            <p className="text-gray-500 text-base font-medium leading-relaxed mt-6">

              Retrouvez les réponses aux questions les plus
              fréquentes concernant notre restaurant et vos commandes.

            </p>

            <div className="mt-8 bg-brand-black text-white rounded-[1.5rem] p-6">

              <h3 className="font-display text-2xl mb-3">

                Une autre question ?

              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">

                Notre équipe est à votre disposition.

              </p>

              <a
                href="tel:0384860875"
                className="mt-5 bg-brand-red text-white rounded-xl py-4 px-4 font-black text-sm flex items-center justify-center gap-3 hover:opacity-90 transition-opacity"
              >

                <Phone size={19} />

                03 84 86 08 75

              </a>

            </div>

          </div>

          {/* QUESTIONS INTERACTIVES */}

          <div className="lg:col-span-8 space-y-3">

            {questions.map((item, index) => {

              const isOpen = openIndex === index;

              return (

                <article
                  key={index}
                  className={`rounded-2xl border overflow-hidden transition-colors ${
                    isOpen
                      ? 'border-brand-red bg-white'
                      : 'border-gray-100 bg-brand-gray'
                  }`}
                >

                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 md:px-7 py-5"
                  >

                    <span className={`font-bold text-sm md:text-base leading-relaxed ${
                      isOpen
                        ? 'text-brand-red'
                        : 'text-brand-black'
                    }`}>

                      {item.question}

                    </span>

                    <span className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'bg-brand-red text-white'
                        : 'bg-white text-brand-black'
                    }`}>

                      {isOpen
                        ? <Minus size={19} />
                        : <Plus size={19} />
                      }

                    </span>

                  </button>

                  <AnimatePresence initial={false}>

                    {isOpen && (

                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >

                        <p className="px-5 md:px-7 pb-6 text-gray-600 text-sm md:text-base leading-relaxed">

                          {item.answer}

                        </p>

                      </motion.div>

                    )}

                  </AnimatePresence>

                </article>

              );

            })}

          </div>

        </div>

      </div>

    </section>

  );

};

export default FAQ;
