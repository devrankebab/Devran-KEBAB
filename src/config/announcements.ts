// ==========================================
// DEVRAN KEBAB — GESTION DES ANNONCES
// ==========================================

import { getParisDate } from './openingHours';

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
// ANNONCE DE NOËL 2026
// ==========================================

export const announcement: Announcement = {

  enabled: true,

  type: 'hours',

  title: 'Horaires exceptionnels de Noël',

  message:
    'Fermé le 24 décembre au soir et le 25 décembre à midi. Toute l’équipe de Devran Kebab vous souhaite de belles fêtes !',

  startDate: '2026-12-19',

  endDate: '2026-12-25'

};

// ==========================================
// CONFIGURATION DES ANNONCES PROGRAMMÉES
// ==========================================

export const announcements: Announcement[] = [

  // NOËL 2026

  announcement,

  // NOUVEL AN 2026-2027

  {

    enabled: true,

    type: 'hours',

    title: 'Horaires exceptionnels du Nouvel An',

    message:
      'Fermé le 31 décembre au soir et le 1er janvier à midi. Toute l’équipe de Devran Kebab vous souhaite une excellente année 2027 !',

    startDate: '2026-12-26',

    endDate: '2027-01-01'

  },

  // EXEMPLE POUR UNE FUTURE ANNONCE :
  //
  // {
  //   enabled: true,
  //   type: 'information',
  //   title: 'Titre de votre annonce',
  //   message: 'Votre message',
  //   startDate: '2027-02-01',
  //   endDate: '2027-02-07'
  // },

];

// ==========================================
// AFFICHAGE AUTOMATIQUE
// ==========================================

export const getActiveAnnouncement = (
  now = new Date()
): Announcement | null => {

  const today = getParisDate(now);

  return announcements.find(item => {

    if (!item.enabled) {
      return false;
    }

    if (item.startDate && today < item.startDate) {
      return false;
    }

    if (item.endDate && today > item.endDate) {
      return false;
    }

    return true;

  }) || null;

};
