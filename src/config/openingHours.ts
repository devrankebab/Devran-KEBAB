// ==========================================
// DEVRAN KEBAB - GESTION DES HORAIRES
// ==========================================

export type OpeningPeriod = {
  open: string;
  close: string;
};

export type WeeklySchedule = Record<number, OpeningPeriod[]>;

export type ExceptionalClosure = {
  startDate: string;
  endDate: string;
  reason: string;
};

export type SpecialSchedule = {
  name: string;
  startDate: string;
  endDate: string;
  hours: WeeklySchedule;
};

export const TIME_ZONE = 'Europe/Paris';

// ==========================================
// HORAIRES HABITUELS
// ==========================================

export const openingHours: WeeklySchedule = {

  0: [], // Dimanche

  1: [], // Lundi

  2: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ],

  3: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ],

  4: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ],

  5: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ],

  6: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ]

};

// ==========================================
// HORAIRES D'ÉTÉ
// ==========================================

export const summerHours: WeeklySchedule = {

  0: [],

  1: [],

  2: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ],

  3: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ],

  4: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ],

  5: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ],

  6: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ]

};

// ==========================================
// HORAIRES EXCEPTIONNELS DE NOËL 2026
// ==========================================

export const christmasHours: WeeklySchedule = {

  ...openingHours,

  // Jeudi 24 décembre : ouvert uniquement le midi

  4: [
    { open: '11:30', close: '14:00' }
  ],

  // Vendredi 25 décembre : ouvert uniquement le soir

  5: [
    { open: '18:00', close: '22:00' }
  ]

};

// ==========================================
// HORAIRES EXCEPTIONNELS DU NOUVEL AN
// ==========================================

export const newYearHours: WeeklySchedule = {

  ...openingHours,

  // Jeudi 31 décembre 2026 : ouvert uniquement le midi

  4: [
    { open: '11:30', close: '14:00' }
  ],

  // Vendredi 1er janvier 2027 : ouvert uniquement le soir

  5: [
    { open: '18:00', close: '22:00' }
  ]

};

// ==========================================
// PÉRIODES D'HORAIRES SPÉCIAUX
// ==========================================

export const specialSchedules: SpecialSchedule[] = [

  // NOËL 2026

  {
    name: 'Horaires exceptionnels de Noël',
    startDate: '2026-12-24',
    endDate: '2026-12-25',
    hours: christmasHours
  },

  // NOUVEL AN 2026-2027

  {
    name: 'Horaires exceptionnels du Nouvel An',
    startDate: '2026-12-31',
    endDate: '2027-01-01',
    hours: newYearHours
  },

  // EXEMPLE POUR L'ÉTÉ 2027 :
  //
  // {
  //   name: "Horaires d'été",
  //   startDate: '2027-06-23',
  //   endDate: '2027-08-31',
  //   hours: summerHours
  // },

];

// ==========================================
// FERMETURES EXCEPTIONNELLES ET VACANCES
// ==========================================

export const exceptionalClosures: ExceptionalClosure[] = [

  // EXEMPLE DE FERMETURE EXCEPTIONNELLE :
  //
  // {
  //   startDate: '2027-02-02',
  //   endDate: '2027-02-02',
  //   reason: 'Fermeture exceptionnelle'
  // },

  // EXEMPLE DE VACANCES :
  //
  // {
  //   startDate: '2027-08-04',
  //   endDate: '2027-08-13',
  //   reason: 'Congés annuels'
  // },

];

// ==========================================
// FONCTIONS UTILITAIRES
// ==========================================

export const getParisDate = (date = new Date()): string => {

  const parts = new Intl.DateTimeFormat('fr-FR', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);

  const year = parts.find(p => p.type === 'year')?.value;
  const month = parts.find(p => p.type === 'month')?.value;
  const day = parts.find(p => p.type === 'day')?.value;

  return `${year}-${month}-${day}`;

};

export const getParisTime = (date = new Date()): string => {

  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(date);

};

export const formatTime = (time: string): string => {

  return time.replace(':', 'h');

};

export const formatOpeningPeriods = (
  periods: OpeningPeriod[]
): string => {

  if (periods.length === 0) {
    return 'Fermé';
  }

  return periods.map(period =>
    `${formatTime(period.open)} - ${formatTime(period.close)}`
  ).join(' / ');

};

// ==========================================
// RECHERCHE DES FERMETURES
// ==========================================

export const findClosure = (date: string) => {

  return exceptionalClosures.find(
    closure =>
      date >= closure.startDate &&
      date <= closure.endDate
  );

};

// ==========================================
// RECHERCHE DES HORAIRES SPÉCIAUX
// ==========================================

export const getActiveSpecialSchedule = (
  date = getParisDate()
): SpecialSchedule | undefined => {

  return specialSchedules.find(
    schedule =>
      date >= schedule.startDate &&
      date <= schedule.endDate
  );

};

// ==========================================
// HORAIRES ACTIFS
// ==========================================

export const getActiveOpeningHours = (
  date = getParisDate()
): WeeklySchedule => {

  const specialSchedule =
    getActiveSpecialSchedule(date);

  return specialSchedule
    ? specialSchedule.hours
    : openingHours;

};

// ==========================================
// HORAIRES D'UNE DATE PRÉCISE
// ==========================================

export const getOpeningPeriodsForDate = (
  date: string
): OpeningPeriod[] => {

  if (findClosure(date)) {
    return [];
  }

  const day = new Date(
    `${date}T12:00:00Z`
  ).getUTCDay();

  const activeHours =
    getActiveOpeningHours(date);

  return [...(activeHours[day] || [])].sort(
    (a, b) => a.open.localeCompare(b.open)
  );

};

// ==========================================
// HORAIRES DE LA SEMAINE
// ==========================================

export const getWeeklyHours = (
  now = new Date()
) => {

  const today = getParisDate(now);

  const monday = new Date(
    `${today}T12:00:00Z`
  );

  const offset = (monday.getUTCDay() + 6) % 7;

  monday.setUTCDate(
    monday.getUTCDate() - offset
  );

  return Array.from({ length: 7 }, (_, index) => {

    const date = new Date(monday);

    date.setUTCDate(date.getUTCDate() + index);

    const dateString =
      date.toISOString().slice(0, 10);

    const periods =
      getOpeningPeriodsForDate(dateString);

    const closure = findClosure(dateString);

    const dayName = new Intl.DateTimeFormat(
      'fr-FR',
      {
        weekday: 'long',
        timeZone: 'UTC'
      }
    ).format(date);

    return {

      day: date.getUTCDay(),

      date: dateString,

      name:
        dayName.charAt(0).toUpperCase() +
        dayName.slice(1),

      periods,

      hours: formatOpeningPeriods(periods),

      isToday: dateString === today,

      isClosed: periods.length === 0,

      isExceptional: Boolean(closure),

      reason: closure?.reason || null

    };

  });

};

// ==========================================
// PROCHAINE OUVERTURE
// ==========================================

export const getNextOpening = (
  today: string,
  currentTime: string
): string => {

  const baseDate = new Date(
    `${today}T12:00:00Z`
  );

  for (let offset = 0; offset < 366; offset++) {

    const date = new Date(baseDate);

    date.setUTCDate(
      date.getUTCDate() + offset
    );

    const dateString =
      date.toISOString().slice(0, 10);

    const periods =
      getOpeningPeriodsForDate(dateString);

    const nextPeriod = periods.find(
      period =>
        offset > 0 ||
        period.open > currentTime
    );

    if (!nextPeriod) {
      continue;
    }

    const time = formatTime(nextPeriod.open);

    if (offset === 0) {

      return `Réouverture à ${time}`;

    }

    if (offset === 1) {

      return `Réouverture demain à ${time}`;

    }

    const formattedDate =
      new Intl.DateTimeFormat('fr-FR', {

        weekday: 'long',
        day: 'numeric',
        month: 'long',
        timeZone: 'UTC'

      }).format(date);

    return `Réouverture ${formattedDate} à ${time}`;

  }

  return 'À bientôt chez Devran Kebab';

};

// ==========================================
// STATUT AUTOMATIQUE DU RESTAURANT
// ==========================================

export const getOpeningStatus = (
  now = new Date()
) => {

  const parisDate = getParisDate(now);

  const parisTime = getParisTime(now);

  const exceptionalClosure =
    findClosure(parisDate);

  const specialSchedule =
    getActiveSpecialSchedule(parisDate);

  // FERMETURE EXCEPTIONNELLE

  if (exceptionalClosure) {

    return {

      isOpen: false,

      isExceptional: true,

      label: 'Fermé exceptionnellement',

      detail: getNextOpening(
        parisDate,
        parisTime
      ),

      reason: exceptionalClosure.reason,

      isSpecialSchedule: Boolean(specialSchedule),

      scheduleName:
        specialSchedule?.name || 'Horaires habituels'

    };

  }

  // HORAIRES DU JOUR

  const periods =
    getOpeningPeriodsForDate(parisDate);

  const activePeriod = periods.find(
    period =>
      parisTime >= period.open &&
      parisTime < period.close
  );

  // RESTAURANT OUVERT

  if (activePeriod) {

    return {

      isOpen: true,

      isExceptional: false,

      label: 'Ouvert actuellement',

      detail: `Jusqu'à ${formatTime(activePeriod.close)}`,

      reason: null,

      isSpecialSchedule: Boolean(specialSchedule),

      scheduleName:
        specialSchedule?.name || 'Horaires habituels'

    };

  }

  // RESTAURANT FERMÉ

  return {

    isOpen: false,

    isExceptional: false,

    label: 'Fermé actuellement',

    detail: getNextOpening(
      parisDate,
      parisTime
    ),

    reason: null,

    isSpecialSchedule: Boolean(specialSchedule),

    scheduleName:
      specialSchedule?.name || 'Horaires habituels'

  };

};
