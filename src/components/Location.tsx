import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Navigation,
  Phone,
  Clock,
  Smartphone,
  CalendarDays
} from 'lucide-react';

import {
  getOpeningStatus,
  openingHours,
  exceptionalClosures,
  TIME_ZONE
} from '../config/openingHours';

const MAP_URL =
  'https://www.google.com/maps/dir/?api=1&destination=20+Rue+Georges+Trouillot+39000+Lons-le-Saunier';

const MAP_EMBED =
  'https://maps.google.com/maps?q=Devran%20Kebab%2020%20Rue%20Georges%20Trouillot%20Lons-le-Saunier&t=&z=16&ie=UTF8&iwloc=&output=embed';

const days = [
  { id: 1, name: 'Lundi' },
  { id: 2, name: 'Mardi' },
  { id: 3, name: 'Mercredi' },
  { id: 4, name: 'Jeudi' },
  { id: 5, name: 'Vendredi' },
  { id: 6, name: 'Samedi' },
  { id: 0, name: 'Dimanche' }
];

const formatTime = (time: string) =>
  time.replace(':', 'h');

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

  // ACTUALISATION AUTOMATIQUE

  useEffect(() => {

    const interval = setInterval(() => {
      setNow(new Date());
    }, 15000);

    return () => clearInterval(interval);

  }, []);

  const status = getOpeningStatus(now);

  // DATE ACTUELLE EN FRANCE

  const dateParts = new Intl.DateTimeFormat('fr-FR', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now);

  const today = [
    dateParts.find(p => p.type === 'year')?.value,
    dateParts.find(p => p.type === 'month')?.value,
    dateParts.find(p => p.type === 'day')?.value
  ].join('-');

  const currentDay = new Date(
    `${today}T12:00:00Z`
  ).getUTCDay();

  const upcomingClosures = exceptionalClosures.filter(
    closure => closure.endDate >= today
  );

  return (

    <section
      id="location"
      className="relative py-14 md:py-24 bg-white scroll-mt-36"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-4">

        {/* EN-TÊTE */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >

          <div className="inline-flex items-center gap-2 bg-red-100 text-brand-red px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-5">

            <MapPin size={14} />

            Au cœur de Lons-le-Saunier

          </div>

          <h2 className="font-display text-[clamp(48px,7vw,85px)] leading-[0.95]">

            NOUS <span className="text-brand-red">TROUVER.</span>

          </h2>

          <p className="text-gray-500 text-base md:text-lg font-medium mt-5">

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

                      <MapPin size={38} />

                    </div>

                    <h3 className="font-display text-3xl mb-3">

                      DEVRAN KEBAB

                    </h3>

                    <p className="text-gray-500 text-sm font-medium">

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

                    <p className="text-gray-500 text-[11px] mt-3 max-w-xs">

                      L'affichage de la carte nécessite
                      une connexion au service Google Maps.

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
                  />

                  <div>

                    <h3 className="font-bold text-base">

                      Devran Kebab

                    </h3>

                    <p className="text-gray-500 text-sm mt-1">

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
                  className="bg-brand-red text-white rounded-xl px-6 py-4 font-black text-sm flex items-center justify-center gap-3 shrink-0 hover:opacity-90 transition-opacity"
                >

                  <Navigation size={19} />

                  Itinéraire

                </a>

              </div>

            </div>


            {/* CONTACT TÉLÉPHONIQUE */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">

              <a
                href="tel:0384860875"
                className="bg-brand-black text-white rounded-2xl p-5 flex items-center gap-4 hover:bg-brand-red transition-colors"
              >

                <div className="w-12 h-12 shrink-0 bg-white/10 rounded-xl flex items-center justify-center">

                  <Phone size={23} />

                </div>

                <div>

                  <span className="text-xs text-gray-300 font-bold">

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

                  <Smartphone size={23} />

                </div>

                <div>

                  <span className="text-xs text-gray-500 font-bold">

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

                  <Clock size={28} />

                </div>

                <div>

                  <h3 className="font-display text-3xl">

                    Nos horaires

                  </h3>

                  <p className="text-gray-500 text-xs mt-1">

                    Horaires habituels du restaurant

                  </p>

                </div>

              </div>


              {/* STATUT ACTUEL */}

              <div
                aria-live="polite"
                className={`rounded-xl p-4 mb-6 border ${
                  status.isOpen
                    ? 'bg-green-50 border-green-100'
                    : 'bg-red-50 border-red-100'
                }`}
              >

                <div className="flex items-center gap-2">

                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    status.isOpen
                      ? 'bg-green-500 animate-pulse'
                      : 'bg-red-500'
                  }`} />

                  <span className={`font-black text-sm ${
                    status.isOpen
                      ? 'text-green-700'
                      : 'text-brand-red'
                  }`}>

                    {status.label}

                  </span>

                </div>

                <p className="text-gray-600 text-xs font-medium mt-2 pl-4">

                  {status.detail}

                </p>

              </div>


              {/* LISTE DES HORAIRES */}

              <div className="space-y-2">

                {days.map(day => {

                  const periods = openingHours[day.id] || [];

                  const isToday = currentDay === day.id;

                  return (

                    <div
                      key={day.id}
                      className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-3 rounded-xl ${
                        isToday
                          ? 'bg-white border border-red-200 shadow-sm'
                          : 'border border-transparent'
                      }`}
                    >

                      <div>

                        <span className={`text-sm font-bold ${
                          isToday
                            ? 'text-brand-red'
                            : 'text-brand-black'
                        }`}>

                          {day.name}

                        </span>

                        {isToday && (

                          <span className="block text-[9px] text-brand-red font-bold uppercase mt-1">

                            Aujourd'hui

                          </span>

                        )}

                      </div>

                      <div className="text-right text-xs sm:text-sm font-bold tabular-nums">

                        {periods.length > 0 ? (

                          periods.map((period, index) => (

                            <div
                              key={index}
                              className="text-brand-black"
                            >

                              {formatTime(period.open)}
                              {' – '}
                              {formatTime(period.close)}

                            </div>

                          ))

                        ) : (

                          <span className="text-gray-400">

                            Fermé

                          </span>

                        )}

                      </div>

                    </div>

                  );

                })}

              </div>


              {/* INFORMATIONS COMPLÉMENTAIRES */}

              <p className="text-xs text-gray-500 leading-relaxed mt-6 pt-5 border-t border-gray-200">

                Les horaires peuvent être modifiés lors
                des congés ou des fermetures exceptionnelles.
                Consultez le statut d'ouverture pour connaître
                notre disponibilité actuelle.

              </p>

            </div>


            {/* FERMETURES EXCEPTIONNELLES */}

            {upcomingClosures.length > 0 && (

              <div className="mt-5 bg-red-50 border border-red-200 rounded-2xl p-5">

                <div className="flex items-center gap-3 text-brand-red mb-4">

                  <CalendarDays size={23} />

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
