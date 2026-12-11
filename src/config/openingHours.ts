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

// Fuseau horaire du restaurant
export const TIME_ZONE = 'Europe/Paris';

// HORAIRES HABITUELS
export const openingHours: Record<number, OpeningPeriod[]> = {
  0: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ], // Dimanche

  1: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ], // Lundi

  2: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ], // Mardi

  3: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ], // Mercredi

  4: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ], // Jeudi

  5: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ], // Vendredi

  6: [
    { open: '11:30', close: '14:00' },
    { open: '19:00', close: '22:00' }
  ] // Samedi
};

// ==========================================
// FERMETURES EXCEPTIONNELLES
// ==========================================

export const exceptionalClosures: ExceptionalClosure[] = [

  // Ajouter les futures fermetures ici.

];

// ==========================================
// FONCTIONS AUTOMATIQUES
// ==========================================

export const getOpeningStatus = (now = new Date()) => {

  const parisDate = new Intl.DateTimeFormat('fr-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);

  const parisTime = new Intl.DateTimeFormat('fr-FR', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(now);

  const day = new Date(
    `${parisDate}T12:00:00Z`
  ).getUTCDay();

  const exceptionalClosure = exceptionalClosures.find(
    closure =>
      parisDate >= closure.startDate &&
      parisDate <= closure.endDate
  );

  if (exceptionalClosure) {
    return {
      isOpen: false,
      isExceptional: true,
      label: 'Fermé exceptionnellement',
      detail: exceptionalClosure.reason
    };
  }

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
      detail: `Jusqu'à ${activePeriod.close.replace(':', 'h')}`
    };
  }

  const nextPeriod = periods.find(
    period => parisTime < period.open
  );

  if (nextPeriod) {
    return {
      isOpen: false,
      isExceptional: false,
      label: 'Fermé actuellement',
      detail: `Réouverture à ${nextPeriod.open.replace(':', 'h')}`
    };
  }

  return {
    isOpen: false,
    isExceptional: false,
    label: 'Fermé actuellement',
    detail: 'À bientôt chez Devran Kebab'
  };
};
