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

const HomePage: React.FC<{
  onNavigate: (route: CanonicalRoute) => void;
}> = ({ onNavigate }) => {
  const [showBackTop, setShowBackTop] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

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
        className="home-hero relative overflow-hidden bg-[#0A1824] text-[#F6F6F3]"
      >
        {!heroImgFailed && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
            <img
              src="/images/organisation-industrielle-entrepot-maroc.webp"
              srcSet="/images/organisation-industrielle-entrepot-maroc-640.webp 640w, /images/organisation-industrielle-entrepot-maroc-960.webp 960w, /images/organisation-industrielle-entrepot-maroc.webp 1376w"
              sizes="100vw"
              width={1376}
              height={768}
              alt=""
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover object-[72%_center]"
            />
            <div className="hero-scrim-x absolute inset-0" />
            <div className="hero-scrim-y absolute inset-0" />
          </div>
        )}

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between px-5 pt-10 pb-0 sm:px-8 sm:pt-16 lg:min-h-[640px] lg:pt-20 xl:min-h-[680px]">
          <div className="mx-auto max-w-[660px] pb-10 text-center sm:pb-14 md:mx-0 md:text-left lg:my-auto lg:pb-16">
            <div className="flex items-center justify-center gap-3 text-[12px] font-semibold tracking-[0.06em] text-[#E9A274] md:justify-start">
              <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#E9A274]" />
              <span>Organisation visuelle industrielle · Maroc</span>
              <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#E9A274] md:hidden" />
            </div>

            <h1
              id="home-hero-title"
              className="mt-6 max-w-[17ch] font-['Manrope'] font-bold tracking-[-0.045em] text-[#F6F6F3]"
            >
              Organisation visuelle des sites industriels au Maroc
              <span className="mt-1 block text-[#E9A274]">pensée pour vos flux.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-[44ch] font-['Manrope'] text-[1.125rem] font-normal leading-[1.45] tracking-[-0.015em] text-[#F6F6F3]/95 sm:text-[1.28rem] md:mx-0">
              Des espaces lisibles. Des flux piétons et engins mieux organisés.
            </p>

            <p className="mx-auto mt-3.5 max-w-[52ch] text-[15px] leading-[1.68] text-[#CBD4DC]/90 md:mx-0">
              RIAS Concept accompagne les usines, entrepôts et plateformes logistiques au Maroc :
              diagnostic des flux, plans de circulation, marquage au sol industriel et signalétique.
            </p>

            <div className="home-hero-actions mt-9 flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
              <a
                href="#contact-accueil"
                onClick={(e) => {
                  trackEvent('cta_click', { cta_name: 'hero_devis', placement: 'hero' });
                  scrollToSection('contact-accueil')(e);
                }}
                className="home-hero-cta group inline-flex min-h-[50px] max-w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#DC7F43] px-7 text-center text-sm font-semibold leading-snug text-[#0A1824] transition-colors duration-150 hover:bg-[#F6F6F3] sm:whitespace-nowrap"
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
                className="home-hero-cta group inline-flex min-h-[50px] max-w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/28 px-6 text-center text-sm font-medium leading-snug text-[#F6F6F3] transition-colors duration-150 hover:border-[#F6F6F3]/70 hover:bg-[#F6F6F3]/10 sm:whitespace-nowrap"
              >
                Découvrir nos expertises
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#E9A274] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-9 flex flex-nowrap items-center justify-center gap-x-4 border-t border-[#F6F6F3]/12 pt-5 text-[13px] text-[#CBD4DC] sm:gap-x-6 sm:text-[13.5px] md:justify-start">
              <a
                href={COMPANY.phoneHref}
                onClick={() => trackEvent('phone_click', { placement: 'home_hero' })}
                className="group inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap transition-colors hover:text-[#F6F6F3] sm:gap-2.5"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-[#E9A274] transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                />
                <span className="tabular-nums font-medium tracking-[0.01em] text-[#F6F6F3]">
                  {COMPANY.phoneDisplay}
                </span>
              </a>
              <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-[#F6F6F3]/18" />
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'home_hero' })}
                aria-label="Contacter sur WhatsApp"
                className="group inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap transition-colors hover:text-[#F6F6F3] sm:gap-2.5"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#E9A274] transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                />
                <span className="font-medium text-[#F6F6F3]">WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Mobile & tablet framed hero visual */}
          {!heroImgFailed && (
            <figure className="m-0 mb-8 lg:hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#F6F6F3]/15 bg-[#0F2233]">
                <img
                  src="/images/organisation-industrielle-entrepot-maroc.webp"
                  srcSet="/images/organisation-industrielle-entrepot-maroc-640.webp 640w, /images/organisation-industrielle-entrepot-maroc-960.webp 960w, /images/organisation-industrielle-entrepot-maroc.webp 1376w"
                  sizes="100vw"
                  width={1376}
                  height={768}
                  alt="Illustration d’un entrepôt industriel avec allées de circulation et marquage au sol structurant les flux"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover object-right"
                />
              </div>
            </figure>
          )}

          {/* Compact verified identity rail */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#F6F6F3]/15 py-5 sm:grid-cols-4 sm:gap-x-8 lg:py-6">
            <div>
              <dt className="text-[11px] font-medium text-[#CBD4DC]/75">Structure</dt>
              <dd className="mt-1 font-['Manrope'] text-sm font-semibold text-[#F6F6F3]">
                {COMPANY.legalForm}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-[#CBD4DC]/75">Création</dt>
              <dd className="mt-1 tabular-nums font-['Manrope'] text-sm font-semibold text-[#F6F6F3]">
                {COMPANY.foundedYear}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-[#CBD4DC]/75">Siège</dt>
              <dd className="mt-1 font-['Manrope'] text-sm font-semibold text-[#F6F6F3]">
                {COMPANY.addressLocality}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-[#CBD4DC]/75">Zone prioritaire</dt>
              <dd className="mt-1 font-['Manrope'] text-sm font-semibold text-[#F6F6F3]">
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
        className="bg-[#FFFFFF] py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-5 border-b border-[#0F2233]/12 pb-8 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-eyebrow text-[#B84A14]">Domaines d’intervention</p>
              <h2 id="domaines-title" className="mt-3.5 font-['Manrope'] font-bold text-[#0F2233]">
                Six environnements professionnels, des besoins distincts.
              </h2>
            </div>
            <a
              href="/secteurs/"
              onClick={linkTo('/secteurs/')}
              className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
            >
              Voir le détail par secteur
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {SECTORS.map((sector) => (
              <article
                key={sector.number}
                className="flex flex-col overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#F6F6F3]"
              >
                <figure className="relative m-0 aspect-[16/9] w-full overflow-hidden bg-[#0F2233]">
                  <EditorialImg
                    asset={sector.image}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                    className="h-full w-full object-cover object-center"
                  />
                </figure>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="tabular-nums text-xs font-semibold text-[#B84A14]">
                    {sector.number}
                  </span>
                  <h3 className="mt-2 font-['Manrope'] text-lg font-bold leading-snug tracking-[-0.02em] text-[#0F2233]">
                    {sector.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3B4954]">
                    {sector.shortDesc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#52616C]">
            Visuels d’illustration représentatifs des environnements industriels — hors
            photographies de chantiers livrés.
          </p>
        </div>
      </section>

      {/* 3. Expertises — Concise Uniform 16:9 Technical Pillars */}
      <section
        id="expertises"
        aria-labelledby="services-title"
        className="border-t border-[#0F2233]/10 bg-[#F6F6F3] py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-5 border-b border-[#0F2233]/12 pb-8 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-eyebrow text-[#B84A14]">Nos expertises</p>
              <h2 id="services-title" className="mt-3.5 font-['Manrope'] font-bold text-[#0F2233]">
                Trois expertises complémentaires pour organiser vos sites.
              </h2>
            </div>
            <a
              href="/expertises/"
              onClick={linkTo('/expertises/')}
              className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
            >
              Vue d’ensemble
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-[#0F2233]/12 border-b border-[#0F2233]/12">
            {SERVICES.map((service, idx) => {
              const meta = HOME_SERVICE_META_BY_ID[service.id];
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={service.id}
                  className="group grid items-center gap-7 py-10 first:pt-2 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-14"
                >
                  <figure
                    className={`relative m-0 aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233] lg:col-span-6 ${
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
                    <p className="flex items-baseline gap-2.5 text-xs font-medium text-[#52616C]">
                      <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14]">
                        {meta.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.scope}</span>
                    </p>
                    <h3 className="mt-3 max-w-[24ch] font-['Manrope'] text-[clamp(1.45rem,2.3vw,2rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0F2233]">
                      {meta.title}
                    </h3>
                    <p className="mt-3 max-w-[48ch] text-[15.5px] leading-[1.68] text-[#3B4954]">
                      {meta.shortDesc}
                    </p>
                    <ul className="mt-5 grid gap-x-6 gap-y-2 border-t border-[#0F2233]/10 pt-4 text-sm text-[#0F2233] sm:grid-cols-2">
                      {service.solutions.slice(0, 4).map((sol) => (
                        <li key={sol.title} className="flex items-baseline gap-2">
                          <span aria-hidden="true" className="h-px w-3 shrink-0 bg-[#B84A14]" />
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
                        className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[#0F2233]/18 bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#0F2233] transition-colors duration-150 hover:border-[#0F2233] hover:bg-[#0F2233] hover:text-[#F6F6F3]"
                      >
                        <span>{meta.cta}</span>
                        <ArrowRight
                          className="h-4 w-4 text-[#B84A14] transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#0F2233]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#3B4954]">
              <strong className="font-semibold text-[#0F2233]">Maintenance et rénovation :</strong>{' '}
              reprise et remise en état des marquages et panneaux existants.
            </p>
            <a
              href="#contact-accueil"
              onClick={scrollToSection('contact-accueil')}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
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
        className="bg-[#0A1824] py-16 text-[#F6F6F3] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-eyebrow text-[#E9A274]">Notre méthode</p>
              <h2 id="method-title" className="mt-3.5 font-['Manrope'] font-bold text-[#F6F6F3]">
                Quatre étapes, du terrain à la réception.
              </h2>
            </div>
            <a
              href="/methodologie/"
              onClick={linkTo('/methodologie/')}
              className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#E9A274] transition-colors hover:text-[#F6F6F3]"
            >
              Détail de la méthode
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <figure className="m-0 overflow-hidden rounded-[6px] border border-[#F6F6F3]/14 bg-[#0F2233]">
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

          <div className="method-grid mt-10 grid border-y border-[#F6F6F3]/15 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_METHOD_STEPS.map(({ step, title, desc, Icon }, idx) => (
              <article
                key={step}
                className={`flex flex-col py-7 lg:py-8 ${
                  idx > 0 ? 'border-t border-[#F6F6F3]/15 sm:border-t-0 lg:border-l lg:pl-7' : ''
                } ${idx === 1 ? 'sm:border-l sm:border-[#F6F6F3]/15 sm:pl-7' : ''} ${
                  idx === 2 ? 'sm:border-t sm:border-[#F6F6F3]/15 lg:border-t-0' : ''
                } ${
                  idx === 3
                    ? 'sm:border-l sm:border-t sm:border-[#F6F6F3]/15 sm:pl-7 lg:border-t-0'
                    : ''
                } ${idx < 3 ? 'lg:pr-7' : ''} ${idx % 2 === 0 ? 'sm:pr-7' : ''}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="tabular-nums font-['Manrope'] text-2xl font-bold text-[#E9A274]">
                    {step}
                  </span>
                  <Icon className="h-5 w-5 shrink-0 text-[#CBD4DC]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-['Manrope'] text-lg font-bold leading-snug text-[#F6F6F3]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD4DC]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pourquoi RIAS Concept — Verified Strengths + Quiet Internal SEO Links */}
      <section
        aria-labelledby="differentiators-title"
        className="border-b border-[#0F2233]/10 bg-[#ECEEEB] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="editorial-eyebrow text-[#B84A14]">Pourquoi RIAS Concept</p>
              <h2
                id="differentiators-title"
                className="mt-3.5 font-['Manrope'] text-[clamp(1.75rem,2.5vw,2.3rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2233]"
              >
                Une approche pragmatique, ancrée sur le terrain.
              </h2>
              <a
                href="/a-propos/"
                onClick={linkTo('/a-propos/')}
                className="mt-5 inline-flex min-h-10 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
              >
                À propos de l’entreprise
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 sm:grid-cols-2 lg:col-span-8">
              {DIFFERENTIATORS.map((item) => (
                <div key={item.number} className="flex flex-col bg-[#FFFFFF] p-6 sm:p-7">
                  <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14]">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-['Manrope'] text-lg font-bold leading-snug text-[#0F2233]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3B4954]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Compact internal links preserving SEO discovery for guides & FAQ */}
          <div className="mt-12 flex flex-col gap-4 border-t border-[#0F2233]/12 pt-7 lg:flex-row lg:items-center lg:justify-between">
            <nav
              aria-label="Guides pratiques"
              className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm"
            >
              <span className="font-semibold text-[#0F2233]">Guides :</span>
              {GUIDES.map((guide) => (
                <a
                  key={guide.id}
                  href={guide.route}
                  onClick={linkTo(guide.route)}
                  className="inline-flex min-h-10 items-center text-[#3B4954] underline decoration-[#0F2233]/25 underline-offset-4 transition-colors hover:text-[#B84A14] hover:decoration-[#B84A14]"
                >
                  {HOME_GUIDE_LABELS[guide.route] ?? guide.category}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-6 text-sm font-semibold">
              <a
                href="/ressources/"
                onClick={linkTo('/ressources/')}
                className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-[#0F2233] transition-colors hover:text-[#B84A14]"
              >
                Ressources
                <ArrowRight className="h-3.5 w-3.5 text-[#B84A14]" aria-hidden="true" />
              </a>
              <a
                href="/faq/"
                onClick={linkTo('/faq/')}
                className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-[#0F2233] transition-colors hover:text-[#B84A14]"
              >
                FAQ
                <ArrowRight className="h-3.5 w-3.5 text-[#B84A14]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact / Conversion CTA Section */}
      <section
        id="contact-accueil"
        aria-labelledby="contact-home-title"
        className="bg-[#FFFFFF] py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="rias-cta-band">
            <div
              className="hero-blueprint-grid pointer-events-none absolute inset-0"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-16 lg:py-20">
              <div className="lg:col-span-7">
                <p className="editorial-eyebrow text-[#E9A274]">Étude &amp; devis</p>
                <h2
                  id="contact-home-title"
                  className="mt-4 max-w-[19ch] font-['Manrope'] text-[clamp(1.9rem,3.3vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#F6F6F3] [text-wrap:balance]"
                >
                  Parlons de votre site industriel.
                </h2>
                <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.68] text-[#CBD4DC] sm:text-base">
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
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#DC7F43] px-7 text-center text-sm font-semibold text-[#0A1824] transition-colors duration-150 hover:bg-[#F6F6F3] sm:w-auto sm:whitespace-nowrap"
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
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/28 px-6 text-center text-sm font-medium text-[#F6F6F3] transition-colors duration-150 hover:border-[#E9A274] hover:bg-[#F6F6F3]/10 sm:w-auto sm:whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#E9A274]" aria-hidden="true" />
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
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid h-11 w-11 place-items-center rounded-[4px] border border-[#F6F6F3]/20 bg-[#0F2233] text-[#F6F6F3] shadow-[0_6px_18px_rgba(10,24,36,0.22)] transition-colors duration-150 hover:bg-[#B84A14] sm:right-5 sm:bottom-5"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </>
  );
};

export default HomePage;
