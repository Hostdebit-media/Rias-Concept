import React from 'react';
import { type CanonicalRoute, COMPANY } from '../data/site';
import { PageHero } from '../components/page-shared';

const LegalPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <PageHero
      compact
      maxWidthClass="max-w-4xl"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Mentions légales' }]}
      eyebrow="Informations réglementaires"
      title="Mentions légales"
    />

    <section className="bg-[#F6F6F3] py-14 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="divide-y divide-[#0F2233]/10 rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] px-5 py-2 text-sm leading-relaxed text-[#3B4954] sm:px-10 sm:py-4">
          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              1. Éditeur du site
            </h2>
            <p className="mt-2.5">
              Le présent site est édité par{' '}
              <strong>
                {COMPANY.brandName} {COMPANY.legalForm}
              </strong>
              , société au capital de {COMPANY.shareCapital}, créée en {COMPANY.foundedYear}.
            </p>
            <ul className="mt-3 space-y-1.5">
              <li>
                Registre de Commerce (RC) :{' '}
                <span className="tabular-nums font-medium text-[#0F2233]">{COMPANY.rc}</span>
              </li>
              <li>
                Identifiant Commun de l’Entreprise (ICE) :{' '}
                <span className="tabular-nums font-medium text-[#0F2233]">{COMPANY.ice}</span>
              </li>
              <li>Siège social : {COMPANY.address}</li>
              <li>Directeur de la publication : {COMPANY.publicationDirector}</li>
            </ul>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">2. Contact</h2>
            <p className="mt-2.5">
              E-mail :{' '}
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]"
              >
                {COMPANY.email}
              </a>
              <br />
              Téléphone :{' '}
              <a
                href={COMPANY.phoneHref}
                className="tabular-nums font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]"
              >
                {COMPANY.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">3. Hébergement</h2>
            <p className="mt-2.5">
              Hébergeur : {COMPANY.hostingProvider}
              <br />
              Adresse : {COMPANY.hostingAddress}
              <br />
              Site :{' '}
              <a
                href={COMPANY.hostingWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]"
              >
                {COMPANY.hostingWebsite}
              </a>
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              4. Propriété intellectuelle
            </h2>
            <p className="mt-2.5">
              L’ensemble des textes, éléments graphiques et contenus du site relève du droit de la
              propriété intellectuelle.
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">5. Objet du site</h2>
            <p className="mt-2.5">
              Le site présente les activités et expertises de {COMPANY.brandName} :{' '}
              {COMPANY.descriptionFr}
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default LegalPage;
