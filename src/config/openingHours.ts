// ==========================================
// DEVRAN KEBAB — GESTION DES HORAIRES
// ==========================================

type OpeningPeriod = {
  open: string;
  close: string;
};

type ExceptionalClosure = {
  startDate: string;
  endDate: string;
  reason: string;
};

export const TIME_ZONE = 'Europe/Paris';

// ==========================================
// HORAIRES HABITUELS
// ==========================================

export const openingHours: Record<number, OpeningPeriod[]> = {

  0: [], // Dimanche — Fermé

  1: [], // Lundi — Fermé

  2: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ], // Mardi

  3: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ], // Mercredi

  4: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ], // Jeudi

  5: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ], // Vendredi

  6: [
    { open: '11:30', close: '14:00' },
    { open: '18:00', close: '22:00' }
  ] // Samedi

};

// ==========================================
// FERMETURES EXCEPTIONNELLES
// ==========================================

export const exceptionalClosures: ExceptionalClosure[] = [

  // Ajouter les futures fermetures ici.

];

// ==========================================
// FONCTIONS UTILITAIRES
// ==========================================

const getParisDate = (date: Date) => {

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

const formatTime = (time: string) => {
  return time.replace(':', 'h');
};

const findClosure = (date: string) => {

  return exceptionalClosures.find(
    closure =>
      date >= closure.startDate &&
      date <= closure.endDate
  );

};

// ==========================================
// PROCHAINE OUVERTURE
// ==========================================

const getNextOpening = (
  today: string,
  currentTime: string
) => {

  const baseDate = new Date(`${today}T12:00:00Z`);

  for (let offset = 0; offset < 366; offset++) {

    const date = new Date(baseDate);

    date.setUTCDate(date.getUTCDate() + offset);

    const dateString = date.toISOString().slice(0, 10);

    if (findClosure(dateString)) {
      continue;
    }

    const day = date.getUTCDay();

    const periods = openingHours[day] || [];

    const nextPeriod = periods.find(
      period =>
        offset > 0 || period.open > currentTime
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

    const formattedDate = new Intl.DateTimeFormat('fr-FR', {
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

export const getOpeningStatus = (now = new Date()) => {

  const parisDate = getParisDate(now);

  const parisTime = new Intl.DateTimeFormat('fr-FR', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(now);

  const day = new Date(
    `${parisDate}T12:00:00Z`
  ).getUTCDay();

  const exceptionalClosure = findClosure(parisDate);

  // Fermeture exceptionnelle

  if (exceptionalClosure) {

    return {
      isOpen: false,
      isExceptional: true,
      label: 'Fermé exceptionnellement',
      detail: getNextOpening(parisDate, parisTime)
    };

  }

  // Horaires habituels

  const periods = openingHours[day] || [];

  const activePeriod = periods.find(
    period =>
      parisTime >= period.open &&
      parisTime < period.close
  );

  if (activePeriod) {

    return {
      isOpen: true,
      isExceptional: false,
      label: 'Ouvert actuellement',
      detail: `Jusqu'à ${formatTime(activePeriod.close)}`
    };

  }

  // Restaurant fermé

  return {
    isOpen: false,
    isExceptional: false,
    label: 'Fermé actuellement',
    detail: getNextOpening(parisDate, parisTime)
  };

};
