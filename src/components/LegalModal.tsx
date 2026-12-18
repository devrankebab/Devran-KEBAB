import React, { useEffect, useRef } from 'react';

import {
  X,
  ShieldCheck,
  Scale,
  ExternalLink
} from 'lucide-react';

import { LEGAL } from '../config/legal';

import {
  openCookiePreferences
} from '../config/analytics';

export type LegalPage = 'legal' | 'privacy';

type LegalModalProps = {

  page: LegalPage;

  onClose: () => void;

};

const LegalModal: React.FC<LegalModalProps> = ({
  page,
  onClose
}) => {

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {

    const dialog = dialogRef.current;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {

      document.body.style.overflow =
        previousOverflow;

      if (dialog?.open) {
        dialog.close();
      }

    };

  }, []);

  const isLegal = page === 'legal';

  const hasMediator = Boolean(
    LEGAL.mediator.name &&
    LEGAL.mediator.address &&
    LEGAL.mediator.website
  );

  const headingClass =
    'font-display text-xl text-brand-black mb-3';

  const sectionClass =
    'pb-6 border-b border-gray-100';

  const linkClass =
    'text-brand-red font-bold underline underline-offset-2 break-all';

  return (

    <dialog
      ref={dialogRef}
      aria-labelledby="legal-modal-title"
      onCancel={event => {

        event.preventDefault();

        onClose();

      }}
      onClick={event => {

        if (event.target === event.currentTarget) {
          onClose();
        }

      }}
      className="fixed inset-0 m-auto w-[calc(100%-24px)] max-w-3xl max-h-[85dvh] p-0 border-0 rounded-[1.5rem] bg-white shadow-2xl backdrop:bg-black/70 overflow-hidden"
    >

      <div className="flex flex-col max-h-[85dvh]">

        {/* EN-TÊTE */}

        <div className="bg-brand-black text-white p-5 md:p-7 flex items-center justify-between gap-4 shrink-0">

          <div className="flex items-center gap-4">

            <div className="w-12 h-12 bg-brand-red rounded-xl flex items-center justify-center shrink-0">

              {isLegal
                ? <Scale size={25} />
                : <ShieldCheck size={25} />
              }

            </div>

            <div>

              <span className="text-red-400 text-[10px] font-black uppercase tracking-widest">

                DEVRAN KEBAB

              </span>

              <h2
                id="legal-modal-title"
                className="font-display text-xl md:text-3xl mt-1"
              >

                {isLegal
                  ? 'Mentions légales'
                  : 'Politique de confidentialité'
                }

              </h2>

            </div>

          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-10 h-10 shrink-0 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
          >

            <X size={23} />

          </button>

        </div>

        {/* CONTENU */}

        <div className="overflow-y-auto overscroll-contain p-6 md:p-9 space-y-7 text-sm text-gray-600 leading-relaxed">

          {isLegal ? (

            <>

              {/* IDENTIFICATION DE L'ENTREPRISE */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  1. Éditeur du site

                </h3>

                <p className="font-bold text-brand-black">

                  {LEGAL.companyName}

                </p>

                <p>{LEGAL.legalForm}</p>

                <p>Capital social : {LEGAL.capital}</p>

                <p>SIREN : {LEGAL.siren}</p>

                <p>SIRET : {LEGAL.siret}</p>

                <p>RCS : {LEGAL.rcs}</p>

                <p className="mt-4">

                  {LEGAL.address}

                  <br />

                  {LEGAL.postalCode} {LEGAL.city}

                  <br />

                  {LEGAL.country}

                </p>

                <p className="mt-4">

                  Téléphone :{' '}

                  <a
                    href="tel:0384860875"
                    className={linkClass}
                  >

                    {LEGAL.phone}

                  </a>

                </p>

                <p>

                  E-mail :{' '}

                  <a
                    href={`mailto:${LEGAL.email}`}
                    className={linkClass}
                  >

                    {LEGAL.email}

                  </a>

                </p>

              </section>

              {/* RESPONSABLES DU SITE */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  2. Responsables du site

                </h3>

                <p>

                  Directeur de publication :{' '}

                  <strong className="text-brand-black">

                    {LEGAL.publicationDirector}

                  </strong>

                </p>

                <p className="mt-2">

                  Responsable du site et de la communication digitale :{' '}

                  <strong className="text-brand-black">

                    {LEGAL.digitalManager}

                  </strong>

                </p>

              </section>

              {/* HÉBERGEMENT */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  3. Hébergement

                </h3>

                <p className="font-bold text-brand-black">

                  {LEGAL.hosting.name}

                </p>

                <p>{LEGAL.hosting.address}</p>

                <p>{LEGAL.hosting.city}</p>

                <p>{LEGAL.hosting.country}</p>

                <p className="mt-2">

                  Téléphone : {LEGAL.hosting.phone}

                </p>

                <a
                  href={LEGAL.hosting.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2 mt-3`}
                >

                  Site internet de l'hébergeur

                  <ExternalLink size={14} />

                </a>

              </section>

              {/* PROPRIÉTÉ INTELLECTUELLE */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  4. Propriété intellectuelle

                </h3>

                <p>

                  Les éléments du site appartenant à
                  Devran Kebab, notamment son identité
                  visuelle, ses textes, ses photographies
                  et son logo, sont protégés par les droits
                  de propriété intellectuelle applicables.

                  Leur reproduction ou leur utilisation
                  sans autorisation est interdite,
                  sauf exception prévue par la loi.

                </p>

              </section>

              {/* SIMULATEUR DE COMMANDE */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  5. Simulateur de commande

                </h3>

                <p>

                  La carte interactive permet de préparer
                  une commande et d'en calculer le montant
                  estimé. Elle ne constitue pas un service
                  de commande ou de paiement en ligne.

                </p>

                <p className="mt-3">

                  La disponibilité des produits et les
                  conditions de la commande sont confirmées
                  directement par l'équipe du restaurant.

                </p>

              </section>

              {/* MÉDIATION */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  6. Réclamations et médiation

                </h3>

                <p>

                  Pour toute réclamation, le consommateur
                  peut contacter directement Devran Kebab
                  par téléphone ou par courrier électronique.

                </p>

                <p className="mt-3">

                  En cas de litige non résolu à l'amiable,
                  le consommateur dispose du droit de recourir
                  gratuitement à un médiateur de la
                  consommation compétent, dans les conditions
                  prévues par le Code de la consommation.

                </p>

                {hasMediator && (

                  <div className="mt-4">

                    <p className="font-bold">

                      {LEGAL.mediator.name}

                    </p>

                    <p>{LEGAL.mediator.address}</p>

                    <a
                      href={LEGAL.mediator.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >

                      Site du médiateur

                    </a>

                  </div>

                )}

              </section>

            </>

          ) : (

            <>

              {/* RESPONSABLE DU TRAITEMENT */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  1. Responsable du traitement

                </h3>

                <p>

                  Le responsable du traitement des données
                  personnelles liées au site est la société
                  {` ${LEGAL.companyName}`}, située au
                  {` ${LEGAL.address}, ${LEGAL.postalCode} ${LEGAL.city}`}.

                </p>

                <p className="mt-3">

                  Contact :{' '}

                  <a
                    href={`mailto:${LEGAL.email}`}
                    className={linkClass}
                  >

                    {LEGAL.email}

                  </a>

                </p>

              </section>

              {/* DONNÉES ET FINALITÉS */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  2. Données et finalités

                </h3>

                <p>

                  Le site permet de consulter la carte,
                  les horaires, les coordonnées du
                  restaurant et de préparer une simulation
                  de commande.

                </p>

                <p className="mt-3">

                  Aucun compte client ni paiement en ligne
                  n'est nécessaire pour utiliser le site.

                </p>

                <p className="mt-3">

                  Les données techniques nécessaires à
                  l'hébergement et à la sécurité du site
                  peuvent être traitées afin d'assurer
                  son bon fonctionnement.

                </p>

                <p className="mt-3">

                  Le traitement des données techniques
                  strictement nécessaires au fonctionnement
                  et à la sécurité du site repose sur
                  l'intérêt légitime de Devran Kebab à
                  assurer la disponibilité, la maintenance
                  et la protection de son site internet.

                </p>

              </section>

              {/* STOCKAGE LOCAL DU PANIER */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  3. Stockage local du panier

                </h3>

                <p>

                  Le panier, les quantités, le mode de
                  consommation et les éventuelles précisions
                  de commande sont conservés localement
                  dans votre navigateur.

                </p>

                <p className="mt-3">

                  Ces informations permettent de conserver
                  votre simulation de commande. Aucune
                  commande n'est automatiquement transmise
                  au restaurant.

                </p>

                <p className="mt-3">

                  Avec votre consentement, certaines
                  informations relatives aux produits
                  sélectionnés, aux quantités, au mode de
                  consommation et aux montants estimés
                  peuvent être transmises à Google Analytics
                  à des fins statistiques.

                </p>

                <p className="mt-3">

                  Les précisions personnelles et les textes
                  libres saisis dans le panier ne sont pas
                  inclus dans les événements statistiques
                  programmés.

                </p>

                <p className="mt-3">

                  Vous pouvez supprimer les informations
                  conservées localement en vidant votre
                  panier ou en effaçant les données du site
                  dans votre navigateur.

                </p>

                <p className="mt-3">

                  Ce stockage local est utilisé pour fournir
                  la fonctionnalité demandée par
                  l'utilisateur.

                </p>

              </section>

              {/* GOOGLE ANALYTICS */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  4. Google Analytics

                </h3>

                <p>

                  Avec votre consentement, nous utilisons
                  {` ${LEGAL.privacy.analyticsProvider}`} pour
                  mesurer la fréquentation du site,
                  comprendre les comportements de navigation
                  et améliorer son ergonomie.

                </p>

                <p className="mt-3">

                  Les informations statistiques collectées
                  peuvent notamment concerner :

                </p>

                <ul className="list-disc pl-5 mt-3 space-y-2">

                  <li>Consultations du site.</li>

                  <li>Sources de trafic.</li>

                  <li>Types d'appareils utilisés.</li>

                  <li>Localisation géographique approximative.</li>

                  <li>Clics sur les liens téléphoniques.</li>

                  <li>Interactions avec le panier.</li>

                  <li>Produits sélectionnés et quantités.</li>

                  <li>Montants estimés des paniers.</li>

                  <li>Mode de consommation sélectionné.</li>

                  <li>Clics vers les réseaux sociaux, les avis et les itinéraires.</li>

                </ul>

                <p className="mt-3">

                  Les montants des paniers correspondent
                  uniquement à des simulations et ne
                  constituent pas des transactions
                  commerciales réalisées en ligne.

                </p>

                <p className="mt-3">

                  Les textes libres et les précisions
                  personnelles saisies dans le panier
                  ne font pas partie des événements
                  statistiques programmés.

                </p>

                <p className="mt-3">

                  La base légale de cette mesure
                  d'audience est votre consentement,
                  que vous pouvez retirer à tout moment.

                </p>

                <p className="mt-3">

                  Les données événementielles associées
                  aux identifiants sont conservées pendant{' '}

                  <strong>

                    {LEGAL.privacy.analyticsEventRetention}

                  </strong>.

                </p>

                <p className="mt-3">

                  Les données utilisateur concernées par
                  les paramètres de conservation de
                  Google Analytics sont conservées pendant{' '}

                  <strong>

                    {LEGAL.privacy.analyticsUserRetention}

                  </strong>.

                </p>

                {!LEGAL.privacy.analyticsResetOnNewActivity && (

                  <p className="mt-3">

                    La durée de conservation des données
                    utilisateur n'est pas automatiquement
                    prolongée lors d'une nouvelle activité.

                  </p>

                )}

                <p className="mt-3">

                  Ces durées permettent notamment d'analyser
                  l'évolution annuelle de la fréquentation,
                  les tendances saisonnières et les
                  performances marketing du site.

                  Les rapports statistiques agrégés peuvent
                  rester disponibles au-delà de ces durées.

                </p>

                <a
                  href={LEGAL.privacy.googlePrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-block mt-3`}
                >

                  Politique de confidentialité de Google

                </a>

              </section>

              {/* GESTION DES COOKIES */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  5. Gestion des cookies

                </h3>

                <p>

                  Les statistiques sont activées uniquement
                  après votre acceptation. Votre refus
                  n'empêche pas l'utilisation du site.

                </p>

                <p className="mt-3">

                  Votre choix est conservé pendant
                  {` ${LEGAL.privacy.consentDuration}`}.
                  Vous pouvez modifier vos préférences
                  à tout moment.

                </p>

                <p className="mt-3">

                  Le retrait de votre consentement
                  interrompt les futures collectes
                  statistiques soumises à ce consentement.
                  Il ne remet pas en cause la licéité des
                  traitements effectués avant son retrait.

                </p>

                <button
                  type="button"
                  onClick={() => {

                    onClose();

                    openCookiePreferences();

                  }}
                  className="mt-4 bg-brand-red text-white px-5 py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity"
                >

                  Modifier mes préférences

                </button>

              </section>

              {/* SERVICES EXTERNES */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  6. Services externes

                </h3>

                <p>

                  Le site contient des liens vers Google
                  Maps, Google Avis et Instagram.

                  Lorsque vous utilisez ces services,
                  leurs propres politiques de confidentialité
                  s'appliquent.

                </p>

                <p className="mt-3">

                  La carte Google Maps intégrée est chargée
                  uniquement lorsque vous demandez son
                  affichage.

                  Ce chargement peut entraîner la
                  transmission de données techniques
                  à Google.

                </p>

              </section>

              {/* DESTINATAIRES ET TRANSFERTS */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  7. Destinataires et transferts

                </h3>

                <p>

                  Les prestataires techniques du site,
                  notamment Vercel pour l'hébergement
                  et Google pour la mesure d'audience,
                  peuvent traiter certaines données
                  nécessaires à leurs services.

                </p>

                <p className="mt-3">

                  Les personnes habilitées au sein de
                  Devran Kebab peuvent consulter les
                  statistiques nécessaires à la gestion
                  et à l'amélioration du site.

                </p>

                <p className="mt-3">

                  Ces traitements peuvent impliquer
                  des transferts de données en dehors
                  de l'Union européenne.

                </p>

                <p className="mt-3">

                  Ces transferts sont soumis aux exigences
                  du RGPD relatives à la protection des
                  données personnelles.

                  Vous pouvez nous contacter pour obtenir
                  des informations complémentaires sur
                  les garanties applicables.

                </p>

                <a
                  href="https://vercel.com/legal/privacy-notice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-block mt-3`}
                >

                  Politique de confidentialité de Vercel

                </a>

              </section>

              {/* DROITS DES UTILISATEURS */}

              <section className={sectionClass}>

                <h3 className={headingClass}>

                  8. Vos droits

                </h3>

                <p>

                  Conformément au RGPD, vous pouvez
                  exercer, selon les conditions applicables,
                  vos droits d'accès, de rectification,
                  d'effacement, de limitation, d'opposition
                  et de portabilité de vos données.

                </p>

                <p className="mt-3">

                  Vous pouvez également retirer votre
                  consentement à tout moment.

                </p>

                <p className="mt-3">

                  Pour exercer vos droits, contactez-nous :

                </p>

                <a
                  href={`mailto:${LEGAL.email}`}
                  className={`${linkClass} inline-block mt-2`}
                >

                  {LEGAL.email}

                </a>

                <p className="mt-4">

                  Vous pouvez également introduire une
                  réclamation auprès de la Commission
                  nationale de l'informatique et des
                  libertés (CNIL).

                </p>

                <a
                  href={LEGAL.privacy.cnilUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-block mt-2`}
                >

                  www.cnil.fr

                </a>

              </section>

            </>

          )}

          {/* DATE DE MISE À JOUR */}

          <p className="text-xs text-gray-400">

            Dernière mise à jour : {LEGAL.lastUpdated}

          </p>

        </div>

        {/* BOUTON DE FERMETURE */}

        <div className="border-t border-gray-100 bg-white p-4 md:p-5 shrink-0">

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-brand-black text-white rounded-xl py-4 font-bold text-sm hover:bg-brand-red transition-colors"
          >

            Fermer

          </button>

        </div>

      </div>

    </dialog>

  );

};

export default LegalModal;
