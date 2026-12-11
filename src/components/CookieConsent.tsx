import React, { useEffect, useState } from 'react';

import {
  Cookie,
  ShieldCheck,
  X
} from 'lucide-react';

import {
  getAnalyticsConsent,
  saveAnalyticsConsent,
  initializeAnalytics,
  disableAnalytics,
  type AnalyticsConsent
} from '../config/analytics';

const CookieConsent: React.FC = () => {

  const [visible, setVisible] = useState(false);

  const [showDetails, setShowDetails] =
    useState(false);

  const [consent, setConsent] =
    useState<AnalyticsConsent | null>(
      getAnalyticsConsent
    );

  // VÉRIFICATION DU CONSENTEMENT

  useEffect(() => {

    const savedConsent = getAnalyticsConsent();

    let timer: number | undefined;

    if (savedConsent === 'accepted') {

      initializeAnalytics();

    } else {

      disableAnalytics();

      if (!savedConsent) {

        timer = window.setTimeout(() => {
          setVisible(true);
        }, 1200);

      }

    }

    const openPreferences = () => {

      if (timer !== undefined) {
        window.clearTimeout(timer);
      }

      setShowDetails(false);
      setVisible(true);

    };

    window.addEventListener(
      'devran-cookie-preferences',
      openPreferences
    );

    return () => {

      if (timer !== undefined) {
        window.clearTimeout(timer);
      }

      window.removeEventListener(
        'devran-cookie-preferences',
        openPreferences
      );

    };

  }, []);

  // ACCEPTATION OU REFUS

  const handleConsent = (
    value: AnalyticsConsent
  ) => {

    const previousConsent = getAnalyticsConsent();

    saveAnalyticsConsent(value);

    const savedSuccessfully =
      getAnalyticsConsent() === value;

    if (!savedSuccessfully) {

      disableAnalytics();

      setConsent(null);
      setVisible(false);

      return;

    }

    setConsent(value);
    setVisible(false);
    setShowDetails(false);

    if (value === 'accepted') {

      initializeAnalytics();

    } else {

      disableAnalytics();

      if (previousConsent === 'accepted') {
        window.location.reload();
      }

    }

  };

  return (

    <>

      {visible && (

        <div
          className="fixed bottom-[calc(100px+env(safe-area-inset-bottom))] left-3 right-3 md:left-auto md:right-6 md:bottom-6 md:w-[440px] z-[120]"
          role="region"
          aria-labelledby="cookie-consent-title"
        >

          <div className="bg-white border border-gray-200 rounded-[1.5rem] shadow-2xl p-5 md:p-6">

            {/* EN-TÊTE */}

            <div className="flex items-start gap-3">

              <div className="w-11 h-11 shrink-0 rounded-xl bg-red-50 text-rose-700 flex items-center justify-center">

                <Cookie
                  size={24}
                  aria-hidden="true"
                />

              </div>

              <div className="flex-1">

                <h2
                  id="cookie-consent-title"
                  className="font-black text-brand-black text-base"
                >

                  Votre confidentialité

                </h2>

                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700">

                  DEVRAN KEBAB

                </span>

              </div>

              {consent !== null && (

                <button
                  type="button"
                  onClick={() => setVisible(false)}
                  aria-label="Fermer les préférences"
                  className="text-gray-600 hover:text-brand-black p-2 transition-colors"
                >

                  <X
                    size={20}
                    aria-hidden="true"
                  />

                </button>

              )}

            </div>

            {/* EXPLICATION */}

            <p className="mt-4 text-xs md:text-sm text-gray-600 leading-relaxed">

              Avec votre accord, nous utilisons Google
              Analytics pour mesurer la fréquentation
              de notre site et améliorer votre expérience.
              Vous pouvez accepter ou refuser librement.

            </p>

            {/* BOUTONS */}

            <div className="grid grid-cols-2 gap-3 mt-5">

              <button
                type="button"
                onClick={() => handleConsent('refused')}
                className="bg-brand-black text-white rounded-xl px-3 py-3 text-sm font-bold hover:bg-gray-800 transition-colors"
              >

                Refuser

              </button>

              <button
                type="button"
                onClick={() => handleConsent('accepted')}
                className="bg-brand-red text-white rounded-xl px-3 py-3 text-sm font-bold hover:bg-rose-700 transition-colors"
              >

                Accepter

              </button>

            </div>

            {/* INFORMATIONS COMPLÉMENTAIRES */}

            <button
              type="button"
              onClick={() =>
                setShowDetails(previous => !previous)
              }
              aria-expanded={showDetails}
              aria-controls="cookie-consent-details"
              className="block mx-auto mt-4 text-xs text-gray-600 hover:text-brand-black underline underline-offset-2 transition-colors"
            >

              {showDetails
                ? 'Masquer les informations'
                : 'En savoir plus'
              }

            </button>

            <div
              id="cookie-consent-details"
              hidden={!showDetails}
              className="mt-4 max-h-[35vh] overflow-y-auto bg-gray-50 rounded-xl p-4 text-xs text-gray-600 leading-relaxed space-y-3"
            >

              <p className="font-bold text-brand-black">

                Stockage nécessaire

              </p>

              <p>

                Le site utilise un stockage local pour
                conserver votre panier et vos préférences.
                Ces fonctionnalités restent disponibles
                même si vous refusez les statistiques.

              </p>

              <p className="font-bold text-brand-black">

                Mesure d'audience facultative

              </p>

              <p>

                Google Analytics mesure les visites,
                les appareils utilisés et certaines
                interactions avec le site.

                Ce service est activé uniquement
                avec votre accord. Les données de
                navigation sont traitées par Google.

              </p>

              <p>

                Votre choix est conservé pendant
                six mois environ. Vous pouvez le modifier
                à tout moment depuis le lien
                « Gestion des cookies »
                situé en bas du site.

              </p>

              <p>

                Le refus n'empêche pas la consultation
                de la carte ni l'utilisation du panier.

              </p>

              <a
                href="https://policies.google.com/privacy?hl=fr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-700 underline font-bold"
              >

                Politique de confidentialité de Google

              </a>

            </div>

            {/* RAPPEL DE CONFIDENTIALITÉ */}

            <div className="mt-4 pt-3 border-t border-gray-100 flex justify-center items-center gap-2 text-[10px] text-gray-600">

              <ShieldCheck
                size={14}
                aria-hidden="true"
                className="shrink-0"
              />

              Votre choix reste modifiable à tout moment.

            </div>

          </div>

        </div>

      )}

    </>

  );

};

export default CookieConsent;
