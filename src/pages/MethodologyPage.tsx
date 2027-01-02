import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  type CanonicalRoute,
  IMAGES,
  METHODOLOGY_FAQS,
  METHODOLOGY_STEPS,
  ROUTE_META,
} from '../data/site';
import {
  navigateFromLink,
  PageHero,
  AccordionList,
  ClosingCTA,
  RelatedServices,
} from '../components/page-shared';
import { trackEvent } from '../lib/analytics';
import { OptimizedImage } from '../components/OptimizedImage';

const MethodologyPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <PageHero
      className="page-hero-methodology"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Méthodologie' }]}
      eyebrow="Méthodologie d’intervention"
      title={ROUTE_META['/methodologie/'].h1}
      lead="De la première analyse aux vérifications de clôture, RIAS Concept structure chaque projet selon les usages du site, les contraintes d’exploitation et les validations des équipes concernées."
      image={{
        src: IMAGES.methodo.src,
        srcSet: IMAGES.methodo.srcSet,
        alt: IMAGES.methodo.alt,
        width: IMAGES.methodo.width,
        height: IMAGES.methodo.height,
        objectPosition: 'object-[68%_center]',
      }}
      actions={
        <a
          href="/contact/"
          onClick={(e) => {
            trackEvent('cta_click', { cta_name: 'methodo_hero_contact', placement: 'page_hero' });
            navigateFromLink(e, '/contact/', onNavigate);
          }}
          className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-control bg-copper px-5 py-3 text-center text-sm font-bold leading-snug text-midnight-deep transition-colors hover:bg-copper-soft sm:whitespace-nowrap sm:px-6"
        >
          Présenter votre site
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      }
      bottomRail={
        <nav
          aria-label="Étapes de la méthodologie"
          className="grid grid-cols-2 border-t border-paper/14 sm:grid-cols-4"
        >
          {METHODOLOGY_STEPS.map((item) => (
            <a
              key={item.step}
              href={`#etape-${item.step}`}
              className="group flex items-baseline gap-2 border-paper/12 px-2 py-3.5 text-sm transition-colors hover:text-copper-soft odd:border-r odd:pr-3 even:pl-3 [&:nth-child(-n+2)]:border-b sm:gap-2.5 sm:border-b-0 sm:border-l sm:px-4 sm:py-4 sm:first:border-l-0 sm:odd:border-r-0"
            >
              <span className="tabular-nums font-display text-xs font-bold text-copper-soft">
                {item.step}
              </span>
              <span className="font-semibold text-paper transition-colors group-hover:text-copper-soft">
                {item.title}
              </span>
            </a>
          ))}
        </nav>
      }
    />

    <section className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="editorial-eyebrow text-terracotta">Déroulé en quatre phases</p>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,2.6vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.03em] text-midnight">
            Du relevé initial à la validation sur le terrain.
          </h2>
        </div>

        <div className="mt-10">
          <OptimizedImage
            asset={{
              src: '/images/guide-separer-flux-pietons-engins-maroc.webp',
              srcSet:
                '/images/guide-separer-flux-pietons-engins-maroc-640.webp 640w, /images/guide-separer-flux-pietons-engins-maroc-960.webp 960w, /images/guide-separer-flux-pietons-engins-maroc.webp 1376w',
              width: 1376,
              height: 768,
              alt: 'Illustration d’un cheminement piéton protégé par des barrières avec traversée matérialisée, séparé de la voie engins en entrepôt',
              caption:
                'Illustration d’une organisation lisible des déplacements sur site industriel',
              isIllustration: true,
            }}
            showCaption
            aspectClass="aspect-[16/9] sm:aspect-[21/9]"
            sizes="(min-width: 1280px) 1216px, 100vw"
          />
        </div>

        <div className="mt-12 divide-y divide-midnight/12 border-y border-midnight/12">
          {METHODOLOGY_STEPS.map((item) => (
            <article
              id={`etape-${item.step}`}
              key={item.step}
              className="scroll-mt-24 grid gap-6 py-10 sm:gap-8 sm:py-12 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <span className="tabular-nums font-display text-3xl font-bold text-terracotta">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-midnight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
              </div>
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                  Points clés de cette étape
                </p>
                <ul className="mt-4 divide-y divide-midnight/10 border-t border-midnight/10 text-sm leading-relaxed text-ink-secondary">
                  {item.details.map((detail, idx) => (
                    <li key={detail} className="flex items-baseline gap-4 py-3.5">
                      <span className="tabular-nums shrink-0 font-display text-xs font-bold text-terracotta">
                        0{idx + 1}
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-8 rounded-card border border-midnight/12 bg-paper-pure p-5 sm:grid-cols-2 sm:p-8">
          <div>
            <h3 className="font-display text-base font-bold text-midnight">
              Éléments utiles au cadrage
            </h3>
            <ul className="mt-4 divide-y divide-midnight/10 border-t border-midnight/10 text-sm leading-relaxed text-ink-secondary">
              <li className="py-2.5">Type de site, activité et localisation.</li>
              <li className="py-2.5">Zones concernées et objectifs du projet.</li>
              <li className="py-2.5">Plans, croquis ou photos disponibles.</li>
              <li className="py-2.5 pb-0">Flux, contraintes d’accès et périodes d’activité.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-midnight">
              Ce qui est précisé dans la proposition
            </h3>
            <ul className="mt-4 divide-y divide-midnight/10 border-t border-midnight/10 text-sm leading-relaxed text-ink-secondary">
              <li className="py-2.5">Prestations et zones incluses.</li>
              <li className="py-2.5">Documents et niveau de détail attendus.</li>
              <li className="py-2.5">Hypothèses, prérequis et validations client.</li>
              <li className="py-2.5 pb-0">Phasage et calendrier à convenir.</li>
            </ul>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-ink-muted">
          Une visite, des relevés, des plans détaillés ou des contrôles spécifiques ne sont pas
          présumés inclus : leur nécessité et leur périmètre sont confirmés avec le client.
        </p>
      </div>
    </section>

    <section className="bg-paper-pure py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="editorial-eyebrow text-terracotta">Questions fréquentes</p>
        <h2 className="mt-3 font-display text-[clamp(1.65rem,2.4vw,2.2rem)] font-bold leading-tight tracking-[-0.03em] text-midnight">
          Préparer et conduire un projet industriel
        </h2>
        <div className="mt-7">
          <AccordionList items={METHODOLOGY_FAQS} idPrefix="methodology-faq" />
        </div>
        <p className="mt-8 border-t border-midnight/10 pt-5 text-sm leading-relaxed text-ink-secondary">
          Pour approfondir chaque phase avant une demande d’étude, parcourez nos{' '}
          <a
            href="/ressources/"
            onClick={(e) => navigateFromLink(e, '/ressources/', onNavigate)}
            className="font-semibold text-midnight underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta"
          >
            guides pratiques (allées, flux, signalétique et devis)
          </a>
          , les{' '}
          <a
            href="/secteurs/"
            onClick={(e) => navigateFromLink(e, '/secteurs/', onNavigate)}
            className="font-semibold text-midnight underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta"
          >
            environnements accompagnés
          </a>{' '}
          et la{' '}
          <a
            href="/faq/"
            onClick={(e) => navigateFromLink(e, '/faq/', onNavigate)}
            className="font-semibold text-midnight underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta"
          >
            FAQ organisation industrielle
          </a>
          .
        </p>
      </div>
    </section>
    <RelatedServices
      onNavigate={onNavigate}
      heading="Les expertises mises en œuvre par cette méthode"
    />
    <ClosingCTA onNavigate={onNavigate} ctaName="methodo_closing" />
  </>
);

export default MethodologyPage;
