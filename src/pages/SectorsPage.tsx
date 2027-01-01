import React from 'react';
import { ArrowRight } from 'lucide-react';
import { type CanonicalRoute, IMAGES, ROUTE_META, SECTORS, SECTORS_FAQS } from '../data/site';
import {
  navigateFromLink,
  PageHero,
  AccordionList,
  ClosingCTA,
  RelatedServices,
  EditorialImg,
} from '../components/page-shared';
import { trackEvent } from '../lib/analytics';

const SectorsPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <PageHero
      className="page-hero-sectors"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Secteurs' }]}
      eyebrow={`Environnements ciblés · ${SECTORS.length} secteurs`}
      title={ROUTE_META['/secteurs/'].h1}
      lead="Les besoins d’une usine, d’un entrepôt ou d’un site technique ne se ressemblent pas. RIAS Concept adapte l’étude des flux, le marquage au sol et la signalétique aux activités, aux zones et aux contraintes d’exploitation propres à chaque environnement."
      image={{
        src: IMAGES.secteurs.src,
        srcSet: IMAGES.secteurs.srcSet,
        alt: IMAGES.secteurs.alt,
        width: IMAGES.secteurs.width,
        height: IMAGES.secteurs.height,
        objectPosition: 'object-[68%_center]',
      }}
      actions={
        <a
          href="/contact/"
          onClick={(e) => {
            trackEvent('cta_click', { cta_name: 'secteurs_hero_contact', placement: 'page_hero' });
            navigateFromLink(e, '/contact/', onNavigate);
          }}
          className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-bold leading-snug text-[#0A1824] transition-colors hover:bg-[#E9A274] sm:whitespace-nowrap sm:px-6"
        >
          Présenter votre secteur
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      }
      bottomRail={
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#F6F6F3]/14 py-4 text-xs text-[#CBD4DC]">
          {SECTORS.map((sector) => (
            <span key={sector.number} className="inline-flex items-baseline gap-1.5">
              <span className="tabular-nums font-['Manrope'] font-bold text-[#E9A274]">
                {sector.number}
              </span>
              <span>{sector.title}</span>
            </span>
          ))}
        </div>
      }
    />

    <section className="bg-[#FFFFFF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-9 max-w-3xl sm:mb-12">
          <p className="editorial-eyebrow text-[#B84A14]">Lecture par environnement</p>
          <h2 className="mt-3 font-['Manrope'] text-[clamp(1.7rem,2.6vw,2.25rem)] font-bold leading-tight tracking-[-0.03em] text-[#0F2233]">
            Partir des usages réels du site
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-[#3B4954] sm:text-base">
            Les exemples ci-dessous décrivent des sujets à examiner, pas des solutions standard
            imposées. Le choix des prestations et des repères dépend des plans disponibles, des flux
            observés ou décrits, des supports, des règles internes et des validations des
            responsables du site.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SECTORS.map((sector) => (
            <article
              key={sector.number}
              className="group flex flex-col overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#F6F6F3] transition-colors duration-200 hover:border-[#B84A14]/48"
            >
              <figure className="relative m-0 aspect-[16/9] w-full overflow-hidden border-b border-[#0F2233]/10 bg-[#0F2233]">
                <EditorialImg
                  asset={sector.image}
                  sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                />
              </figure>
              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14]">
                  {sector.number}
                </span>
                <h3 className="mt-2.5 font-['Manrope'] text-xl font-bold leading-snug tracking-[-0.02em] text-[#0F2233]">
                  {sector.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#52616C]">{sector.env}</p>
                <p className="mt-4 text-sm font-semibold leading-relaxed text-[#0F2233]">
                  {sector.shortDesc}
                </p>
                <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-[#3B4954]">{sector.needs}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-[#52616C]">
          Visuels d’illustration représentatifs des environnements industriels — hors photographies
          de chantiers livrés.
        </p>
      </div>
    </section>

    <section className="bg-[#F6F6F3] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="editorial-eyebrow text-[#B84A14]">Cadrage du projet</p>
          <h2 className="mt-3 font-['Manrope'] text-[clamp(1.65rem,2.4vw,2.1rem)] font-bold leading-tight tracking-[-0.03em] text-[#0F2233]">
            Les paramètres qui orientent la réponse
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-[#3B4954]">
            Le secteur donne un contexte. La configuration et les contraintes propres à votre
            établissement déterminent le périmètre à étudier avec vos équipes.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="border-t border-[#0F2233]/20 pt-4">
            <h3 className="font-['Manrope'] text-base font-bold text-[#0F2233]">
              Activité et flux
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3B4954]">
              Production, réception, expédition, stockage, visiteurs, transporteurs et déplacements
              internes.
            </p>
          </div>
          <div className="border-t border-[#0F2233]/20 pt-4">
            <h3 className="font-['Manrope'] text-base font-bold text-[#0F2233]">
              Zones et supports
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3B4954]">
              Ateliers, quais, accès, sols, revêtements, espaces techniques et emplacements
              concernés.
            </p>
          </div>
          <div className="border-t border-[#0F2233]/20 pt-4">
            <h3 className="font-['Manrope'] text-base font-bold text-[#0F2233]">
              Règles et contraintes
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3B4954]">
              Consignes internes, exigences QHSE, coactivité, nettoyage, accès et continuité
              d’exploitation.
            </p>
          </div>
          <div className="border-t border-[#0F2233]/20 pt-4">
            <h3 className="font-['Manrope'] text-base font-bold text-[#0F2233]">
              Périmètre et validation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3B4954]">
              Prestations souhaitées, documents disponibles, interlocuteurs et décisions à valider
              avec le client.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="editorial-eyebrow text-[#B84A14]">Questions fréquentes</p>
        <h2 className="mt-3 font-['Manrope'] text-[clamp(1.65rem,2.4vw,2.2rem)] font-bold leading-tight tracking-[-0.03em] text-[#0F2233]">
          Des réponses selon votre environnement
        </h2>
        <div className="mt-7">
          <AccordionList items={SECTORS_FAQS} idPrefix="sectors-faq" />
        </div>
        <p className="mt-8 border-t border-[#0F2233]/10 pt-5 text-sm leading-relaxed text-[#3B4954]">
          Pour préparer votre cadrage terrain, consultez nos{' '}
          <a
            href="/ressources/"
            onClick={(e) => navigateFromLink(e, '/ressources/', onNavigate)}
            className="font-semibold text-[#0F2233] underline decoration-[#B84A14]/60 underline-offset-4 hover:text-[#B84A14]"
          >
            guides pratiques d’organisation industrielle
          </a>
          , la{' '}
          <a
            href="/faq/"
            onClick={(e) => navigateFromLink(e, '/faq/', onNavigate)}
            className="font-semibold text-[#0F2233] underline decoration-[#B84A14]/60 underline-offset-4 hover:text-[#B84A14]"
          >
            FAQ dédiée
          </a>{' '}
          ou la page{' '}
          <a
            href="/a-propos/"
            onClick={(e) => navigateFromLink(e, '/a-propos/', onNavigate)}
            className="font-semibold text-[#0F2233] underline decoration-[#B84A14]/60 underline-offset-4 hover:text-[#B84A14]"
          >
            À propos de RIAS Concept
          </a>
          .
        </p>
      </div>
    </section>

    <RelatedServices
      onNavigate={onNavigate}
      heading="Trois expertises complémentaires selon votre projet"
    />
    <ClosingCTA onNavigate={onNavigate} ctaName="secteurs_closing" />
  </>
);

export default SectorsPage;
