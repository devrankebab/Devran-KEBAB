export const GA_MEASUREMENT_ID = 'G-4RHGC1197X';

const CONSENT_KEY = 'devran-kebab-analytics-consent';
const CONSENT_DURATION = 180 * 24 * 60 * 60 * 1000;

export type AnalyticsConsent = 'accepted' | 'refused';

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const analyticsWindow = window as AnalyticsWindow;

let analyticsStarted = false;

// RÉCUPÉRATION DU CONSENTEMENT

export const getAnalyticsConsent = (): AnalyticsConsent | null => {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);

    if (!saved) return null;

    const consent = JSON.parse(saved);

    if (
      typeof consent.date !== 'number' ||
      Date.now() - consent.date > CONSENT_DURATION
    ) {
      localStorage.removeItem(CONSENT_KEY);
      return null;
    }

    if (
      consent.value === 'accepted' ||
      consent.value === 'refused'
    ) {
      return consent.value;
    }

    return null;
  } catch {
    return null;
  }
};

// SAUVEGARDE DU CONSENTEMENT

export const saveAnalyticsConsent = (
  value: AnalyticsConsent
) => {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({
        value,
        date: Date.now()
      })
    );
  } catch {
    // Le site reste fonctionnel sans stockage local.
  }
};

// ACTIVATION DE GOOGLE ANALYTICS

export const initializeAnalytics = () => {
  if (getAnalyticsConsent() !== 'accepted') return;

  Reflect.set(
    window,
    `ga-disable-${GA_MEASUREMENT_ID}`,
    false
  );

  if (analyticsStarted) return;

  analyticsStarted = true;

  analyticsWindow.dataLayer =
    analyticsWindow.dataLayer || [];

  analyticsWindow.gtag = function () {
    analyticsWindow.dataLayer?.push(arguments);
  };

  analyticsWindow.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  analyticsWindow.gtag('js', new Date());

  analyticsWindow.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: 15552000,
    cookie_update: false
  });

  const script = document.createElement('script');

  script.id = 'devran-google-analytics';
  script.async = true;

  script.src =
    `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

  script.onerror = () => {
    analyticsStarted = false;
    script.remove();
  };

  document.head.appendChild(script);
};

// SUPPRESSION DES COOKIES ANALYTICS

const clearAnalyticsCookies = () => {
  const cookies = document.cookie.split(';');

  const hostname = window.location.hostname;

  const domains = [
    '',
    hostname,
    `.${hostname}`,
    'devran-kebab.fr',
    '.devran-kebab.fr'
  ];

  cookies.forEach(cookie => {
    const name = cookie.split('=')[0].trim();

    if (
      name === '_ga' ||
      name.startsWith('_ga_') ||
      name === '_gid' ||
      name.startsWith('_gat')
    ) {
      domains.forEach(domain => {
        document.cookie =
          `${name}=; Max-Age=0; path=/` +
          (domain ? `; domain=${domain}` : '');
      });
    }
  });
};

// REFUS OU RETRAIT DU CONSENTEMENT

export const disableAnalytics = () => {
  Reflect.set(
    window,
    `ga-disable-${GA_MEASUREMENT_ID}`,
    true
  );

  clearAnalyticsCookies();
};

// SUIVI DES ÉVÉNEMENTS

export const trackEvent = (
  eventName: string,
  parameters: Record<string, string | number | boolean> = {}
) => {
  if (getAnalyticsConsent() !== 'accepted') return;
  if (!analyticsStarted) return;

  analyticsWindow.gtag?.(
    'event',
    eventName,
    parameters
  );
};

// DÉTECTION DES CLICS SUR LES LIENS

export const setupAnalyticsTracking = () => {
  const handleClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest('a');

    if (!link) return;

    const href = link.getAttribute('href') || '';

    if (href.startsWith('tel:')) {
      trackEvent('click_phone', {
        destination: 'restaurant'
      });

      return;
    }

    if (
      href.includes('g.page/') &&
      href.includes('/review')
    ) {
      trackEvent('click_google_review');

      return;
    }

    if (href.includes('instagram.com')) {
      trackEvent('click_instagram');

      return;
    }

    if (
      href.includes('/maps/dir') ||
      href.includes('maps.app.goo.gl') ||
      href.includes('destination=')
    ) {
      trackEvent('click_directions');

      return;
    }

    if (
      href.includes('google.com/maps') ||
      href.includes('maps.google.com')
    ) {
      trackEvent('click_google_maps');
    }
  };

  document.addEventListener('click', handleClick);

  return () => {
    document.removeEventListener('click', handleClick);
  };
};

// OUVERTURE DES PRÉFÉRENCES DE CONFIDENTIALITÉ

export const openCookiePreferences = () => {
  window.dispatchEvent(
    new Event('devran-cookie-preferences')
  );
};
