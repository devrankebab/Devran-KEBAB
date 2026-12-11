// ==========================================
// DEVRAN KEBAB — GESTION DES ANNONCES
// ==========================================

type AnnouncementType =
  | 'closure'
  | 'information'
  | 'promotion'
  | 'reopening'
  | 'hours';

type Announcement = {
  enabled: boolean;
  type: AnnouncementType;
  title: string;
  message: string;
  startDate: string;
  endDate: string;
};

// ==========================================
// CONFIGURATION DE L'ANNONCE
// ==========================================

export const announcement: Announcement = {
  enabled: false,
  type: 'information',
  title: '',
  message: '',
  startDate: '',
  endDate: ''
};

// ==========================================
// AFFICHAGE AUTOMATIQUE
// ==========================================

export const getActiveAnnouncement = (now = new Date()) => {
  if (!announcement.enabled) {
    return null;
  }

  const today = new Intl.DateTimeFormat('fr-CA', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);

  if (announcement.startDate && today < announcement.startDate) {
    return null;
  }

  if (announcement.endDate && today > announcement.endDate) {
    return null;
  }

  return announcement;
};
