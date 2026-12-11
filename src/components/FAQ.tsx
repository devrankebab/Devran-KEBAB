import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Phone, HelpCircle } from 'lucide-react';

import {
  getOpeningStatus,
  getActiveOpeningHours,
  getParisDate,
  formatTime
} from '../config/openingHours';

const DAY_NAMES = [
  'dimanche',
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi'
];

const FAQ: React.FC = () => {

  const [openIndex, setOpenIndex] =
    useState<number | null>(null);

  const [now, setNow] = useState(new Date());

  // ACTUALISATION AUTOMATIQUE DES HORAIRES

  useEffect(() => {

    const interval = setInterval(() => {
      setNow(new Date());
    }, 15000);

    return () => clearInterval(interval);

  }, []);

  // RÉCUPÉRATION DES HORAIRES ACTIFS

  const today = getParisDate(now);

  const status = getOpeningStatus(now);

  const activeHours = getActiveOpeningHours(today);

  const orderedDays = [1, 2, 3, 4, 5, 6, 0];

  const groups: {
    days: number[];
    hours: string;
  }[] = [];

  orderedDays.forEach(day => {

    const periods = activeHours[day] || [];

    if (periods.length === 0) return;

    const hours = periods.map(period =>
      `de ${formatTime(period.open)} à ${formatTime(period.close)}`
    ).join(' et ');

    const lastGroup = groups[groups.length - 1];

    const previousDay = orderedDays[
      orderedDays.indexOf(day) - 1
    ];

    if (
      lastGroup &&
      lastGroup.hours === hours &&
      lastGroup.days[lastGroup.days.length - 1] === previousDay
    ) {

      lastGroup.days.push(day);

    } else {

      groups.push({
        days: [day],
        hours
      });

    }

  });

  // GÉNÉRATION AUTOMATIQUE DE LA RÉPONSE

  const hoursText = groups.map(group => {

    const first = DAY_NAMES[group.days[0]];

    const last =
      DAY_NAMES[group.days[group.days.length - 1]];

    const dayLabel = group.days.length === 1
      ? `le ${first}`
      : `du ${first} au ${last}`;

    return `${dayLabel}, ${group.hours}`;

  }).join(' ; ');

  const closedDays = orderedDays
    .filter(day => (activeHours[day] || []).length === 0)
    .map(day => DAY_NAMES[day]);

  const closedDaysText =
    closedDays.length > 1
      ? `${closedDays.slice(0, -1).join(', ')} et ${closedDays[closedDays.length - 1]}`
      : closedDays[0] || '';

  const openingAnswer = [

    status.isSpecialSchedule
      ? `Nous appliquons actuellement nos horaires spécifiques : ${status.scheduleName}.`
      : '',

    hoursText
      ? `Nous sommes ouverts ${hoursText}.`
      : 'Nous ne prévoyons actuellement aucun créneau régulier d’ouverture.',

    closedDays.length > 0
      ? `Jours de fermeture : ${closedDaysText}.`
      : '',

    status.isExceptional
      ? `Nous sommes actuellement fermés exceptionnellement. ${status.detail}.`
      : '',

    'Retrouvez nos horaires actualisés et nos éventuelles fermetures exceptionnelles dans la rubrique « Nous trouver ».'

  ].filter(Boolean).join(' ');

  // QUESTIONS FRÉQUENTES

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
      answer: "Oui, vous pouvez déguster nos spécialités directement au restaurant ou commander à emporter. Notre carte interactive adapte automatiquement les tarifs concernés selon votre choix."
    },

    {
      question: "Quels sont vos horaires d'ouverture ?",
      answer: openingAnswer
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
                    id={`faq-question-${index}`}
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
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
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
