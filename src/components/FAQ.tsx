import React, { useEffect, useState } from 'react';

import {
  Plus,
  Minus,
  Phone,
  HelpCircle,
  Clock3
} from 'lucide-react';

import {
  getOpeningStatus,
  getWeeklyHours,
  formatTime
} from '../config/openingHours';

// ==========================================
// DEVRAN KEBAB - QUESTIONS FRÉQUENTES
// ==========================================

const DAY_NAMES = [
  'dimanche',
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi'
];

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const FAQ: React.FC = () => {

  const [openIndex, setOpenIndex] =
    useState<number | null>(null);

  const [now, setNow] = useState(new Date());

  // ==========================================
  // ACTUALISATION AUTOMATIQUE DES HORAIRES
  // ==========================================

  useEffect(() => {

    const interval = window.setInterval(() => {

      setNow(new Date());

    }, 15000);

    return () => window.clearInterval(interval);

  }, []);

  // ==========================================
  // RÉCUPÉRATION DES HORAIRES DE LA SEMAINE
  // ==========================================

  const status = getOpeningStatus(now);

  const weeklyHours = getWeeklyHours(now);

  const groups: {
    days: number[];
    hours: string;
  }[] = [];

  weeklyHours.forEach((day, index) => {

    if (day.periods.length === 0) return;

    const dayNumber = new Date(
      `${day.date}T12:00:00Z`
    ).getUTCDay();

    const hours = day.periods.map(period =>

      `de ${formatTime(period.open)} à ${formatTime(period.close)}`

    ).join(' et ');

    const lastGroup = groups[groups.length - 1];

    const previousDay = index > 0
      ? weeklyHours[index - 1]
      : null;

    const previousDayNumber = previousDay
      ? new Date(
          `${previousDay.date}T12:00:00Z`
        ).getUTCDay()
      : null;

    if (
      lastGroup &&
      lastGroup.hours === hours &&
      lastGroup.days[lastGroup.days.length - 1] ===
        previousDayNumber
    ) {

      lastGroup.days.push(dayNumber);

    } else {

      groups.push({
        days: [dayNumber],
        hours
      });

    }

  });

  // ==========================================
  // GÉNÉRATION AUTOMATIQUE DES HORAIRES
  // ==========================================

  const hoursText = groups.map(group => {

    const first = DAY_NAMES[group.days[0]];

    const last =
      DAY_NAMES[group.days[group.days.length - 1]];

    const dayLabel = group.days.length === 1
      ? `le ${first}`
      : `du ${first} au ${last}`;

    return `${dayLabel}, ${group.hours}`;

  }).join(' ; ');

  const closedDays = weeklyHours
    .filter(day => day.periods.length === 0)
    .map(day =>

      DAY_NAMES[
        new Date(
          `${day.date}T12:00:00Z`
        ).getUTCDay()
      ]

    );

  const closedDaysText =
    closedDays.length > 1

      ? `${closedDays.slice(0, -1).join(', ')} et ${closedDays[closedDays.length - 1]}`

      : closedDays[0] || '';

  const openingAnswer = [

    status.isSpecialSchedule

      ? `Nous appliquons actuellement nos horaires spécifiques : ${status.scheduleName}.`

      : '',

    hoursText

      ? `Cette semaine, nous sommes ouverts ${hoursText}.`

      : 'Aucun créneau d’ouverture n’est actuellement prévu cette semaine.',

    closedDays.length > 0

      ? `Jours de fermeture : ${closedDaysText}.`

      : '',

    status.isExceptional

      ? `Nous sommes actuellement fermés exceptionnellement. ${status.detail}`

      : '',

    'Consultez la rubrique « Nos horaires » pour retrouver toutes les informations actualisées.'

  ].filter(Boolean).join(' ');

  // ==========================================
  // QUESTIONS FRÉQUENTES
  // ==========================================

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

      answer: openingAnswer,

      link: 'hours'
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

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <section
      id="faq"
      aria-label="Questions fréquentes de Devran Kebab"
      className="space-y-4"
    >

      {/* INTRODUCTION */}

      <div className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-red">

          <HelpCircle
            size={24}
            aria-hidden="true"
          />

        </div>

        <div>

          <h3 className="font-bold text-brand-black">

            Comment pouvons-nous vous aider ?

          </h3>

          <p className="mt-1 text-sm leading-relaxed text-gray-600">

            Retrouvez les réponses aux questions les plus
            fréquentes concernant notre restaurant et vos commandes.

          </p>

        </div>

      </div>

      {/* QUESTIONS INTERACTIVES */}

      <div className="space-y-2.5">

        {questions.map((item, index) => {

          const isOpen = openIndex === index;

          return (

            <article
              key={item.question}
              className={`overflow-hidden rounded-2xl border transition-colors ${
                isOpen

                  ? 'border-red-200 bg-white'

                  : 'border-gray-200 bg-brand-gray'
              }`}
            >

              {/* QUESTION */}

              <h3>

                <button
                  id={`faq-question-${index}`}
                  type="button"
                  onClick={() =>

                    setOpenIndex(
                      isOpen ? null : index
                    )

                  }
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex min-h-[64px] w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
                >

                  <span
                    className={`text-sm font-bold leading-relaxed sm:text-base ${
                      isOpen

                        ? 'text-brand-red'

                        : 'text-brand-black'
                    }`}
                  >

                    {item.question}

                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen

                        ? 'bg-brand-red text-white'

                        : 'bg-white text-brand-red'
                    }`}
                    aria-hidden="true"
                  >

                    {isOpen

                      ? <Minus size={19} />

                      : <Plus size={19} />

                    }

                  </span>

                </button>

              </h3>

              {/* RÉPONSE */}

              <div
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                hidden={!isOpen}
              >

                <div className="border-t border-gray-100 px-4 pb-5 pt-4 sm:px-5">

                  <p className="text-sm leading-relaxed text-gray-600">

                    {item.answer}

                  </p>

                  {/* LIEN VERS LES HORAIRES */}

                  {item.link === 'hours' && (

                    <a
                      href="#horaires"
                      className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-xs font-bold text-brand-red transition-colors hover:bg-red-100"
                    >

                      <Clock3
                        size={17}
                        aria-hidden="true"
                      />

                      Consulter nos horaires

                    </a>

                  )}

                </div>

              </div>

            </article>

          );

        })}

      </div>

      {/* CONTACT TÉLÉPHONIQUE */}

      <div className="rounded-2xl bg-brand-black p-5 text-white sm:p-6">

        <div className="flex items-start gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">

            <Phone
              size={23}
              aria-hidden="true"
            />

          </div>

          <div>

            <h3 className="font-display text-2xl">

              Une autre question ?

            </h3>

            <p className="mt-1 text-sm leading-relaxed text-gray-300">

              Notre équipe est à votre disposition.

            </p>

          </div>

        </div>

        <a
          href="tel:0384860875"
          className="mt-5 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-brand-red px-4 py-4 text-sm font-bold text-white transition-colors hover:bg-rose-700"
        >

          <Phone
            size={19}
            aria-hidden="true"
          />

          03 84 86 08 75

        </a>

      </div>

    </section>

  );

};

export default FAQ;
