import React from 'react';
import { ArrowRight } from 'lucide-react';
import { type CanonicalRoute, COMPANY, ROUTE_META } from '../data/site';
import { navigateFromLink, PageHero, ClosingCTA, DIFFERENTIATORS } from '../components/page-shared';
import { trackEvent } from '../lib/analytics';
import { OptimizedImage } from '../components/OptimizedImage';

const AboutPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <PageHero
      className="page-hero-about"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'À propos' }]}
      eyebrow={`Entreprise · ${COMPANY.addressLocality}`}
      title={ROUTE_META['/a-propos/'].h1}
      lead="RIAS Concept accompagne les usines et les entrepôts dans le marquage au sol, la signalétique et la préparation des plans de circulation."
      image={{
        src: '/images/facade-site-industriel-contemporain.webp',
        srcSet:
          '/images/facade-site-industriel-contemporain-640.webp 640w, /images/facade-site-industriel-contemporain-960.webp 960w, /images/facade-site-industriel-contemporain.webp 1376w',
        width: 1376,
        height: 768,
        alt: 'Façade architecturale d’un site industriel contemporain au crépuscule',
        objectPosition: 'object-[70%_center]',
      }}
      actions={
        <a
          href="/contact/"
          onClick={(e) => {
            trackEvent('cta_click', { cta_name: 'apropos_hero_contact', placement: 'page_hero' });
            navigateFromLink(e, '/contact/', onNavigate);
          }}
          className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-copper px-5 py-3 text-center text-sm font-bold leading-snug text-midnight-deep transition-colors hover:bg-copper-soft sm:whitespace-nowrap sm:px-6"
        >
          Échanger avec nous
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      }
      bottomRail={
        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-paper/14 py-5 sm:grid-cols-3 sm:gap-x-8">
          <div>
            <dt className="text-[11px] font-medium text-on-dark-muted/75">Structure juridique</dt>
            <dd className="mt-1 font-display text-sm font-semibold text-paper sm:text-[15px]">
              {COMPANY.legalForm}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-on-dark-muted/75">Création</dt>
            <dd className="mt-1 tabular-nums font-display text-sm font-semibold text-paper sm:text-[15px]">
              {COMPANY.foundedYear}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-on-dark-muted/75">Implantation</dt>
            <dd className="mt-1 font-display text-sm font-semibold text-paper sm:text-[15px]">
              {COMPANY.addressLocality}
            </dd>
          </div>
        </dl>
      }
    />

    <section className="bg-paper-pure py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="space-y-6 text-base leading-[1.75] text-ink-secondary lg:col-span-7">
          <p className="editorial-eyebrow text-terracotta-deep">Positionnement</p>
          <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.03em] text-midnight">
            Des repères clairs pour les sites industriels et logistiques
          </h2>
          <p>
            Créée en {COMPANY.foundedYear}, {COMPANY.brandName} est une entreprise marocaine basée à
            Casablanca. Son activité associe l’organisation des circulations, le marquage au sol et
            la signalétique pour les environnements professionnels. Ces interventions sont pensées
            comme des composantes d’un même sujet : rendre les espaces, les parcours et les
            informations plus faciles à comprendre sur le site.
          </p>
          <p>
            Basée à Casablanca, {COMPANY.brandName} intervient autour de trois leviers
            complémentaires : le{' '}
            <a
              href="/marquage-au-sol-industriel/"
              onClick={(e) => navigateFromLink(e, '/marquage-au-sol-industriel/', onNavigate)}
              className="font-semibold text-terracotta underline decoration-terracotta/45 underline-offset-4 transition-colors hover:text-midnight"
            >
              marquage au sol industriel
            </a>
            , la{' '}
            <a
              href="/signaletique-industrielle/"
              onClick={(e) => navigateFromLink(e, '/signaletique-industrielle/', onNavigate)}
              className="font-semibold text-terracotta underline decoration-terracotta/45 underline-offset-4 transition-colors hover:text-midnight"
            >
              signalétique professionnelle
            </a>{' '}
            et la conception de{' '}
            <a
              href="/plans-circulation-industrielle/"
              onClick={(e) => navigateFromLink(e, '/plans-circulation-industrielle/', onNavigate)}
              className="font-semibold text-terracotta underline decoration-terracotta/45 underline-offset-4 transition-colors hover:text-midnight"
            >
              plans de circulation
            </a>
            .
          </p>
          <p>
            L’organisation se construit à partir des usages du site : circulation des piétons et des
            engins, accès aux quais, zones de stockage, postes de travail et espaces réservés. Les
            solutions visuelles doivent traduire les choix retenus avec l’exploitant.
          </p>
          <p>
            Le périmètre est défini avec les interlocuteurs concernés. Les plans disponibles, les
            contraintes d’accès, les supports et les validations attendues sont examinés avant de
            préciser les documents remis et les interventions à réaliser.
          </p>
          <div className="pt-3">
            <OptimizedImage
              asset={{
                src: '/images/etude-organisation-flux-industriels.webp',
                srcSet:
                  '/images/etude-organisation-flux-industriels-640.webp 640w, /images/etude-organisation-flux-industriels-960.webp 960w, /images/etude-organisation-flux-industriels.webp 1200w',
                width: 1200,
                height: 670,
                alt: 'Illustration d’étude d’organisation des flux et des circulations en milieu industriel',
                caption:
                  'Illustration de cadrage des flux et des principes d’organisation visuelle',
                isIllustration: true,
              }}
              showCaption
              aspectClass="aspect-[16/9]"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </div>
        </div>

        <aside className="h-fit rounded-[6px] border border-midnight/12 bg-paper p-5 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="editorial-eyebrow text-terracotta-deep">
            Informations d’entreprise publiées
          </h2>
          <dl className="mt-6 divide-y divide-midnight/10 text-sm">
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-ink-muted">Dénomination</dt>
              <dd className="font-semibold text-midnight sm:text-right">
                {COMPANY.brandName} {COMPANY.legalForm}
              </dd>
            </div>
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-ink-muted">Création</dt>
              <dd className="tabular-nums font-semibold text-midnight">{COMPANY.foundedYear}</dd>
            </div>
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-ink-muted">RC</dt>
              <dd className="tabular-nums font-semibold text-midnight">{COMPANY.rc}</dd>
            </div>
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-ink-muted">ICE</dt>
              <dd className="tabular-nums font-semibold text-midnight">{COMPANY.ice}</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-ink-muted">Zone d’action prioritaire</dt>
              <dd className="mt-1.5 font-medium leading-relaxed text-midnight">
                {COMPANY.serviceArea}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>

    <section className="bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="editorial-eyebrow text-terracotta-deep">Trois expertises complémentaires</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-midnight">
            Du diagnostic des flux à leur matérialisation sur le site
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-[1.75] text-ink-secondary">
            Selon le besoin exprimé, le projet peut porter sur une seule expertise ou associer
            plusieurs volets. Le périmètre, les documents attendus et les validations sont précisés
            avec les interlocuteurs du site.
          </p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          <article className="flex flex-col rounded-[6px] border border-midnight/12 bg-paper-pure p-6 sm:p-7">
            <span className="tabular-nums text-xs font-semibold text-terracotta">01 · Étude</span>
            <h3 className="mt-3 font-display text-lg font-bold text-midnight">
              Plans de circulation industrielle
            </h3>
            <p className="mt-3 flex-1 text-sm leading-[1.7] text-ink-secondary">
              Représenter les accès, parcours piétons et engins, intersections et zones d’activité à
              partir des informations disponibles sur le site.
            </p>
            <a
              href="/plans-circulation-industrielle/"
              onClick={(e) => navigateFromLink(e, '/plans-circulation-industrielle/', onNavigate)}
              className="mt-5 inline-flex min-h-10 items-center gap-2 border-t border-midnight/10 pt-4 text-sm font-semibold text-terracotta transition-colors hover:text-midnight"
            >
              Découvrir les plans de circulation{' '}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
          <article className="flex flex-col rounded-[6px] border border-midnight/12 bg-paper-pure p-6 sm:p-7">
            <span className="tabular-nums text-xs font-semibold text-terracotta">
              02 · Marquage
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-midnight">
              Marquage au sol industriel
            </h3>
            <p className="mt-3 flex-1 text-sm leading-[1.7] text-ink-secondary">
              Matérialiser les parcours, zones et emplacements définis pour les usages de l’usine,
              de l’atelier ou de l’entrepôt.
            </p>
            <a
              href="/marquage-au-sol-industriel/"
              onClick={(e) => navigateFromLink(e, '/marquage-au-sol-industriel/', onNavigate)}
              className="mt-5 inline-flex min-h-10 items-center gap-2 border-t border-midnight/10 pt-4 text-sm font-semibold text-terracotta transition-colors hover:text-midnight"
            >
              Découvrir le marquage au sol <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
          <article className="flex flex-col rounded-[6px] border border-midnight/12 bg-paper-pure p-6 sm:p-7">
            <span className="tabular-nums text-xs font-semibold text-terracotta">
              03 · Signalétique
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-midnight">
              Signalétique industrielle
            </h3>
            <p className="mt-3 flex-1 text-sm leading-[1.7] text-ink-secondary">
              Identifier les espaces et faciliter l’orientation grâce aux informations et panneaux
              définis selon les besoins du site.
            </p>
            <a
              href="/signaletique-industrielle/"
              onClick={(e) => navigateFromLink(e, '/signaletique-industrielle/', onNavigate)}
              className="mt-5 inline-flex min-h-10 items-center gap-2 border-t border-midnight/10 pt-4 text-sm font-semibold text-terracotta transition-colors hover:text-midnight"
            >
              Découvrir la signalétique <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        </div>
        <div className="mt-8 rounded-[6px] border border-midnight/12 bg-paper-pure px-5 py-4 sm:px-6">
          <p className="text-sm leading-[1.7] text-ink-secondary">
            <strong className="text-midnight">Implantation :</strong> RIAS Concept est basée à{' '}
            {COMPANY.addressLocality}. La zone prioritaire annoncée est {COMPANY.serviceArea}. Les
            demandes hors de cette zone sont examinées selon leur localisation et leur périmètre.
            Consultez nos{' '}
            <a
              href="/secteurs/"
              onClick={(e) => navigateFromLink(e, '/secteurs/', onNavigate)}
              className="font-semibold text-midnight underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta"
            >
              secteurs d’intervention
            </a>{' '}
            ou nos{' '}
            <a
              href="/ressources/"
              onClick={(e) => navigateFromLink(e, '/ressources/', onNavigate)}
              className="font-semibold text-midnight underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta"
            >
              guides pratiques
            </a>{' '}
            pour préparer votre projet.
          </p>
        </div>
      </div>
    </section>

    <section className="bg-mineral py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <p className="editorial-eyebrow text-terracotta-deep">Pourquoi RIAS Concept</p>
            <h2 className="mt-4 font-display text-[clamp(1.65rem,2.4vw,2.2rem)] font-bold leading-[1.14] tracking-[-0.03em] text-midnight">
              Une démarche pragmatique, adaptée aux contraintes industrielles.
            </h2>
            <a
              href="/methodologie/"
              onClick={(e) => navigateFromLink(e, '/methodologie/', onNavigate)}
              className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-terracotta transition-colors hover:text-midnight"
            >
              Notre méthodologie d’intervention
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[6px] border border-midnight/12 bg-midnight/12 sm:grid-cols-2 lg:col-span-8">
            {DIFFERENTIATORS.map((item) => (
              <div key={item.number} className="flex flex-col bg-paper-pure p-5 sm:p-8">
                <span className="tabular-nums font-display text-sm font-bold text-terracotta">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-midnight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <ClosingCTA onNavigate={onNavigate} ctaName="apropos_closing" />
  </>
);

export default AboutPage;
