import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

import {
  MapPin,
  Navigation,
  Phone,
  Clock,
  Smartphone,
  CalendarDays,
  Sun
} from 'lucide-react';

import {
  getOpeningStatus,
  getWeeklyHours,
  getParisDate,
  getActiveSpecialSchedule,
  exceptionalClosures,
  formatTime
} from '../config/openingHours';

const MAP_URL =
  'https://www.google.com/maps/dir/?api=1&destination=20+Rue+Georges+Trouillot+39000+Lons-le-Saunier';

const MAP_EMBED =
  'https://maps.google.com/maps?q=Devran%20Kebab%2020%20Rue%20Georges%20Trouillot%20Lons-le-Saunier&t=&z=16&ie=UTF8&iwloc=&output=embed';

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${date}T12:00:00Z`));

const Location: React.FC = () => {

  const [now, setNow] = useState(new Date());
  const [mapLoaded, setMapLoaded] = useState(false);

  const reduceMotion = useReducedMotion();

  // ACTUALISATION AUTOMATIQUE

  useEffect(() => {

    const interval = setInterval(() => {
      setNow(new Date());
    }, 15000);

    return () => clearInterval(interval);

  }, []);

  // INFORMATIONS SYNCHRONISÉES

  const status = getOpeningStatus(now);

  const today = getParisDate(now);

  const weeklyHours = getWeeklyHours(now);

  const specialSchedule =
    getActiveSpecialSchedule(today);

  const upcomingClosures = exceptionalClosures
    .filter(closure => closure.endDate >= today)
    .sort((a, b) =>
      a.startDate.localeCompare(b.startDate)
    );

  return (

    <section
      id="location"
      aria-labelledby="location-title"
      className="relative py-14 md:py-24 bg-white scroll-mt-36"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-4">

        {/* EN-TÊTE */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6
          }}
          className="mb-10 md:mb-14"
        >

          <div className="inline-flex items-center gap-2 bg-red-100 text-rose-700 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-5">

            <MapPin
              size={14}
              aria-hidden="true"
            />

            Au cœur de Lons-le-Saunier

          </div>

          <h2
            id="location-title"
            className="font-display text-[clamp(48px,7vw,85px)] leading-[0.95]"
          >

            NOUS <span className="text-brand-red">TROUVER.</span>

          </h2>

          <p className="text-gray-600 text-base md:text-lg font-medium mt-5">

            Retrouvez-nous au 20 rue Georges Trouillot,
            à Lons-le-Saunier.

          </p>

        </motion.div>


        {/* CARTE ET INFORMATIONS */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">

          {/* CARTE GOOGLE MAPS */}

          <div className="lg:col-span-7 min-w-0">

            <div className="relative bg-brand-gray border border-gray-100 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-sm">

              <div className="relative h-[300px] sm:h-[380px] lg:h-[460px]">

                {mapLoaded ? (

                  <iframe
                    src={MAP_EMBED}
                    title="Localisation de Devran Kebab"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />

                ) : (

                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-gray px-6 text-center">

                    <div className="w-20 h-20 rounded-full bg-brand-red text-white flex items-center justify-center mb-5 shadow-lg">

                      <MapPin
                        size={38}
                        aria-hidden="true"
                      />

                    </div>

                    <h3 className="font-display text-3xl mb-3">

                      DEVRAN KEBAB

                    </h3>

                    <p className="text-gray-600 text-sm font-medium">

                      20 rue Georges Trouillot
                      <br />
                      39000 Lons-le-Saunier

                    </p>

                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="mt-6 bg-brand-black text-white rounded-xl px-6 py-4 font-bold text-sm hover:bg-brand-red transition-colors"
                    >

                      Afficher la carte Google Maps

                    </button>

                    <p className="text-gray-600 text-[11px] mt-3 max-w-xs">

                      L'affichage de la carte entraîne une
                      connexion au service externe Google Maps.

                    </p>

                  </div>

                )}

              </div>


              {/* ADRESSE ET ITINÉRAIRE */}

              <div className="bg-white p-5 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                <div className="flex items-start gap-3">

                  <MapPin
                    size={24}
                    className="text-brand-red shrink-0"
                    aria-hidden="true"
                  />

                  <div>

                    <h3 className="font-bold text-base">

                      Devran Kebab

                    </h3>

                    <p className="text-gray-600 text-sm mt-1">

                      20 rue Georges Trouillot
                      <br />
                      39000 Lons-le-Saunier

                    </p>

                  </div>

                </div>

                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-red text-white rounded-xl px-6 py-4 font-black text-sm flex items-center justify-center gap-3 shrink-0 hover:bg-rose-700 transition-colors"
                >

                  <Navigation
                    size={19}
                    aria-hidden="true"
                  />

                  Itinéraire

                </a>

              </div>

            </div>


            {/* CONTACT TÉLÉPHONIQUE */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">

              <a
                href="tel:0384860875"
                className="bg-brand-black text-white rounded-2xl p-5 flex items-center gap-4 hover:bg-rose-700 transition-colors"
              >

                <div className="w-12 h-12 shrink-0 bg-white/10 rounded-xl flex items-center justify-center">

                  <Phone
                    size={23}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <span className="text-xs text-white font-bold">

                    Téléphone fixe

                  </span>

                  <div className="font-black text-lg mt-1">

                    03 84 86 08 75

                  </div>

                </div>

              </a>

              <a
                href="tel:0610915963"
                className="bg-brand-gray border border-gray-100 rounded-2xl p-5 flex items-center gap-4 hover:border-brand-red transition-colors"
              >

                <div className="w-12 h-12 shrink-0 bg-white text-brand-red rounded-xl flex items-center justify-center">

                  <Smartphone
                    size={23}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <span className="text-xs text-gray-600 font-bold">

                    Téléphone mobile

                  </span>

                  <div className="font-black text-lg mt-1">

                    06 10 91 59 63

                  </div>

                </div>

              </a>

            </div>

          </div>


          {/* HORAIRES D'OUVERTURE */}

          <div className="lg:col-span-5 min-w-0">

            <div className="bg-brand-gray border border-gray-100 rounded-[2rem] md:rounded-[2.5rem] p-5 md:p-8">

              <div className="flex items-center gap-4 mb-6">

                <div className="w-14 h-14 bg-brand-red text-white rounded-2xl flex items-center justify-center shrink-0">

                  <Clock
                    size={28}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <h3 className="font-display text-3xl">

                    Nos horaires

                  </h3>

                  <p className="text-gray-600 text-xs mt-1">

                    Horaires de cette semaine

                  </p>

                </div>

              </div>


              {/* HORAIRES SPÉCIAUX */}

              {specialSchedule && (

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5">

                  <div className="flex items-center gap-2 text-amber-800">

                    <Sun
                      size={20}
                      aria-hidden="true"
                    />

                    <span className="font-black text-sm">

                      {specialSchedule.name}

                    </span>

                  </div>

                  <p className="text-xs text-amber-800 mt-2 leading-relaxed">

                    Du {formatDate(specialSchedule.startDate)}
                    {' '}au {formatDate(specialSchedule.endDate)}
                    {' '}inclus.

                  </p>

                </div>

              )}


              {/* STATUT ACTUEL */}

              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={`rounded-xl p-4 mb-6 border ${
                  status.isOpen
                    ? 'bg-green-50 border-green-100'
                    : 'bg-red-50 border-red-100'
                }`}
              >

                <div className="flex items-center gap-2">

                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      status.isOpen
                        ? 'bg-green-500 motion-safe:animate-pulse'
                        : 'bg-red-500'
                    }`}
                  />

                  <span className={`font-black text-sm ${
                    status.isOpen
                      ? 'text-green-800'
                      : 'text-rose-700'
                  }`}>

                    {status.label}

                  </span>

                </div>

                {status.reason && (

                  <p className="text-rose-700 text-xs font-bold mt-2 pl-4">

                    {status.reason}

                  </p>

                )}

                <p className="text-gray-600 text-xs font-medium mt-2 pl-4">

                  {status.detail}

                </p>

              </div>


              {/* LISTE DES HORAIRES SYNCHRONISÉS */}

              <div className="space-y-2">

                {weeklyHours.map(day => (

                  <div
                    key={day.date}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-3 rounded-xl ${
                      day.isToday
                        ? 'bg-white border border-red-200 shadow-sm'
                        : day.isExceptional
                          ? 'bg-red-50 border border-red-100'
                          : 'border border-transparent'
                    }`}
                  >

                    <div>

                      <span className={`text-sm font-bold ${
                        day.isToday
                          ? 'text-rose-700'
                          : 'text-brand-black'
                      }`}>

                        {day.name}

                      </span>

                      {day.isToday && (

                        <span className="block text-[9px] text-rose-700 font-bold uppercase mt-1">

                          Aujourd'hui

                        </span>

                      )}

                      {day.isExceptional && day.reason && (

                        <span className="block text-[10px] text-rose-700 font-medium mt-1">

                          {day.reason}

                        </span>

                      )}

                    </div>

                    <div className="text-right text-xs sm:text-sm font-bold tabular-nums">

                      {day.periods.length > 0 ? (

                        day.periods.map((period, index) => (

                          <div
                            key={index}
                            className="text-brand-black"
                          >

                            {formatTime(period.open)}
                            {' - '}
                            {formatTime(period.close)}

                          </div>

                        ))

                      ) : (

                        <span className={
                          day.isExceptional
                            ? 'text-rose-700'
                            : 'text-gray-600'
                        }>

                          Fermé

                        </span>

                      )}

                    </div>

                  </div>

                ))}

              </div>


              {/* INFORMATIONS COMPLÉMENTAIRES */}

              <p className="text-xs text-gray-600 leading-relaxed mt-6 pt-5 border-t border-gray-200">

                Nos horaires sont actualisés automatiquement
                en fonction des périodes d'ouverture et des
                fermetures exceptionnelles du restaurant.

              </p>

            </div>


            {/* FERMETURES EXCEPTIONNELLES */}

            {upcomingClosures.length > 0 && (

              <div className="mt-5 bg-red-50 border border-red-200 rounded-2xl p-5">

                <div className="flex items-center gap-3 text-rose-700 mb-4">

                  <CalendarDays
                    size={23}
                    aria-hidden="true"
                  />

                  <h3 className="font-bold">

                    Fermetures exceptionnelles

                  </h3>

                </div>

                <div className="space-y-4">

                  {upcomingClosures.map((closure, index) => (

                    <div key={index}>

                      <p className="font-bold text-sm text-brand-black">

                        {closure.startDate === closure.endDate
                          ? `Le ${formatDate(closure.startDate)}`
                          : `Du ${formatDate(closure.startDate)} au ${formatDate(closure.endDate)} inclus`
                        }

                      </p>

                      <p className="text-gray-600 text-xs mt-1">

                        {closure.reason}

                      </p>

                      {today >= closure.startDate &&
                        today <= closure.endDate && (

                          <span className="inline-block bg-brand-red text-white rounded-full px-3 py-1 text-[9px] font-black uppercase mt-3">

                            En cours

                          </span>

                      )}

                    </div>

                  ))}

                </div>

              </div>

            )}

          </div>

        </div>

      </div>

    </section>

  );

};

export default Location;
