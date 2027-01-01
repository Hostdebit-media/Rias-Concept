import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Map,
  MessageCircle,
  Phone,
  ScanLine,
  Wrench,
} from 'lucide-react';
import {
  type CanonicalRoute,
  type ServiceDetail,
  COMPANY,
  GUIDES,
  SECTORS,
  SERVICES,
} from '../data/site';
import { navigateFromLink, EditorialImg, DIFFERENTIATORS } from '../components/page-shared';
import { trackEvent } from '../lib/analytics';
import { shouldHandleClientNavigation } from '../lib/navigation';

const HOME_SERVICES_META = [
  {
    index: '01',
    title: 'Marquage au sol industriel',
    scope: 'Au sol',
    shortDesc: 'Allées engins, cheminements piétons, quais et zones de stockage.',
    cta: 'Marquage au sol industriel',
    image: {
      src: '/images/marquage-au-sol-industriel-voies-pietons-engins.webp',
      srcSet:
        '/images/marquage-au-sol-industriel-voies-pietons-engins-640.webp 640w, /images/marquage-au-sol-industriel-voies-pietons-engins-960.webp 960w, /images/marquage-au-sol-industriel-voies-pietons-engins.webp 1376w',
      width: 1376,
      height: 768,
      alt: 'Illustration de marquage au sol industriel jaune et blanc délimitant les passages piétons et les voies engins sur béton lissé',
    },
  },
  {
    index: '02',
    title: 'Signalétique industrielle pour sites professionnels',
    scope: 'À hauteur de vue',
    shortDesc: 'Panneaux directionnels, identification des zones et consignes de sécurité.',
    cta: 'Signalétique industrielle',
    image: {
      src: '/images/signaletique-industrielle-francaise-maroc.webp',
      srcSet:
        '/images/signaletique-industrielle-francaise-maroc-640.webp 640w, /images/signaletique-industrielle-francaise-maroc-960.webp 960w, /images/signaletique-industrielle-francaise-maroc.webp 1376w',
      width: 1376,
      height: 774,
      alt: 'Illustration de panneaux de signalétique industrielle en français indiquant zone piétons, accès quais et port des EPI',
    },
  },
  {
    index: '03',
    title: 'Plans de circulation pour usines et entrepôts',
    scope: 'En plan',
    shortDesc: 'Analyse des croisements entre piétons, engins, accès et quais.',
    cta: 'Plans de circulation industrielle',
    image: {
      src: '/images/plan-circulation-industriel-16x9.webp',
      srcSet:
        '/images/plan-circulation-industriel-16x9-640.webp 640w, /images/plan-circulation-industriel-16x9-960.webp 960w, /images/plan-circulation-industriel-16x9.webp 1376w',
      width: 1376,
      height: 774,
      alt: 'Illustration d’un plan de circulation industriel sur table d’étude détaillant les voies engins et cheminements piétons',
    },
  },
] as const;

const HOME_SERVICE_META_BY_ID: Record<ServiceDetail['id'], (typeof HOME_SERVICES_META)[number]> = {
  marquage: HOME_SERVICES_META[0],
  signaletique: HOME_SERVICES_META[1],
  plans: HOME_SERVICES_META[2],
};

const HOME_GUIDE_LABELS: Partial<Record<CanonicalRoute, string>> = {
  '/ressources/organiser-allees-entrepot/': 'Organiser les allées d’entrepôt',
  '/ressources/signaletique-site-industriel/': 'Signalétique de site industriel',
  '/ressources/separer-flux-pietons-engins/': 'Séparer piétons et engins',
  '/ressources/prix-marquage-au-sol-industriel-maroc/': 'Prix du marquage au sol au Maroc',
};

const HOME_METHOD_STEPS = [
  {
    step: '01',
    title: 'Comprendre le site',
    desc: 'Relevé des flux, accès et contraintes d’exploitation.',
    Icon: ScanLine,
  },
  {
    step: '02',
    title: 'Structurer la réponse',
    desc: 'Principes de marquage, signalétique et phasage clair.',
    Icon: Map,
  },
  {
    step: '03',
    title: 'Déployer avec précision',
    desc: 'Intervention coordonnée avec vos équipes terrain.',
    Icon: Wrench,
  },
  {
    step: '04',
    title: 'Vérifier la lisibilité',
    desc: 'Revue sur place et contrôle des zones réalisées.',
    Icon: CheckCircle2,
  },
];

/**
 * Signature visual device: a circulation-plan diagram drawn in brand tokens
 * (racks, vehicle lanes, pedestrian route, crossings, storage zone, docks).
 * Replaces stock photography on the homepage — honest, ownable, and it shows
 * the product (plans) instead of a generic warehouse.
 */
const CirculationPlanDiagram: React.FC = () => (
  <svg
    viewBox="0 0 800 500"
    role="img"
    aria-labelledby="plan-title plan-desc"
    className="h-auto w-full"
  >
    <title id="plan-title">Schéma de plan de circulation d’un entrepôt</title>
    <desc id="plan-desc">
      Vue de dessus schématique : rayonnages, allée engins, cheminement piétons protégé, traversée
      piétons, zone de stockage et quais de chargement.
    </desc>
    <defs>
      <pattern id="plan-grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="var(--color-midnight)" strokeOpacity="0.08" />
      </pattern>
      <pattern
        id="plan-hatch"
        width="12"
        height="12"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect width="12" height="12" fill="var(--color-paper)" />
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="12"
          stroke="var(--color-terracotta)"
          strokeOpacity="0.35"
          strokeWidth="3"
        />
      </pattern>
      <marker
        id="plan-arrow"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M0 0L10 5L0 10z" fill="var(--color-midnight)" />
      </marker>
    </defs>

    <rect
      x="24"
      y="24"
      width="752"
      height="452"
      fill="var(--color-paper-pure)"
      stroke="var(--color-midnight)"
      strokeWidth="2"
    />
    <rect x="24" y="24" width="752" height="452" fill="url(#plan-grid)" />

    {/* Racking blocks */}
    {[0, 1, 2].map((row) =>
      [0, 1].map((col) => (
        <rect
          key={`${row}-${col}`}
          x={56 + col * 170}
          y={56 + row * 52}
          width="150"
          height="36"
          fill="var(--color-mineral)"
          stroke="var(--color-midnight)"
          strokeOpacity="0.35"
        />
      )),
    )}
    <text x="56" y="48" fontSize="20" fontWeight="700" fill="var(--color-midnight)">
      Rayonnages
    </text>

    {/* Vehicle lane (solid navy route with direction arrows) */}
    <path
      d="M120 438 V112 H692 V368 H540"
      fill="none"
      stroke="var(--color-midnight)"
      strokeWidth="6"
      markerEnd="url(#plan-arrow)"
    />
    <path
      d="M300 112 H560"
      fill="none"
      stroke="var(--color-midnight)"
      strokeWidth="6"
      markerEnd="url(#plan-arrow)"
      opacity="0.55"
    />
    <text x="330" y="98" fontSize="20" fontWeight="700" fill="var(--color-midnight)">
      Allée engins
    </text>

    {/* Pedestrian route (safety-yellow dashed, animated) */}
    <path
      d="M84 438 V330 H340 V196"
      fill="none"
      stroke="var(--color-safety)"
      strokeWidth="10"
      strokeLinecap="round"
      strokeDasharray="18 12"
      className="plan-route-march"
    />
    <text x="96" y="292" fontSize="20" fontWeight="700" fill="var(--color-midnight)">
      Cheminement piétons
    </text>

    {/* Pedestrian crossing over the vehicle lane */}
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        x={312 + i * 20}
        y="252"
        width="11"
        height="56"
        fill="var(--color-paper-pure)"
        stroke="var(--color-midnight)"
        strokeOpacity="0.3"
      />
    ))}
    <circle cx="344" cy="280" r="7" fill="var(--color-terracotta)" />
    <text x="408" y="272" fontSize="20" fontWeight="700" fill="var(--color-midnight)">
      Traversée piétons
    </text>
    <line x1="404" y1="278" x2="392" y2="280" stroke="var(--color-terracotta)" strokeWidth="1.5" />

    {/* Storage zone (hatched) */}
    <rect
      x="452"
      y="296"
      width="272"
      height="120"
      fill="url(#plan-hatch)"
      stroke="var(--color-terracotta)"
      strokeOpacity="0.55"
    />
    <circle cx="682" cy="330" r="7" fill="var(--color-terracotta)" />
    <text x="472" y="328" fontSize="20" fontWeight="700" fill="var(--color-midnight)">
      Zone de stockage
    </text>
    <text x="472" y="396" fontSize="17" fontWeight="600" fill="var(--color-ink-muted)">
      Délimitation au sol
    </text>

    {/* Docks along the bottom edge */}
    {[120, 300, 480].map((x) => (
      <rect key={x} x={x} y="452" width="84" height="24" fill="var(--color-midnight)" />
    ))}
    <text x="140" y="468" fontSize="15" fontWeight="700" fill="var(--color-paper)">
      QUAI 1
    </text>
    <text x="320" y="468" fontSize="15" fontWeight="700" fill="var(--color-paper)">
      QUAI 2
    </text>
    <text x="500" y="468" fontSize="15" fontWeight="700" fill="var(--color-paper)">
      QUAI 3
    </text>

    {/* Pedestrian entrance */}
    <rect x="60" y="452" width="40" height="24" fill="var(--color-safety)" />
    <text x="56" y="444" fontSize="16" fontWeight="700" fill="var(--color-midnight)">
      Entrée piétons
    </text>

    {/* North point + scale bar */}
    <circle
      cx="716"
      cy="72"
      r="26"
      fill="var(--color-paper-pure)"
      stroke="var(--color-midnight)"
      strokeOpacity="0.4"
    />
    <path d="M716 56 L722 74 L716 69 L710 74 Z" fill="var(--color-terracotta)" />
    <text x="710" y="92" fontSize="16" fontWeight="700" fill="var(--color-midnight)">
      N
    </text>
    <rect x="56" y="486" width="60" height="6" fill="var(--color-midnight)" />
    <rect
      x="116"
      y="486"
      width="60"
      height="6"
      fill="var(--color-paper-pure)"
      stroke="var(--color-midnight)"
      strokeOpacity="0.4"
    />
    <text x="56" y="482" fontSize="14" fontWeight="600" fill="var(--color-ink-muted)">
      0
    </text>
    <text x="150" y="482" fontSize="14" fontWeight="600" fill="var(--color-ink-muted)">
      10 m
    </text>
  </svg>
);

const HomePage: React.FC<{
  onNavigate: (route: CanonicalRoute) => void;
}> = ({ onNavigate }) => {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      setShowBackTop(window.scrollY > 640);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkTo = (route: CanonicalRoute) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    navigateFromLink(e, route, onNavigate);
  };

  const scrollToSection = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!shouldHandleClientNavigation(e)) return;
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 1. Hero Section — Focused Value Proposition & Clear Conversion CTAs */}
      <section
        id="accueil"
        aria-labelledby="home-hero-title"
        className="home-hero relative overflow-hidden bg-paper text-ink"
      >
        <div className="relative mx-auto max-w-7xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-terracotta-deep">
                <span aria-hidden="true" className="h-px w-8 shrink-0 bg-terracotta-deep" />
                <span>Organisation visuelle industrielle · Maroc</span>
              </div>

              <h1
                id="home-hero-title"
                className="mt-6 max-w-[17ch] font-display font-bold tracking-[-0.045em] text-midnight"
              >
                Organisation visuelle des sites industriels au Maroc
                <span className="mt-1 block font-serif font-medium italic text-terracotta">
                  pensée pour vos flux.
                </span>
              </h1>

              <p className="mt-6 max-w-[44ch] font-display text-[1.125rem] leading-[1.45] tracking-[-0.015em] text-midnight sm:text-[1.28rem]">
                Des espaces lisibles. Des flux piétons et engins mieux organisés.
              </p>

              <p className="mt-3.5 max-w-[52ch] text-[16.5px] font-medium leading-[1.65] text-ink-secondary">
                RIAS Concept accompagne les usines, entrepôts et plateformes logistiques au Maroc :
                diagnostic des flux, plans de circulation, marquage au sol industriel et
                signalétique.
              </p>

              <div className="home-hero-actions mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact-accueil"
                  onClick={(e) => {
                    trackEvent('cta_click', { cta_name: 'hero_devis', placement: 'hero' });
                    scrollToSection('contact-accueil')(e);
                  }}
                  className="home-hero-cta group inline-flex min-h-[50px] max-w-full items-center justify-center gap-2.5 rounded-[4px] bg-terracotta px-7 text-center text-sm font-semibold leading-snug text-paper-pure transition-colors duration-150 hover:bg-terracotta-deep sm:whitespace-nowrap"
                >
                  Demander un devis
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#domaines"
                  onClick={(e) => {
                    trackEvent('cta_click', { cta_name: 'hero_solutions', placement: 'hero' });
                    scrollToSection('domaines')(e);
                  }}
                  className="home-hero-cta group inline-flex min-h-[50px] max-w-full items-center justify-center gap-2 rounded-[4px] border border-midnight/25 px-6 text-center text-sm font-medium leading-snug text-midnight transition-colors duration-150 hover:border-midnight/50 hover:bg-midnight/5 sm:whitespace-nowrap"
                >
                  Découvrir nos expertises
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-terracotta transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="mt-9 flex flex-nowrap items-center gap-x-4 border-t border-midnight/12 pt-5 text-sm text-ink-secondary sm:gap-x-6 sm:text-[15px]">
                <a
                  href={COMPANY.phoneHref}
                  onClick={() => trackEvent('phone_click', { placement: 'home_hero' })}
                  className="group inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap transition-colors hover:text-terracotta sm:gap-2.5"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-terracotta transition-transform duration-200 group-hover:scale-105"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums font-medium tracking-[0.01em] text-midnight">
                    {COMPANY.phoneDisplay}
                  </span>
                </a>
                <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-midnight/15" />
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { placement: 'home_hero' })}
                  aria-label="Contacter sur WhatsApp"
                  className="group inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap transition-colors hover:text-terracotta sm:gap-2.5"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-terracotta transition-transform duration-200 group-hover:scale-105"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-midnight">WhatsApp</span>
                </a>
              </div>
            </div>

            <figure className="m-0 lg:col-span-7">
              <div className="rounded-[6px] border border-midnight/12 bg-paper-pure p-4 shadow-[var(--shadow-menu)] sm:p-5">
                <CirculationPlanDiagram />
              </div>
              <figcaption className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-ink-secondary">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-0 w-7 border-t-[5px] border-midnight" />
                  Flux engins
                </span>
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-0 w-7 border-t-[5px] border-dashed border-safety"
                  />
                  Cheminement piétons
                </span>
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-terracotta" />
                  Point de vigilance
                </span>
                <span className="ml-auto font-medium tracking-[0.04em]">
                  Schéma RIAS — circulation d’un entrepôt
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Compact verified identity rail */}
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-midnight/12 py-5 sm:grid-cols-4 sm:gap-x-8 lg:py-6">
            <div>
              <dt className="text-xs font-semibold text-ink-secondary">Structure</dt>
              <dd className="mt-1 font-display text-sm font-semibold text-midnight">
                {COMPANY.legalForm}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-ink-secondary">Création</dt>
              <dd className="mt-1 font-display text-sm font-semibold tabular-nums text-midnight">
                {COMPANY.foundedYear}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-ink-secondary">Siège</dt>
              <dd className="mt-1 font-display text-sm font-semibold text-midnight">
                {COMPANY.addressLocality}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-ink-secondary">Zone prioritaire</dt>
              <dd className="mt-1 font-display text-sm font-semibold text-midnight">
                Casablanca-Settat
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. Domaines d'intervention — Image-Led 3x2 Showcase */}
      <section
        id="domaines"
        aria-labelledby="domaines-title"
        className="bg-paper-pure py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-5 border-b border-midnight/12 pb-8 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-eyebrow text-terracotta-deep">Domaines d’intervention</p>
              <h2 id="domaines-title" className="mt-3.5 font-display font-bold text-midnight">
                Six environnements professionnels, des besoins distincts.
              </h2>
            </div>
            <a
              href="/secteurs/"
              onClick={linkTo('/secteurs/')}
              className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-terracotta transition-colors hover:text-midnight"
            >
              Voir le détail par secteur
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {SECTORS.map((sector) => (
              <article
                key={sector.number}
                className="flex flex-col overflow-hidden rounded-[6px] border border-midnight/12 bg-paper"
              >
                <figure className="relative m-0 aspect-[16/9] w-full overflow-hidden bg-midnight">
                  <EditorialImg
                    asset={sector.image}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                    className="h-full w-full object-cover object-center"
                  />
                </figure>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="tabular-nums text-xs font-semibold text-terracotta">
                    {sector.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-midnight">
                    {sector.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {sector.shortDesc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-[13px] font-medium text-ink-secondary">
            Visuels d’illustration représentatifs des environnements industriels — hors
            photographies de chantiers livrés.
          </p>
        </div>
      </section>

      {/* 3. Expertises — Concise Uniform 16:9 Technical Pillars */}
      <section
        id="expertises"
        aria-labelledby="services-title"
        className="border-t border-midnight/10 bg-paper py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-5 border-b border-midnight/12 pb-8 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-eyebrow text-terracotta-deep">Nos expertises</p>
              <h2 id="services-title" className="mt-3.5 font-display font-bold text-midnight">
                Trois expertises complémentaires pour organiser vos sites.
              </h2>
            </div>
            <a
              href="/expertises/"
              onClick={linkTo('/expertises/')}
              className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-terracotta transition-colors hover:text-midnight"
            >
              Vue d’ensemble
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-midnight/12 border-b border-midnight/12">
            {SERVICES.map((service, idx) => {
              const meta = HOME_SERVICE_META_BY_ID[service.id];
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={service.id}
                  className="group grid items-center gap-7 py-10 first:pt-2 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-14"
                >
                  <figure
                    className={`relative m-0 aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-midnight/12 bg-midnight lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <EditorialImg
                      asset={meta.image}
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                    />
                  </figure>
                  <div
                    className={`flex flex-col lg:col-span-6 ${isReversed ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}
                  >
                    <p className="flex items-baseline gap-2.5 text-xs font-medium text-ink-muted">
                      <span className="tabular-nums font-display text-sm font-bold text-terracotta">
                        {meta.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.scope}</span>
                    </p>
                    <h3 className="mt-3 max-w-[24ch] font-display text-[clamp(1.45rem,2.3vw,2rem)] font-bold leading-[1.15] tracking-[-0.025em] text-midnight">
                      {meta.title}
                    </h3>
                    <p className="mt-3 max-w-[48ch] text-[15.5px] leading-[1.68] text-ink-secondary">
                      {meta.shortDesc}
                    </p>
                    <ul className="mt-5 grid gap-x-6 gap-y-2 border-t border-midnight/10 pt-4 text-sm text-midnight sm:grid-cols-2">
                      {service.solutions.slice(0, 4).map((sol) => (
                        <li key={sol.title} className="flex items-baseline gap-2">
                          <span aria-hidden="true" className="h-px w-3 shrink-0 bg-terracotta" />
                          <span>{sol.title}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <a
                        href={service.route}
                        onClick={(e) => {
                          trackEvent('cta_click', {
                            cta_name: `service_${service.id}`,
                            placement: 'home_services',
                          });
                          linkTo(service.route)(e);
                        }}
                        className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-midnight/18 bg-paper-pure px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-midnight transition-colors duration-150 hover:border-midnight hover:bg-midnight hover:text-paper"
                      >
                        <span>{meta.cta}</span>
                        <ArrowRight
                          className="h-4 w-4 text-terracotta transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-midnight/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-secondary">
              <strong className="font-semibold text-midnight">Maintenance et rénovation :</strong>{' '}
              reprise et remise en état des marquages et panneaux existants.
            </p>
            <a
              href="#contact-accueil"
              onClick={scrollToSection('contact-accueil')}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-terracotta transition-colors hover:text-midnight"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Méthodologie — 4 Visual Steps */}
      <section
        id="methode"
        aria-labelledby="method-title"
        className="bg-midnight-deep py-16 text-paper sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-eyebrow text-copper-soft">Notre méthode</p>
              <h2 id="method-title" className="mt-3.5 font-display font-bold text-paper">
                Quatre étapes, du terrain à la réception.
              </h2>
            </div>
            <a
              href="/methodologie/"
              onClick={linkTo('/methodologie/')}
              className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-copper-soft transition-colors hover:text-paper"
            >
              Détail de la méthode
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <figure className="m-0 overflow-hidden rounded-[6px] border border-paper/14 bg-midnight">
            <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
              <EditorialImg
                asset={{
                  src: '/images/diagnostic-flux-site-industriel.webp',
                  srcSet:
                    '/images/diagnostic-flux-site-industriel-640.webp 640w, /images/diagnostic-flux-site-industriel-960.webp 960w, /images/diagnostic-flux-site-industriel.webp 1376w',
                  width: 1376,
                  height: 768,
                  alt: 'Illustration d’une table d’étude industrielle avec plan de circulation, mètre laser et casque de sécurité',
                }}
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </figure>

          <div className="method-grid mt-10 grid border-y border-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_METHOD_STEPS.map(({ step, title, desc, Icon }, idx) => (
              <article
                key={step}
                className={`flex flex-col py-7 lg:py-8 ${
                  idx > 0 ? 'border-t border-paper/15 sm:border-t-0 lg:border-l lg:pl-7' : ''
                } ${idx === 1 ? 'sm:border-l sm:border-paper/15 sm:pl-7' : ''} ${
                  idx === 2 ? 'sm:border-t sm:border-paper/15 lg:border-t-0' : ''
                } ${
                  idx === 3
                    ? 'sm:border-l sm:border-t sm:border-paper/15 sm:pl-7 lg:border-t-0'
                    : ''
                } ${idx < 3 ? 'lg:pr-7' : ''} ${idx % 2 === 0 ? 'sm:pr-7' : ''}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="tabular-nums font-display text-2xl font-bold text-copper-soft">
                    {step}
                  </span>
                  <Icon className="h-5 w-5 shrink-0 text-on-dark-muted" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-paper">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pourquoi RIAS Concept — Verified Strengths + Quiet Internal SEO Links */}
      <section
        aria-labelledby="differentiators-title"
        className="border-b border-midnight/10 bg-mineral py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="editorial-eyebrow text-terracotta-deep">Pourquoi RIAS Concept</p>
              <h2
                id="differentiators-title"
                className="mt-3.5 font-display text-[clamp(1.75rem,2.5vw,2.3rem)] font-bold leading-[1.12] tracking-[-0.03em] text-midnight"
              >
                Une approche pragmatique, ancrée sur le terrain.
              </h2>
              <a
                href="/a-propos/"
                onClick={linkTo('/a-propos/')}
                className="mt-5 inline-flex min-h-10 items-center gap-2 whitespace-nowrap text-sm font-semibold text-terracotta transition-colors hover:text-midnight"
              >
                À propos de l’entreprise
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[6px] border border-midnight/12 bg-midnight/12 sm:grid-cols-2 lg:col-span-8">
              {DIFFERENTIATORS.map((item) => (
                <div key={item.number} className="flex flex-col bg-paper-pure p-6 sm:p-7">
                  <span className="tabular-nums font-display text-sm font-bold text-terracotta">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-midnight">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Compact internal links preserving SEO discovery for guides & FAQ */}
          <div className="mt-12 flex flex-col gap-4 border-t border-midnight/12 pt-7 lg:flex-row lg:items-center lg:justify-between">
            <nav
              aria-label="Guides pratiques"
              className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm"
            >
              <span className="font-semibold text-midnight">Guides :</span>
              {GUIDES.map((guide) => (
                <a
                  key={guide.id}
                  href={guide.route}
                  onClick={linkTo(guide.route)}
                  className="inline-flex min-h-10 items-center text-ink-secondary underline decoration-midnight/25 underline-offset-4 transition-colors hover:text-terracotta hover:decoration-terracotta"
                >
                  {HOME_GUIDE_LABELS[guide.route] ?? guide.category}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-6 text-sm font-semibold">
              <a
                href="/ressources/"
                onClick={linkTo('/ressources/')}
                className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-midnight transition-colors hover:text-terracotta"
              >
                Ressources
                <ArrowRight className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              </a>
              <a
                href="/faq/"
                onClick={linkTo('/faq/')}
                className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-midnight transition-colors hover:text-terracotta"
              >
                FAQ
                <ArrowRight className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact / Conversion CTA Section */}
      <section
        id="contact-accueil"
        aria-labelledby="contact-home-title"
        className="bg-paper-pure py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="rias-cta-band">
            <div
              className="hero-blueprint-grid pointer-events-none absolute inset-0"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-16 lg:py-20">
              <div className="lg:col-span-7">
                <p className="editorial-eyebrow text-copper-soft">Étude &amp; devis</p>
                <h2
                  id="contact-home-title"
                  className="mt-4 max-w-[19ch] font-display text-[clamp(1.9rem,3.3vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.035em] text-paper [text-wrap:balance]"
                >
                  Parlons de votre site industriel.
                </h2>
                <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.68] text-on-dark-muted sm:text-base">
                  Ville, type de site et besoin suffisent pour amorcer l’échange.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end xl:flex-row xl:justify-end">
                <a
                  href="/contact/"
                  onClick={(e) => {
                    trackEvent('cta_click', {
                      cta_name: 'home_cta_contact',
                      placement: 'home_contact_panel',
                    });
                    navigateFromLink(e, '/contact/', onNavigate);
                  }}
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[4px] bg-copper px-7 text-center text-sm font-semibold text-midnight-deep transition-colors duration-150 hover:bg-paper sm:w-auto sm:whitespace-nowrap"
                >
                  Accéder au formulaire de contact
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { placement: 'home_contact_panel' })}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-paper/28 px-6 text-center text-sm font-medium text-paper transition-colors duration-150 hover:border-copper-soft hover:bg-paper/10 sm:w-auto sm:whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-copper-soft" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Retour en haut de page"
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid h-11 w-11 place-items-center rounded-[4px] border border-paper/20 bg-midnight text-paper shadow-[0_6px_18px_rgba(10,24,36,0.22)] transition-colors duration-150 hover:bg-terracotta sm:right-5 sm:bottom-5"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </>
  );
};

export default HomePage;
