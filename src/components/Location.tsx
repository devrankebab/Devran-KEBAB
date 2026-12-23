import React, { useEffect, useState } from 'react';

import {
  MapPin,
  Navigation,
  Phone,
  Clock,
  Smartphone,
  CalendarDays,
  Sun,
  Map,
  EyeOff
} from 'lucide-react';

import {
  getOpeningStatus,
  getWeeklyHours,
  getParisDate,
  getActiveSpecialSchedule,
  exceptionalClosures,
  formatTime
} from '../config/openingHours';

// ==========================================
// DEVRAN KEBAB - HORAIRES ET LOCALISATION
// ==========================================

type LocationProps = {
  mode?: 'all' | 'hours' | 'location';
};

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

// ==========================================
// COMPOSANT HORAIRES
// ==========================================

const OpeningHours: React.FC = () => {

  const [now, setNow] = useState(new Date());

  useEffect(() => {

    const interval = window.setInterval(() => {

      setNow(new Date());

    }, 15000);

    return () => window.clearInterval(interval);

  }, []);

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

    <div className="space-y-4">

      {/* STATUT ACTUEL */}

      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`rounded-2xl border p-4 sm:p-5 ${
          status.isOpen
            ? 'border-green-200 bg-green-50'
            : 'border-red-200 bg-red-50'
        }`}
      >

        <div className="flex items-center gap-3">

          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
              status.isOpen
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-rose-700'
            }`}
          >

            <Clock
              size={24}
              aria-hidden="true"
            />

          </div>

          <div>

            <div className="flex items-center gap-2">

              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  status.isOpen
                    ? 'bg-green-500 motion-safe:animate-pulse'
                    : 'bg-red-500'
                }`}
              />

              <span
                className={`text-lg font-black ${
                  status.isOpen
                    ? 'text-green-800'
                    : 'text-rose-700'
                }`}
              >

                {status.label}

              </span>

            </div>

            <p className="mt-1 text-sm font-medium text-gray-700">

              {status.detail}

            </p>

            {status.reason && (

              <p className="mt-2 text-xs font-bold text-rose-700">

                {status.reason}

              </p>

            )}

          </div>

        </div>

      </div>

      {/* HORAIRES SPÉCIAUX */}

      {specialSchedule && (

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">

              <Sun
                size={21}
                aria-hidden="true"
              />

            </div>

            <div>

              <h3 className="text-sm font-bold text-amber-900">

                {specialSchedule.name}

              </h3>

              <p className="mt-1 text-xs leading-relaxed text-amber-800">

                Du {formatDate(specialSchedule.startDate)}
                {' '}au {formatDate(specialSchedule.endDate)}
                {' '}inclus.

              </p>

            </div>

          </div>

        </div>

      )}

      {/* HORAIRES DE LA SEMAINE */}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">

          <CalendarDays
            size={21}
            className="text-brand-red"
            aria-hidden="true"
          />

          <div>

            <h3 className="font-bold text-brand-black">

              Horaires de cette semaine

            </h3>

            <p className="mt-1 text-xs text-gray-500">

              Horaires actualisés automatiquement

            </p>

          </div>

        </div>

        <div className="space-y-1 p-2 sm:p-3">

          {weeklyHours.map(day => (

            <div
              key={day.date}
              className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-3 py-3 ${
                day.isToday
                  ? 'border-red-200 bg-red-50'
                  : day.isExceptional
                    ? 'border-amber-100 bg-amber-50'
                    : 'border-transparent'
              }`}
            >

              <div>

                <span
                  className={`text-sm font-bold ${
                    day.isToday
                      ? 'text-rose-700'
                      : 'text-brand-black'
                  }`}
                >

                  {day.name}

                </span>

                {day.isToday && (

                  <span className="ml-2 inline-block rounded-full bg-brand-red px-2 py-1 text-[9px] font-bold uppercase text-white">

                    Aujourd'hui

                  </span>

                )}

                {day.isExceptional && day.reason && (

                  <p className="mt-1 text-xs text-rose-700">

                    {day.reason}

                  </p>

                )}

              </div>

              <div className="text-right text-xs font-bold tabular-nums sm:text-sm">

                {day.periods.length > 0 ? (

                  day.periods.map((period, index) => (

                    <div
                      key={index}
                      className="leading-relaxed text-brand-black"
                    >

                      {formatTime(period.open)}
                      {' - '}
                      {formatTime(period.close)}

                    </div>

                  ))

                ) : (

                  <span className="text-gray-600">

                    Fermé

                  </span>

                )}

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* FERMETURES EXCEPTIONNELLES */}

      {upcomingClosures.length > 0 && (

        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 sm:p-5">

          <div className="mb-4 flex items-center gap-3 text-rose-700">

            <CalendarDays
              size={22}
              aria-hidden="true"
            />

            <h3 className="font-bold">

              Fermetures exceptionnelles

            </h3>

          </div>

          <div className="space-y-4">

            {upcomingClosures.map((closure, index) => (

              <div
                key={index}
                className="rounded-xl bg-white/70 p-3"
              >

                <p className="text-sm font-bold text-brand-black">

                  {closure.startDate === closure.endDate
                    ? `Le ${formatDate(closure.startDate)}`
                    : `Du ${formatDate(closure.startDate)} au ${formatDate(closure.endDate)} inclus`
                  }

                </p>

                <p className="mt-1 text-xs text-gray-600">

                  {closure.reason}

                </p>

                {today >= closure.startDate &&
                  today <= closure.endDate && (

                    <span className="mt-2 inline-block rounded-full bg-brand-red px-3 py-1 text-[10px] font-bold uppercase text-white">

                      En cours

                    </span>

                  )}

              </div>

            ))}

          </div>

        </div>

      )}

      {/* CONTACT */}

      <a
        href="tel:0384860875"
        className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-brand-black px-4 py-4 text-sm font-bold text-white transition-colors hover:bg-brand-red"
      >

        <Phone
          size={19}
          aria-hidden="true"
        />

        Appeler le restaurant

      </a>

      <p className="px-2 text-center text-xs leading-relaxed text-gray-500">

        Nos horaires tiennent compte des périodes
        d'ouverture et des fermetures exceptionnelles.

      </p>

    </div>

  );

};

// ==========================================
// COMPOSANT LOCALISATION
// ==========================================

const LocationDetails: React.FC = () => {

  const [mapLoaded, setMapLoaded] = useState(false);

  return (

    <div className="space-y-4">

      {/* ADRESSE PRINCIPALE */}

      <div className="rounded-2xl bg-brand-black p-5 text-white sm:p-6">

        <div className="flex items-start gap-4">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-red text-white">

            <MapPin
              size={28}
              aria-hidden="true"
            />

          </div>

          <div>

            <span className="text-[10px] font-bold uppercase tracking-widest text-red-400">

              Au cœur de Lons-le-Saunier

            </span>

            <h3 className="mt-1 font-display text-2xl sm:text-3xl">

              DEVRAN KEBAB

            </h3>

            <address className="mt-2 text-sm not-italic leading-relaxed text-gray-300">

              20 rue Georges Trouillot

              <br />

              39000 Lons-le-Saunier

            </address>

          </div>

        </div>

        <a
          href={MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-brand-red px-5 py-4 text-sm font-bold text-white transition-transform active:scale-95"
        >

          <Navigation
            size={19}
            aria-hidden="true"
          />

          Obtenir un itinéraire

        </a>

      </div>

      {/* CARTE GOOGLE MAPS */}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-brand-gray">

        {mapLoaded ? (

          <>

            <iframe
              src={MAP_EMBED}
              title="Localisation de Devran Kebab"
              className="h-[280px] w-full border-0 sm:h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer"
              allowFullScreen
            />

            <button
              type="button"
              onClick={() => setMapLoaded(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 border-t border-gray-200 bg-white px-4 py-3 text-xs font-bold text-gray-600"
            >

              <EyeOff
                size={17}
                aria-hidden="true"
              />

              Masquer la carte

            </button>

          </>

        ) : (

          <div className="flex flex-col items-center justify-center px-5 py-7 text-center sm:py-10">

            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-red shadow-sm">

              <Map
                size={30}
                aria-hidden="true"
              />

            </div>

            <h3 className="font-display text-xl">

              Localisez notre restaurant

            </h3>

            <p className="mt-2 text-sm text-gray-600">

              Retrouvez-nous sur Google Maps.

            </p>

            <button
              type="button"
              onClick={() => setMapLoaded(true)}
              className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-black px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-red"
            >

              <MapPin
                size={17}
                aria-hidden="true"
              />

              Afficher la carte

            </button>

            <p className="mt-3 max-w-xs text-[11px] leading-relaxed text-gray-600">

              L'affichage de la carte entraîne une
              connexion au service externe Google Maps.

            </p>

          </div>

        )}

      </div>

      {/* CONTACT TÉLÉPHONIQUE */}

      <div>

        <h3 className="mb-3 text-sm font-bold text-brand-black">

          Contactez-nous

        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          <a
            href="tel:0384860875"
            className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-brand-red"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-brand-red">

              <Phone
                size={21}
                aria-hidden="true"
              />

            </div>

            <div>

              <span className="text-xs font-medium text-gray-500">

                Téléphone fixe

              </span>

              <div className="mt-1 text-base font-black text-brand-black">

                03 84 86 08 75

              </div>

            </div>

          </a>

          <a
            href="tel:0610915963"
            className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-brand-red"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-brand-red">

              <Smartphone
                size={21}
                aria-hidden="true"
              />

            </div>

            <div>

              <span className="text-xs font-medium text-gray-500">

                Téléphone mobile

              </span>

              <div className="mt-1 text-base font-black text-brand-black">

                06 10 91 59 63

              </div>

            </div>

          </a>

        </div>

      </div>

    </div>

  );

};

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const Location: React.FC<LocationProps> = ({
  mode = 'all'
}) => {

  if (mode === 'hours') {

    return <OpeningHours />;

  }

  if (mode === 'location') {

    return <LocationDetails />;

  }

  // COMPATIBILITÉ AVEC L'ANCIEN AFFICHAGE

  return (

    <section
      id="location"
      aria-labelledby="location-title"
      className="bg-white py-8 scroll-mt-36 md:py-12"
    >

      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        <h2
          id="location-title"
          className="mb-6 font-display text-4xl sm:text-5xl"
        >

          NOUS <span className="text-brand-red">TROUVER.</span>

        </h2>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

          <LocationDetails />

          <OpeningHours />

        </div>

      </div>

    </section>

  );

};

export default Location;
