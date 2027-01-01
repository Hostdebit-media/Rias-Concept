import React from 'react';
import { type CanonicalRoute, COMPANY } from '../data/site';
import { navigateFromLink, PageHero } from '../components/page-shared';

const PrivacyPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <PageHero
      compact
      maxWidthClass="max-w-4xl"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Politique de confidentialité' }]}
      eyebrow="Protection des données"
      title="Politique de confidentialité"
      lead="Informations sur les données utilisées lors de votre navigation et lorsque vous contactez RIAS Concept."
    />

    <section className="bg-[#F6F6F3] py-14 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="divide-y divide-[#0F2233]/10 rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] px-5 py-2 text-sm leading-relaxed text-[#3B4954] sm:px-10 sm:py-4">
          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              1. Responsable du traitement
            </h2>
            <p className="mt-2.5">
              Le responsable du traitement des données collectées via ce site est{' '}
              <strong>
                {COMPANY.brandName} {COMPANY.legalForm}
              </strong>
              , {COMPANY.address}. Pour toute question ou demande relative à vos données, vous
              pouvez écrire à{' '}
              <a
                href={`mailto:${COMPANY.email}`}
                className="break-all font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]"
              >
                {COMPANY.email}
              </a>
              .
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              2. Données concernées et finalités
            </h2>
            <p className="mt-2.5">
              Les données saisies dans le formulaire peuvent comprendre votre nom, société,
              fonction, adresse e-mail, téléphone, ville, service demandé et message. Elles sont
              utilisées pour recevoir, comprendre et traiter votre demande commerciale ou technique,
              puis assurer le suivi de l’échange.
            </p>
            <p className="mt-3">
              Les données techniques nécessaires au fonctionnement, à la sécurité et à la prévention
              des envois automatisés peuvent également être traitées par les services d’hébergement
              et de protection du site. La mesure d’audience via Google Tag Manager n’est déclenchée
              qu’après votre choix d’acceptation dans le mécanisme de consentement affiché sur le
              site.
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              3. Caractère des informations demandées
            </h2>
            <p className="mt-2.5">
              Les champs nécessaires au traitement d’une demande sont signalés dans le formulaire.
              Les informations complémentaires sur le site, les dimensions ou les flux sont
              facultatives au premier contact et peuvent être précisées ultérieurement. Évitez de
              transmettre des données personnelles sensibles ou des informations confidentielles qui
              ne seraient pas nécessaires à l’étude de votre demande.
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              4. Destinataires et prestataires techniques
            </h2>
            <p className="mt-2.5">
              Lorsque l’envoi automatique du formulaire est activé, les informations sont transmises
              par le Worker à Resend, prestataire d’acheminement des e-mails, puis à l’adresse de
              réception configurée par {COMPANY.brandName}. Cloudflare fournit l’hébergement et les
              services techniques associés, notamment la vérification anti-robot Turnstile. Google
              Tag Manager intervient pour la mesure d’audience uniquement après le consentement
              prévu par le site.
            </p>
            <p className="mt-3">
              Les messages peuvent ensuite être conservés dans les boîtes de réception et outils de
              messagerie des destinataires. Les accès doivent être limités aux personnes qui en ont
              besoin pour traiter la demande.
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              5. Conservation des données
            </h2>
            <p className="mt-2.5">
              Le site ne conserve pas de copie des formulaires dans une base de demandes. Les
              messages transmis peuvent toutefois rester dans les systèmes de messagerie de RIAS
              Concept et de ses destinataires. RIAS Concept doit définir, documenter et appliquer
              une durée de conservation adaptée à la finalité de chaque traitement, puis supprimer
              ou archiver les informations conformément à ses obligations. Les durées techniques des
              prestataires dépendent de leurs services et paramètres contractuels.
            </p>
            <p className="mt-3">
              Aucune durée chiffrée n’est annoncée ici tant que les règles internes de conservation
              et les paramètres des prestataires n’ont pas été confirmés.
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              6. Cookies et mesure d’audience
            </h2>
            <p className="mt-2.5">
              Les traceurs ou stockages strictement nécessaires au fonctionnement et à la
              mémorisation de votre choix peuvent être utilisés selon la configuration du site. La
              mesure d’audience via Google Tag Manager est conditionnée à votre acceptation. Vous
              pouvez modifier votre choix à l’aide du mécanisme de gestion du consentement lorsqu’il
              est proposé sur le site, ou agir sur les paramètres de votre navigateur.
            </p>
            <p className="mt-3">
              Les catégories exactes de traceurs, leurs durées de vie et les éventuels transferts
              associés doivent être vérifiés dans la configuration effectivement publiée des outils
              avant toute mise à jour détaillée de cet inventaire.
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              7. Vos droits et contact
            </h2>
            <p className="mt-2.5">
              Dans le cadre de la loi marocaine n° 09-08 relative à la protection des personnes
              physiques à l’égard du traitement des données à caractère personnel, vous pouvez
              adresser à RIAS Concept une demande d’accès, de rectification ou d’opposition, selon
              les conditions prévues par la réglementation applicable, à l’adresse{' '}
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]"
              >
                {COMPANY.email}
              </a>
              . Vous pouvez également utiliser le{' '}
              <a
                href="/contact/"
                onClick={(e) => navigateFromLink(e, '/contact/', onNavigate)}
                className="font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]"
              >
                formulaire de contact
              </a>
              .
            </p>
            <p className="mt-3">
              Pour en savoir plus sur les démarches et formalités applicables au Maroc, consultez
              les informations officielles de la Commission Nationale de contrôle de la protection
              des Données à caractère Personnel (CNDP).
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              8. Mise à jour de cette politique
            </h2>
            <p className="mt-2.5">
              Cette page peut être mise à jour lorsque les traitements, les prestataires ou les
              obligations applicables évoluent. La version publiée sur ce site constitue la version
              de référence.
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default PrivacyPage;
