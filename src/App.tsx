import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  COMPANY,
  CanonicalRoute,
  FAQ_GROUPS,
  GUIDES,
  GuideArticle,
  IMAGES,
  METHODOLOGY_STEPS,
  ROUTE_META,
  SECTORS,
  SERVICES,
  ServiceDetail,
  normalizeRoutePath,
} from './data/site';
import { initGTMIfConfigured, trackEvent } from './lib/analytics';
import { applySEO } from './lib/seo';
import { Layout } from './components/Layout';
import { OptimizedImage } from './components/OptimizedImage';
import { ContactForm, ContactPrefill } from './components/ContactForm';

function resolveInitialRoute(): CanonicalRoute | null {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const hashResolved = normalizeRoutePath(hash.slice(1));
    if (hashResolved.route) {
      window.history.replaceState(null, '', hashResolved.route);
      return hashResolved.route;
    }
  }
  const resolved = normalizeRoutePath(window.location.pathname);
  if (resolved.route) {
    if (window.location.pathname !== resolved.route) {
      window.history.replaceState(null, '', resolved.route);
    }
    return resolved.route;
  }
  return null;
}

function navigateFromLink(
  event: React.MouseEvent<HTMLAnchorElement>,
  route: CanonicalRoute,
  onNavigate: (route: CanonicalRoute) => void,
  beforeNavigate?: () => void
): void {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  beforeNavigate?.();
  onNavigate(route);
}

const Breadcrumb: React.FC<{
  items: { label: string; route?: CanonicalRoute }[];
  onNavigate: (route: CanonicalRoute) => void;
  tone?: 'light' | 'dark';
}> = ({ items, onNavigate, tone = 'light' }) => {
  const linkClass =
    tone === 'dark'
      ? 'text-[#CBD4DC] hover:text-[#F6F6F3]'
      : 'text-[#52616C] hover:text-[#B84A14]';
  const currentClass = tone === 'dark' ? 'text-[#F6F6F3]' : 'text-[#0F2233]';
  const sepClass = tone === 'dark' ? 'text-[#CBD4DC]/45' : 'text-[#0F2233]/35';

  return (
    <nav aria-label="Fil d’Ariane" className="mb-5 text-xs font-medium sm:mb-6">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
            {idx > 0 && (
              <span aria-hidden="true" className={sepClass}>
                /
              </span>
            )}
            {item.route ? (
              <a
                href={item.route}
                onClick={(e) => navigateFromLink(e, item.route!, onNavigate)}
                className={`transition-colors ${linkClass}`}
              >
                {item.label}
              </a>
            ) : (
              <span aria-current="page" className={currentClass}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

interface PageHeroImage {
  src: string;
  srcSet?: string;
  alt: string;
  width?: number;
  height?: number;
  objectPosition?: string;
}

const PageHero: React.FC<{
  className?: string;
  breadcrumb?: { label: string; route?: CanonicalRoute }[];
  onNavigate: (route: CanonicalRoute) => void;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  bottomRail?: React.ReactNode;
  image?: PageHeroImage;
  scrim?: 'standard' | 'deep';
  compact?: boolean;
  centered?: boolean;
  maxWidthClass?: string;
  showMobileImage?: boolean;
  titleClassName?: string;
}> = ({
  className = '',
  breadcrumb,
  onNavigate,
  eyebrow,
  title,
  lead,
  meta,
  actions,
  bottomRail,
  image,
  scrim = 'standard',
  compact = false,
  centered = false,
  maxWidthClass = 'max-w-7xl',
  showMobileImage = true,
  titleClassName = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const objectPos = image?.objectPosition ?? 'object-[72%_center]';
  const scrimXClass = scrim === 'deep' ? 'page-hero-scrim-deep' : 'page-hero-scrim-x';
  const spacingClass = compact
    ? 'pt-10 pb-10 sm:pt-16 sm:pb-16'
    : bottomRail
      ? 'pt-10 pb-0 sm:pt-16 lg:min-h-[460px] lg:pt-24'
      : 'py-10 sm:py-16 lg:min-h-[440px] lg:py-24';

  return (
    <section
      className={`rias-page-hero relative flex flex-col justify-end overflow-hidden bg-[#0A1824] text-[#F6F6F3] ${className}`}
    >
      {/* Full-bleed architectural backdrop on desktop */}
      {image && !imgFailed ? (
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="100vw"
            width={image.width}
            height={image.height}
            alt=""
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover ${objectPos}`}
          />
          <div className={`absolute inset-0 ${scrimXClass}`} />
          <div className="page-hero-scrim-y absolute inset-0" />
        </div>
      ) : null}

      {/* Whisper-quiet Swiss precision drafting grid */}
      <div className="hero-blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        className={`relative mx-auto flex w-full flex-1 flex-col justify-end px-5 sm:px-8 ${maxWidthClass} ${spacingClass}`}
      >
        <div
          className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${
            bottomRail ? 'pb-8 sm:pb-10 lg:pb-14' : ''
          }`}
        >
          {breadcrumb && (
            <Breadcrumb tone="dark" onNavigate={onNavigate} items={breadcrumb} />
          )}
          {eyebrow && (
            <p
              className={`editorial-eyebrow text-[#E9A274] ${
                centered ? 'justify-center' : ''
              }`}
            >
              {eyebrow}
            </p>
          )}
          <h1
            className={`mt-4 font-['Manrope'] font-bold tracking-[-0.04em] text-[#F6F6F3] ${
              centered ? 'mx-auto' : ''
            } ${titleClassName}`}
          >
            {title}
          </h1>
          {lead && (
            <p
              className={`mt-5 max-w-[56ch] text-base leading-[1.68] text-[#CBD4DC] sm:text-[17px] ${
                centered ? 'mx-auto' : ''
              }`}
            >
              {lead}
            </p>
          )}
          {meta && (
            <div className={`mt-6 text-xs text-[#CBD4DC]/80 ${centered ? 'flex justify-center' : ''}`}>
              {meta}
            </div>
          )}
          {actions && (
            <div
              className={`mt-8 flex flex-wrap items-center gap-3.5 ${
                centered ? 'justify-center' : ''
              }`}
            >
              {actions}
            </div>
          )}
        </div>

        {/* Crisp framed architectural visual for mobile & tablet */}
        {image && showMobileImage && !imgFailed && (
          <figure className={`m-0 ${bottomRail ? 'mb-8' : 'mt-8'} lg:hidden`}>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#F6F6F3]/14 bg-[#0F2233]">
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes="100vw"
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`h-full w-full object-cover ${objectPos}`}
              />
            </div>
          </figure>
        )}

        {bottomRail}
      </div>
    </section>
  );
};

const AccordionList: React.FC<{
  items: { q: string; a: string }[];
  idPrefix: string;
}> = ({ items, idPrefix }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#0F2233]/12 border-y border-[#0F2233]/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${idPrefix}-panel-${idx}`;
        const triggerId = `${idPrefix}-trigger-${idx}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#B84A14] sm:gap-6 sm:py-5"
              >
                <span className="font-['Manrope'] text-base font-semibold text-[#0F2233] sm:text-[17px]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#B84A14] transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-5 text-sm leading-relaxed text-[#3B4954] sm:pr-8"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ClosingCTA: React.FC<{
  onNavigate: (route: CanonicalRoute) => void;
  title?: string;
  description?: string;
  ctaName?: string;
}> = ({
  onNavigate,
  title = 'Parlons de l’organisation de votre site',
  description = 'Décrivez votre environnement industriel ou logistique afin de cadrer les besoins de marquage au sol, de signalétique ou de plan de circulation.',
  ctaName = 'closing_cta',
}) => (
  <section className="border-t-2 border-t-[#DC7F43] bg-[#0A1824] py-14 text-[#F6F6F3] sm:py-20 lg:py-24">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className="editorial-eyebrow text-[#E9A274]">Étude &amp; devis</p>
        <h2 className="mt-4 font-['Manrope'] text-3xl font-bold tracking-[-0.03em] text-[#F6F6F3] sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-[1.68] text-[#CBD4DC]">{description}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
        <a
          href="/contact/"
          onClick={(e) =>
            navigateFromLink(e, '/contact/', onNavigate, () =>
              trackEvent('cta_click', { cta_name: ctaName, placement: 'closing_band' })
            )
          }
          className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-semibold leading-snug text-[#0A1824] transition-colors duration-150 hover:bg-[#F6F6F3] sm:whitespace-nowrap sm:px-6"
        >
          Demander un devis
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
        <a
          href={COMPANY.phoneHref}
          onClick={() => trackEvent('phone_click', { placement: 'closing_band' })}
          className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/25 px-5 py-3 text-center text-sm font-semibold leading-snug text-[#F6F6F3] transition-colors duration-150 hover:border-[#F6F6F3] hover:bg-[#F6F6F3]/10 sm:whitespace-nowrap"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#E9A274]" aria-hidden="true" />
          <span className="tabular-nums whitespace-nowrap">{COMPANY.phoneDisplay}</span>
        </a>
      </div>
    </div>
  </section>
);

const RelatedServices: React.FC<{
  onNavigate: (route: CanonicalRoute) => void;
  heading: string;
}> = ({ onNavigate, heading }) => (
  <section className="border-t border-[#0F2233]/10 bg-[#ECEEEB] py-16 sm:py-20">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <p className="editorial-eyebrow text-[#B84A14]">Expertises liées</p>
      <h2 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.025em] text-[#0F2233] sm:text-3xl">
        {heading}
      </h2>
      <div className="mt-8 grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 md:grid-cols-3">
        {SERVICES.map((service) => (
          <a
            key={service.route}
            href={service.route}
            onClick={(e) => navigateFromLink(e, service.route, onNavigate)}
            className="group flex flex-col justify-between gap-6 bg-[#FFFFFF] p-5 transition-colors duration-150 hover:bg-[#F6F6F3] sm:p-7"
          >
            <div>
              <span className="tabular-nums text-xs font-semibold text-[#B84A14]">
                {service.number}
              </span>
              <h3 className="mt-3 font-['Manrope'] text-lg font-bold leading-snug tracking-[-0.02em] text-[#0F2233] transition-colors group-hover:text-[#B84A14]">
                {service.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2233] transition-colors group-hover:text-[#B84A14]">
              <span>Explorer</span>
              <ArrowRight
                className="h-4 w-4 text-[#B84A14] transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

const EditorialImg: React.FC<{
  asset: { src: string; srcSet: string; width: number; height: number; alt: string };
  priority?: boolean;
  className?: string;
  sizes?: string;
}> = ({ asset, priority = false, className = '', sizes = '(min-width: 1024px) 50vw, 100vw' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={asset.alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-[#0F2233] p-6 text-center text-[#F6F6F3] ${className}`}
      >
        <div className="mb-3 h-px w-10 bg-[#DC7F43]" />
        <p className="max-w-xs text-sm font-medium text-[#F6F6F3]">{asset.alt}</p>
        <p className="mt-1 text-xs text-[#CBD4DC]">Visuel temporairement indisponible</p>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      srcSet={asset.srcSet}
      sizes={sizes}
      width={asset.width}
      height={asset.height}
      alt={asset.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

const HOME_SERVICES_META = [
  {
    index: '01',
    scope: 'Au sol',
    cta: 'Structurer les zones',
    image: {
      src: '/images/expertise-floor-marking.webp',
      srcSet: '/images/expertise-floor-marking-960.webp 960w, /images/expertise-floor-marking.webp 1376w',
      width: 1376,
      height: 768,
      alt: 'Marquage au sol industriel jaune et blanc délimitant les passages piétons et les voies engins sur béton lissé',
    },
  },
  {
    index: '02',
    scope: 'À hauteur de vue',
    cta: 'Clarifier les repères',
    image: {
      src: '/images/expertise-industrial-signage.webp',
      srcSet: '/images/expertise-industrial-signage-960.webp 960w, /images/expertise-industrial-signage.webp 1200w',
      width: 1200,
      height: 896,
      alt: 'Panneaux de signalétique industrielle minimalistes et pictogrammes de sécurité fixés sur un poteau en béton',
    },
  },
  {
    index: '03',
    scope: 'En plan',
    cta: 'Visualiser les flux',
    image: {
      src: '/images/expertise-traffic-plan.webp',
      srcSet: '/images/expertise-traffic-plan-960.webp 960w, /images/expertise-traffic-plan.webp 1200w',
      width: 1200,
      height: 896,
      alt: 'Plan de circulation industriel détaillé sur table d’étude avec voies engins et cheminements piétons',
    },
  },
];

const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Partir des usages réels du site',
    desc: 'Les déplacements piétons, engins, quais et zones de stockage sont analysés avant toute préconisation de tracé ou de support.',
  },
  {
    number: '02',
    title: 'Une approche visuelle cohérente',
    desc: 'Plan de circulation, marquage au sol et signalétique sont pensés ensemble pour éviter les informations contradictoires sur le terrain.',
  },
  {
    number: '03',
    title: 'Ancrage local à Casablanca-Settat',
    desc: 'SARL marocaine créée en 2014 et basée à Casablanca, avec un périmètre d’intervention couvrant la région et les zones voisines.',
  },
  {
    number: '04',
    title: 'Périmètre cadré avant intervention',
    desc: 'Les supports, formats, phasages et validations HSE sont examinés avec vos équipes afin de correspondre aux contraintes d’exploitation.',
  },
];

const HomePage: React.FC<{
  onNavigate: (route: CanonicalRoute) => void;
  contactPrefill: ContactPrefill | null;
}> = ({ onNavigate, contactPrefill }) => {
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
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const homeFaqItems = [
    ...FAQ_GROUPS[0].items.slice(0, 3),
    FAQ_GROUPS[1].items[0],
    FAQ_GROUPS[1].items[1],
  ];

  return (
    <>
      {/* 1. Flagship Architectural B2B Hero */}
      <section
        id="accueil"
        aria-labelledby="home-hero-title"
        className="home-hero relative overflow-hidden bg-[#0A1824] text-[#F6F6F3]"
      >
        {/* Full-bleed desktop architectural backdrop */}
        {!heroImgFailed && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
            <img
              src="/images/hero-industrial-facility.webp"
              srcSet="/images/hero-industrial-facility-960.webp 960w, /images/hero-industrial-facility.webp 1376w"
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

        {/* Subtle architectural hairline frame accents on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden border-b border-[#F6F6F3]/10 lg:block"
        />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between px-5 pt-9 pb-0 sm:px-8 sm:pt-14 lg:min-h-[680px] lg:pt-20 xl:min-h-[720px]">
          <div className="max-w-[650px] pb-8 sm:pb-12 lg:my-auto lg:pb-14">
            <p className="editorial-eyebrow text-[#E9A274]">
              RIAS Concept · Organisation visuelle industrielle
            </p>

            <h1
              id="home-hero-title"
              className="mt-5 font-['Manrope'] font-bold text-[#F6F6F3]"
            >
              Organisation visuelle{' '}
              <span className="block text-[#E9A274]">industrielle au Maroc</span>
            </h1>

            <p className="mt-5 font-['Manrope'] text-lg font-medium leading-[1.35] tracking-[-0.015em] text-[#F6F6F3]/95 sm:text-[1.3rem]">
              Des espaces industriels lisibles. Des circulations mieux organisées.
            </p>

            <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.68] text-[#CBD4DC] sm:text-base">
              RIAS Concept accompagne les usines, entrepôts et plateformes logistiques au Maroc dans
              l’organisation de leurs espaces et de leurs flux. À partir des usages et des contraintes
              du site, nous articulons plans de circulation, marquage au sol industriel et signalétique
              pour rendre les zones, les parcours et les repères opérationnels plus lisibles. Basés à
              Casablanca, nous intervenons prioritairement dans la région Casablanca-Settat.
            </p>

            <div className="home-hero-actions mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact-accueil"
                onClick={(e) => {
                  trackEvent('cta_click', { cta_name: 'hero_project', placement: 'hero' });
                  scrollToSection('contact-accueil')(e);
                }}
                className="home-hero-cta inline-flex min-h-12 max-w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#DC7F43] px-5 text-center text-sm font-semibold leading-snug text-[#0A1824] hover:bg-[#F6F6F3] sm:whitespace-nowrap sm:px-6"
              >
                Étudier mon site industriel
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#expertises"
                onClick={(e) => {
                  trackEvent('cta_click', { cta_name: 'hero_expertises', placement: 'hero' });
                  scrollToSection('expertises')(e);
                }}
                className="home-hero-cta inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/28 bg-[#0A1824]/35 px-5 text-center text-sm font-semibold leading-snug text-[#F6F6F3] backdrop-blur-[2px] hover:border-[#F6F6F3] hover:bg-[#F6F6F3]/12 sm:whitespace-nowrap"
              >
                Découvrir nos expertises
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#CBD4DC]">
              <a
                href={COMPANY.phoneHref}
                onClick={() => trackEvent('phone_click', { placement: 'home_hero' })}
                className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-[#F6F6F3]"
              >
                <Phone className="h-4 w-4 text-[#E9A274]" aria-hidden="true" />
                <span className="tabular-nums font-semibold text-[#F6F6F3]">
                  {COMPANY.phoneDisplay}
                </span>
              </a>
              <span aria-hidden="true" className="hidden h-3.5 w-px bg-[#F6F6F3]/22 sm:inline-block" />
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'home_hero' })}
                className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-[#F6F6F3]"
              >
                <MessageCircle className="h-4 w-4 text-[#E9A274]" aria-hidden="true" />
                <span className="font-semibold text-[#F6F6F3]">WhatsApp direct</span>
              </a>
            </div>
          </div>

          {/* Mobile & tablet framed architectural visual */}
          {!heroImgFailed && (
            <figure className="m-0 mb-8 lg:hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#F6F6F3]/15 bg-[#0F2233]">
                <img
                  src="/images/hero-industrial-facility.webp"
                  srcSet="/images/hero-industrial-facility-960.webp 960w, /images/hero-industrial-facility.webp 1376w"
                  sizes="100vw"
                  width={1376}
                  height={768}
                  alt="Allées industrielles et marquage au sol structurant les circulations piétons et engins"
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

          {/* Integrated verified identity & expertise shortcut rail */}
          <div className="grid border-t border-[#F6F6F3]/15 lg:grid-cols-12 lg:items-center">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 py-5 sm:grid-cols-4 sm:gap-x-8 lg:col-span-7 lg:py-6 xl:col-span-8">
              <div>
                <dt className="text-[11px] font-medium tracking-[0.02em] text-[#CBD4DC]/75">
                  Structure juridique
                </dt>
                <dd className="mt-1 font-['Manrope'] text-sm font-semibold text-[#F6F6F3] sm:text-[15px]">
                  {COMPANY.legalForm}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.02em] text-[#CBD4DC]/75">
                  Année de création
                </dt>
                <dd className="mt-1 tabular-nums font-['Manrope'] text-sm font-semibold text-[#F6F6F3] sm:text-[15px]">
                  {COMPANY.foundedYear}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.02em] text-[#CBD4DC]/75">
                  Implantation
                </dt>
                <dd className="mt-1 font-['Manrope'] text-sm font-semibold text-[#F6F6F3] sm:text-[15px]">
                  {COMPANY.addressLocality}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.02em] text-[#CBD4DC]/75">
                  Zone prioritaire
                </dt>
                <dd className="mt-1 font-['Manrope'] text-sm font-semibold text-[#F6F6F3] sm:text-[15px]">
                  Casablanca-Settat
                </dd>
              </div>
            </dl>

            <nav
              aria-label="Accès rapide aux expertises"
              className="hidden items-center justify-end gap-6 border-l border-[#F6F6F3]/15 py-6 pl-8 lg:col-span-5 lg:flex xl:col-span-4"
            >
              {[
                { num: '01', label: 'Marquage', route: '/marquage-au-sol-industriel/' as CanonicalRoute },
                { num: '02', label: 'Signalétique', route: '/signaletique-industrielle/' as CanonicalRoute },
                { num: '03', label: 'Plans', route: '/plans-circulation-industrielle/' as CanonicalRoute },
              ].map((item) => (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={linkTo(item.route)}
                  className="group inline-flex min-h-10 shrink-0 items-baseline gap-1.5 whitespace-nowrap text-sm font-medium text-[#CBD4DC] transition-colors hover:text-[#F6F6F3]"
                >
                  <span className="tabular-nums text-[11px] font-semibold text-[#E9A274]">
                    {item.num}
                  </span>
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#E9A274]">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* 2. Core Services — Asymmetric B2B Architectural Bento Showcase */}
      <section
        id="expertises"
        aria-labelledby="services-title"
        className="bg-[#FFFFFF] py-14 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 grid gap-6 border-b border-[#0F2233]/12 pb-10 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-[#B84A14]">Nos expertises</p>
              <h2
                id="services-title"
                className="mt-4 max-w-[20ch] font-['Manrope'] font-bold text-[#0F2233]"
              >
                Trois leviers complémentaires pour des sites mieux organisés.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-base leading-[1.65] text-[#3B4954]">
                Le plan organise les déplacements, le marquage matérialise les parcours au sol et la
                signalétique rend les zones et consignes immédiatement lisibles.
              </p>
              <a
                href="/expertises/"
                onClick={linkTo('/expertises/')}
                className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
              >
                Voir la vue d’ensemble
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Row 1 — Flagship Marquee Feature (01 · Marquage au sol industriel) */}
          {(() => {
            const featured = SERVICES[0];
            const featuredMeta = HOME_SERVICES_META[0];
            return (
              <article className="group grid overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#F6F6F3] transition-colors duration-200 hover:border-[#B84A14]/55 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
                <figure className="relative m-0 aspect-[16/9] overflow-hidden bg-[#0A1824] lg:aspect-auto lg:min-h-[420px]">
                  <EditorialImg
                    asset={featuredMeta.image}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                  />
                </figure>

                <div className="flex flex-col justify-between p-5 sm:p-9 lg:p-11">
                  <div>
                    <div className="flex items-baseline gap-2 text-xs font-medium text-[#52616C]">
                      <span className="tabular-nums font-semibold text-[#B84A14]">
                        {featuredMeta.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredMeta.scope}</span>
                    </div>

                    <h3 className="mt-4 font-['Manrope'] text-[1.65rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2233] sm:text-[2rem]">
                      {featured.shortTitle}
                    </h3>
                    <p className="mt-3.5 text-[15px] leading-[1.65] text-[#3B4954]">
                      {featured.summary}
                    </p>

                    <ul className="mt-6 divide-y divide-[#0F2233]/10 border-y border-[#0F2233]/10">
                      {featured.solutions.map((item, sIdx) => (
                        <li
                          key={item.title}
                          className="flex items-baseline gap-3 py-2.5 text-[13.5px] font-medium text-[#0F2233]"
                        >
                          <span className="tabular-nums text-[11px] font-semibold text-[#B84A14]">
                            0{sIdx + 1}
                          </span>
                          <span>{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <a
                      href={featured.route}
                      onClick={(e) => {
                        trackEvent('cta_click', {
                          cta_name: `service_${featured.id}`,
                          placement: 'home_services',
                        });
                        linkTo(featured.route)(e);
                      }}
                      className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#0F2233] px-5 py-2.5 text-sm font-semibold text-[#F6F6F3] transition-colors duration-150 hover:bg-[#B84A14]"
                    >
                      <span>{featuredMeta.cta}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })()}

          {/* Row 2 — Paired Editorial Capabilities (02 & 03) */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {SERVICES.slice(1).map((service, idx) => {
              const meta = HOME_SERVICES_META[idx + 1];
              return (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] transition-colors duration-200 hover:border-[#B84A14]/55"
                >
                  <figure className="relative m-0 aspect-[16/10] w-full overflow-hidden bg-[#0F2233]">
                    <EditorialImg
                      asset={meta.image}
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                    />
                  </figure>

                  <div className="flex flex-1 flex-col p-5 sm:p-8">
                    <div className="flex items-baseline gap-2 text-xs font-medium text-[#52616C]">
                      <span className="tabular-nums font-semibold text-[#B84A14]">
                        {meta.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.scope}</span>
                    </div>

                    <h3 className="mt-3.5 font-['Manrope'] text-[1.45rem] font-bold leading-[1.16] tracking-[-0.025em] text-[#0F2233] sm:text-[1.6rem]">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#3B4954]">
                      {service.summary}
                    </p>

                    <ul className="mt-6 divide-y divide-[#0F2233]/10 border-t border-[#0F2233]/10">
                      {service.solutions.slice(0, 3).map((item, sIdx) => (
                        <li
                          key={item.title}
                          className="flex items-baseline gap-3 py-2.5 text-[13.5px] font-medium text-[#0F2233]"
                        >
                          <span className="tabular-nums text-[11px] font-semibold text-[#B84A14]">
                            0{sIdx + 1}
                          </span>
                          <span>{item.title}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <a
                        href={service.route}
                        onClick={(e) => {
                          trackEvent('cta_click', {
                            cta_name: `service_${service.id}`,
                            placement: 'home_services',
                          });
                          linkTo(service.route)(e);
                        }}
                        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#0F2233] transition-colors group-hover:text-[#B84A14]"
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

          {/* Anchored Midnight-Steel Continuity Band */}
          <div className="mt-6 flex flex-col gap-6 rounded-[6px] bg-[#0F2233] px-5 py-6 text-[#F6F6F3] sm:px-9 sm:py-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-eyebrow text-[#E9A274]">Suivi &amp; remise en état</p>
              <h3 className="mt-3 font-['Manrope'] text-xl font-bold tracking-[-0.02em] text-[#F6F6F3] sm:text-[1.45rem]">
                Maintenance et rénovation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD4DC] sm:text-[15px]">
                Reprise, remise en état et adaptation des marquages et dispositifs de signalétique
                existants après usure ou réaménagement.
              </p>
            </div>
            <a
              href="#contact-accueil"
              onClick={scrollToSection('contact-accueil')}
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-semibold leading-snug text-[#0A1824] transition-colors duration-150 hover:bg-[#F6F6F3] sm:w-auto sm:whitespace-nowrap sm:px-6"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Target Industrial Sectors — Asymmetric Visual + Complete 6-Sector Index */}
      <section
        id="secteurs"
        aria-labelledby="sectors-title"
        className="border-t border-[#0F2233]/10 bg-[#F6F6F3] py-14 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 grid gap-6 border-b border-[#0F2233]/12 pb-10 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-[#B84A14]">Environnements ciblés</p>
              <h2
                id="sectors-title"
                className="mt-4 max-w-[20ch] font-['Manrope'] font-bold text-[#0F2233]"
              >
                Conçu pour les usines et les plateformes logistiques.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-base leading-[1.65] text-[#3B4954]">
                Nous intervenons sur les environnements où les déplacements, les zones de travail et
                les repères visuels doivent rester lisibles dans la durée.
              </p>
              <a
                href="/secteurs/"
                onClick={linkTo('/secteurs/')}
                className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
              >
                Découvrir tous les secteurs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <figure className="m-0 overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0A1824]">
                <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[3/4]">
                  <EditorialImg
                    asset={{
                      src: '/images/sector-industrial-hall.webp',
                      srcSet: '/images/sector-industrial-hall-640.webp 640w, /images/sector-industrial-hall.webp 896w',
                      width: 896,
                      height: 1200,
                      alt: 'Allée industrielle structurée par un marquage au sol jaune et blanc entre zones de production et de circulation',
                    }}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#0F2233]/12 border-y border-[#0F2233]/12">
                {SECTORS.map((sector) => (
                  <article
                    key={sector.number}
                    className="group grid gap-3 py-6 transition-colors duration-150 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:py-7"
                  >
                    <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14] sm:pt-1">
                      {sector.number}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <h3 className="font-['Manrope'] text-lg font-bold leading-snug tracking-[-0.02em] text-[#0F2233] sm:text-[1.25rem]">
                          {sector.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#52616C] sm:text-[13px]">
                        {sector.env}
                      </p>
                      <p className="mt-2.5 max-w-2xl text-sm leading-[1.65] text-[#3B4954]">
                        {sector.needs}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Method Band — Midnight-Steel Panorama & 4-Step Operational Sequence */}
      <section
        id="methode"
        aria-labelledby="method-title"
        className="bg-[#0A1824] py-14 text-[#F6F6F3] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 grid gap-6 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-[#E9A274]">Notre méthode</p>
              <h2
                id="method-title"
                className="mt-4 max-w-[20ch] font-['Manrope'] font-bold text-[#F6F6F3]"
              >
                Du terrain à une lecture{' '}
                <span className="text-[#E9A274]">qui tient dans la durée.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-[1.65] text-[#CBD4DC] lg:col-span-5 lg:pb-1">
              Nous partons du fonctionnement réel du site pour cadrer les interventions, les valider
              avec vos équipes et contrôler le rendu sur place.
            </p>
          </div>

          <figure className="m-0 overflow-hidden rounded-[6px] border border-[#F6F6F3]/14 bg-[#0F2233]">
            <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
              <EditorialImg
                asset={{
                  src: '/images/method-site-review.webp',
                  srcSet: '/images/method-site-review-960.webp 960w, /images/method-site-review.webp 1376w',
                  width: 1376,
                  height: 768,
                  alt: 'Table d’étude industrielle avec plan de circulation, mètre laser et casque de sécurité dans un entrepôt',
                }}
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </figure>

          <div className="method-grid mt-10 grid border-y border-[#F6F6F3]/15 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((item, idx) => (
              <article
                key={item.step}
                className={`group flex flex-col py-8 transition-colors duration-150 lg:py-9 ${
                  idx > 0
                    ? 'border-t border-[#F6F6F3]/15 sm:border-t-0 lg:border-l lg:pl-7'
                    : ''
                } ${idx === 1 ? 'sm:border-l sm:border-[#F6F6F3]/15 sm:pl-7' : ''} ${
                  idx === 2 ? 'sm:border-t sm:border-[#F6F6F3]/15 lg:border-t-0' : ''
                } ${
                  idx === 3
                    ? 'sm:border-l sm:border-t sm:border-[#F6F6F3]/15 sm:pl-7 lg:border-t-0'
                    : ''
                } ${idx < 3 ? 'lg:pr-7' : ''} ${idx % 2 === 0 ? 'sm:pr-7' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="tabular-nums font-['Manrope'] text-2xl font-bold text-[#E9A274]">
                    {item.step}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-[#F6F6F3]/14" />
                </div>
                <h3 className="mt-5 font-['Manrope'] text-lg font-bold leading-snug text-[#F6F6F3]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#CBD4DC]">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-[#CBD4DC]">
              Observer · Concevoir · Déployer · Vérifier
            </p>
            <a
              href="/methodologie/"
              onClick={linkTo('/methodologie/')}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-semibold text-[#E9A274] transition-colors hover:text-[#F6F6F3]"
            >
              Découvrir le détail de la méthode
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Factual Differentiators — Asymmetric 2×2 Architectural Matrix */}
      <section
        aria-labelledby="differentiators-title"
        className="border-b border-[#0F2233]/10 bg-[#ECEEEB] py-14 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:sticky lg:top-24 lg:col-span-4">
              <p className="editorial-eyebrow text-[#B84A14]">Pourquoi RIAS Concept</p>
              <h2
                id="differentiators-title"
                className="mt-4 font-['Manrope'] text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2233]"
              >
                Une démarche pragmatique, adaptée aux contraintes industrielles.
              </h2>
              <a
                href="/a-propos/"
                onClick={linkTo('/a-propos/')}
                className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
              >
                En savoir plus sur l’entreprise
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 sm:grid-cols-2 lg:col-span-8">
              {DIFFERENTIATORS.map((item) => (
                <div
                  key={item.number}
                  className="flex flex-col bg-[#FFFFFF] p-5 sm:p-8"
                >
                  <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14]">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-['Manrope'] text-lg font-bold leading-snug tracking-[-0.015em] text-[#0F2233]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#3B4954]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Conversion Contact Section — Architectural Split Panel */}
      <section
        id="contact-accueil"
        aria-labelledby="contact-home-title"
        className="bg-[#FFFFFF] py-14 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="overflow-hidden rounded-[6px] border border-[#0F2233]/12 border-t-2 border-t-[#DC7F43] bg-[#0A1824] text-[#F6F6F3]">
            <div className="grid items-stretch lg:grid-cols-[0.86fr_1.14fr]">
              <div className="flex min-w-0 flex-col justify-between p-5 sm:p-10 lg:p-12">
                <div>
                  <p className="editorial-eyebrow text-[#E9A274]">
                    Parlons de votre espace
                  </p>
                  <h2
                    id="contact-home-title"
                    className="mt-4 max-w-[16ch] font-['Manrope'] text-[clamp(1.9rem,3.3vw,2.75rem)] font-bold leading-[1.07] tracking-[-0.03em] text-[#F6F6F3]"
                  >
                    Un projet de marquage, de panneaux ou de circulation ?
                  </h2>
                  <p className="mt-5 max-w-md text-[15px] leading-[1.68] text-[#CBD4DC] sm:text-base">
                    Ville, type de site et besoin : ces trois éléments suffisent pour amorcer l’étude.
                    Un plan ou des photos peuvent compléter votre demande, sans être obligatoires.
                  </p>

                  <div className="mt-8 border-t border-[#F6F6F3]/14 pt-6">
                    <h3 className="font-['Manrope'] text-sm font-semibold text-[#F6F6F3]">
                      Pour préparer l’échange
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-[1.65] text-[#CBD4DC]">
                      Précisez les zones concernées et les flux à organiser : piétons, chariots ou camions.
                    </p>
                  </div>
                </div>

                <div className="mt-10 grid gap-3 border-t border-[#F6F6F3]/14 pt-6 text-sm text-[#F6F6F3]">
                  <a
                    href={COMPANY.phoneHref}
                    onClick={() => trackEvent('phone_click', { placement: 'home_contact_panel' })}
                    className="inline-flex min-h-10 w-fit max-w-full items-center gap-3 transition-colors hover:text-[#E9A274]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#DC7F43]" aria-hidden="true" />
                    <span className="tabular-nums whitespace-nowrap font-medium">{COMPANY.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    onClick={() => trackEvent('email_click', { placement: 'home_contact_panel' })}
                    className="inline-flex min-h-10 w-fit max-w-full items-center gap-3 break-all transition-colors hover:text-[#E9A274]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#DC7F43]" aria-hidden="true" />
                    <span className="font-medium">{COMPANY.email}</span>
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { placement: 'home_contact_panel' })}
                    className="inline-flex min-h-10 w-fit max-w-full items-center gap-3 transition-colors hover:text-[#E9A274]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#DC7F43]" aria-hidden="true" />
                    <span className="font-medium">WhatsApp direct</span>
                  </a>
                  <p className="inline-flex min-h-10 items-center gap-3 text-[#CBD4DC]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#DC7F43]" aria-hidden="true" />
                    <span>{COMPANY.addressLocality} · Casablanca-Settat</span>
                  </p>
                </div>
              </div>

              <div className="min-w-0 bg-[#F6F6F3]/[0.04] p-3 sm:p-8 lg:border-l lg:border-[#F6F6F3]/12 lg:p-10">
                <ContactForm prefill={contactPrefill} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ & Practical Resources */}
      <section
        id="questions"
        aria-labelledby="faq-title"
        className="border-t border-[#0F2233]/10 bg-[#F6F6F3] py-14 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-4">
              <p className="editorial-eyebrow text-[#B84A14]">Questions fréquentes</p>
              <h2
                id="faq-title"
                className="mt-4 font-['Manrope'] font-bold text-[#0F2233]"
              >
                Avant de lancer votre projet
              </h2>
              <p className="mt-4 max-w-sm text-base leading-[1.65] text-[#3B4954]">
                Quelques réponses pour comprendre le périmètre des interventions et la manière
                d’aborder une demande.
              </p>
              <a
                href="/faq/"
                onClick={linkTo('/faq/')}
                className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
              >
                Consulter toute la FAQ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="min-w-0 lg:col-span-8">
              <AccordionList idPrefix="home-faq" items={homeFaqItems} />
            </div>
          </div>

          <div className="mt-14 border-t border-[#0F2233]/12 pt-12 sm:mt-24 sm:pt-20">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="editorial-eyebrow text-[#B84A14]">Ressources pratiques</p>
                <h2 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.025em] text-[#0F2233] sm:text-3xl">
                  Guides utiles pour préparer vos sites
                </h2>
              </div>
              <a
                href="/ressources/"
                onClick={linkTo('/ressources/')}
                className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
              >
                Lire tous les guides
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {GUIDES.map((guide) => (
                <a
                  key={guide.id}
                  href={guide.route}
                  onClick={linkTo(guide.route)}
                  className="group flex flex-col rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] p-5 transition-colors duration-200 hover:border-[#B84A14]/55 sm:p-8"
                >
                  <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52616C]">
                    <span className="font-semibold text-[#B84A14]">{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.formatLabel}</span>
                  </p>
                  <h3 className="mt-3 font-['Manrope'] text-lg font-bold leading-snug tracking-[-0.02em] text-[#0F2233] transition-colors group-hover:text-[#B84A14] sm:text-[1.2rem]">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-[1.65] text-[#3B4954]">
                    {guide.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0F2233] transition-colors group-hover:text-[#B84A14]">
                    Lire le guide
                    <ArrowRight
                      className="h-4 w-4 text-[#B84A14] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ))}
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

const ExpertisesPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <PageHero
      className="page-hero-expertise"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Expertises' }]}
      eyebrow="Nos expertises"
      title={ROUTE_META['/expertises/'].h1}
      lead="Trois expertises complémentaires qui s’articulent autour d’un même objectif : rendre les circulations, zones opérationnelles et consignes immédiatement lisibles."
      image={{
        src: IMAGES.hero.src,
        srcSet: IMAGES.hero.srcSet,
        alt: IMAGES.hero.alt,
        width: IMAGES.hero.width,
        height: IMAGES.hero.height,
        objectPosition: 'object-right',
      }}
      actions={
        <>
          <a
            href="/contact/"
            onClick={(e) => {
              trackEvent('cta_click', { cta_name: 'expertises_hero_contact', placement: 'page_hero' });
              navigateFromLink(e, '/contact/', onNavigate);
            }}
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-bold leading-snug text-[#0A1824] transition-colors hover:bg-[#E9A274] sm:whitespace-nowrap sm:px-6"
          >
            Demander une étude
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <a
            href="/methodologie/"
            onClick={(e) => navigateFromLink(e, '/methodologie/', onNavigate)}
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/28 px-5 py-3 text-center text-sm font-semibold leading-snug text-[#F6F6F3] transition-colors hover:border-[#F6F6F3] hover:bg-[#F6F6F3]/10 sm:whitespace-nowrap"
          >
            Notre méthodologie
          </a>
        </>
      }
      bottomRail={
        <nav
          aria-label="Aller à une expertise"
          className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#F6F6F3]/14 py-5 text-sm"
        >
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#expertise-${service.id}`}
              className="group inline-flex min-h-9 items-baseline gap-2 font-medium text-[#CBD4DC] transition-colors hover:text-[#F6F6F3]"
            >
              <span className="tabular-nums text-[11px] font-semibold text-[#E9A274]">
                {service.number}
              </span>
              <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#E9A274]">
                {service.shortTitle}
              </span>
            </a>
          ))}
        </nav>
      }
    />

    {SERVICES.map((service, idx) => (
      <section
        id={`expertise-${service.id}`}
        key={service.id}
        className={`scroll-mt-20 border-t border-[#0F2233]/10 py-16 sm:py-24 ${
          idx % 2 === 1 ? 'bg-[#F6F6F3]' : 'bg-[#FFFFFF]'
        }`}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
            <OptimizedImage
              asset={service.image}
              priority={idx === 0}
              showCaption={false}
              aspectClass="aspect-[16/10]"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
          </div>
          <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
            <div className="flex items-baseline gap-2 text-xs font-medium text-[#52616C]">
              <span className="tabular-nums font-semibold text-[#B84A14]">
                Expertise {service.number}
              </span>
            </div>
            <h2 className="mt-3 font-['Manrope'] text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2233]">
              {service.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.68] text-[#3B4954]">
              {service.summary}
            </p>
            <ul className="mt-7 divide-y divide-[#0F2233]/10 border-y border-[#0F2233]/10">
              {service.solutions.map((sol, sIdx) => (
                <li
                  key={sol.title}
                  className="flex items-baseline gap-3.5 py-3 text-sm font-medium text-[#0F2233]"
                >
                  <span className="tabular-nums text-[11px] font-semibold text-[#B84A14]">
                    0{sIdx + 1}
                  </span>
                  <span>{sol.title}</span>
                </li>
              ))}
            </ul>
            <a
              href={service.route}
              onClick={(e) => navigateFromLink(e, service.route, onNavigate)}
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#0F2233] px-6 py-3 text-sm font-semibold text-[#F6F6F3] transition-colors duration-150 hover:bg-[#B84A14]"
            >
              Découvrir « {service.shortTitle} »
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    ))}

    <ClosingCTA onNavigate={onNavigate} ctaName="expertises_closing" />
  </>
);

const ServicePage: React.FC<{
  service: ServiceDetail;
  onNavigate: (route: CanonicalRoute) => void;
  onContactRequest: (service: string, message: string) => void;
}> = ({ service, onNavigate, onContactRequest }) => (
  <>
    <PageHero
      className="page-hero-service"
      onNavigate={onNavigate}
      breadcrumb={[
        { label: 'Accueil', route: '/' },
        { label: 'Expertises', route: '/expertises/' },
        { label: service.shortTitle },
      ]}
      eyebrow={<span className="tabular-nums">Expertise {service.number}</span>}
      title={ROUTE_META[service.route].h1}
      lead={service.summary}
      image={{
        src: service.image.src,
        srcSet: service.image.srcSet,
        alt: service.image.alt,
        width: service.image.width,
        height: service.image.height,
        objectPosition: 'object-[68%_center]',
      }}
      actions={
        <>
          <a
            href="/contact/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              trackEvent('cta_click', {
                cta_name: `service_${service.id}`,
                placement: 'service_hero',
              });
              const serviceLabel = {
                marquage: 'Marquage au sol industriel',
                signaletique: 'Signalétique industrielle et professionnelle',
                plans: 'Plans de circulation et organisation des flux',
              }[service.id];
              onContactRequest(
                serviceLabel,
                `Je souhaite échanger sur ${service.shortTitle.toLowerCase()} pour mon site. Je peux préciser la ville, la surface et les contraintes d’exploitation.`
              );
            }}
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-bold leading-snug text-[#0A1824] transition-colors duration-150 hover:bg-[#E9A274] sm:whitespace-nowrap sm:px-6"
          >
            <span>{service.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <a
            href="#enjeux-service"
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/28 px-5 py-3 text-center text-sm font-semibold leading-snug text-[#F6F6F3] transition-colors duration-150 hover:border-[#F6F6F3] hover:bg-[#F6F6F3]/10 sm:whitespace-nowrap"
          >
            Enjeux &amp; livrables
          </a>
        </>
      }
      bottomRail={
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#F6F6F3]/14 py-4 text-xs text-[#CBD4DC]">
          <span className="inline-flex items-baseline gap-2">
            <span className="tabular-nums font-['Manrope'] font-bold text-[#E9A274]">01</span>
            <span>Intervention {COMPANY.addressLocality} &amp; Maroc</span>
          </span>
          <span className="inline-flex items-baseline gap-2">
            <span className="tabular-nums font-['Manrope'] font-bold text-[#E9A274]">02</span>
            <span>Périmètre cadré avant déploiement</span>
          </span>
          <span className="inline-flex items-baseline gap-2">
            <span className="tabular-nums font-['Manrope'] font-bold text-[#E9A274]">03</span>
            <span>Validation avec l’exploitant</span>
          </span>
        </div>
      }
    />

    <section
      id="enjeux-service"
      className="scroll-mt-20 border-b border-[#0F2233]/10 bg-[#ECEEEB] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <p className="editorial-eyebrow text-[#B84A14]">Diagnostic terrain</p>
          <h2 className="mt-4 font-['Manrope'] text-2xl font-bold leading-[1.14] tracking-[-0.028em] text-[#0F2233] sm:text-3xl">
            Enjeux courants rencontrés sur site
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 sm:grid-cols-2 lg:col-span-8">
          {service.problems.map((problem, idx) => (
            <div key={problem} className="bg-[#FFFFFF] p-5 sm:p-7">
              <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14]">
                0{idx + 1}
              </span>
              <p className="mt-3 text-sm leading-[1.68] text-[#0F2233]">{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-[#FFFFFF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 border-b border-[#0F2233]/12 pb-8">
          <p className="editorial-eyebrow text-[#B84A14]">Périmètre d’intervention</p>
          <h2 className="mt-4 font-['Manrope'] text-2xl font-bold tracking-[-0.028em] text-[#0F2233] sm:text-3xl">
            Ce que couvre notre intervention
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {service.solutions.map((sol, idx) => (
            <div
              key={sol.title}
              className="rounded-[6px] border border-[#0F2233]/12 bg-[#F6F6F3] p-5 sm:p-8"
            >
              <span className="tabular-nums text-xs font-semibold text-[#B84A14]">
                0{idx + 1}
              </span>
              <h3 className="mt-3 font-['Manrope'] text-xl font-bold tracking-[-0.02em] text-[#0F2233]">
                {sol.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-[#3B4954]">{sol.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[6px] border border-[#0F2233]/12 bg-[#0A1824] p-5 text-[#F6F6F3] sm:p-10">
          <div className="max-w-3xl">
            <p className="editorial-eyebrow text-[#E9A274]">Supports &amp; documents</p>
            <h3 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.025em] text-[#F6F6F3]">
              Livrables possibles
            </h3>
            <p className="mt-2.5 text-sm leading-[1.68] text-[#CBD4DC]">
              Les documents et supports remis sont définis selon le périmètre retenu, les données disponibles et les validations du site. La liste ci-dessous présente des exemples, pas un engagement automatique pour chaque intervention.
            </p>
          </div>
          <ul className="mt-7 grid gap-x-8 divide-y divide-[#F6F6F3]/12 border-t border-[#F6F6F3]/12 sm:grid-cols-2">
            {service.deliverables.map((item, dIdx) => (
              <li
                key={item}
                className="flex items-baseline gap-3.5 py-3.5 text-sm leading-relaxed text-[#F6F6F3]"
              >
                <span aria-hidden="true" className="tabular-nums text-xs font-semibold text-[#E9A274]">
                  0{dIdx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 lg:grid-cols-3">
          <div className="bg-[#FFFFFF] p-5 sm:p-7">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B84A14]">
              Zones d’application
            </h3>
            <ul className="mt-4 divide-y divide-[#0F2233]/8 text-sm text-[#3B4954]">
              {service.applications.map((item) => (
                <li key={item} className="py-2.5 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#FFFFFF] p-5 sm:p-7">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B84A14]">
              Précisions techniques
            </h3>
            <ul className="mt-4 divide-y divide-[#0F2233]/8 text-sm leading-relaxed text-[#3B4954]">
              {service.technicalNotes.map((item) => (
                <li key={item} className="py-2.5 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#F6F6F3] p-5 sm:p-7">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B84A14]">
              Bénéfices recherchés
            </h3>
            <ul className="mt-4 divide-y divide-[#0F2233]/10 text-sm font-medium text-[#0F2233]">
              {service.benefits.map((item) => (
                <li key={item} className="py-2.5 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="border-y border-[#0F2233]/10 bg-[#F6F6F3] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <p className="editorial-eyebrow text-[#B84A14]">Préparer votre demande</p>
          <h2 className="mt-4 font-['Manrope'] text-2xl font-bold leading-[1.14] tracking-[-0.028em] text-[#0F2233] sm:text-3xl">
            Les informations utiles pour cadrer votre projet
          </h2>
          <p className="mt-4 text-sm leading-[1.68] text-[#3B4954] sm:text-base">
            Vous n’avez pas besoin d’un dossier complet pour commencer. Quelques informations permettent de comprendre le site, de préciser le périmètre et d’identifier les éléments à vérifier.
          </p>
          <a
            href="/contact/"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              event.preventDefault();
              trackEvent('cta_click', { cta_name: 'service_checklist', service_id: service.id, placement: 'service_checklist' });
              onContactRequest(
                service.title,
                `Je souhaite cadrer un projet de ${service.title.toLowerCase()}. Voici les éléments que je peux partager : ville et type de site, zones concernées, plans ou croquis, photos et contraintes d’exploitation. Je souhaite être accompagné pour préciser le périmètre.`
              );
            }}
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#0F2233] px-6 py-3 text-sm font-semibold text-[#F6F6F3] transition-colors duration-150 hover:bg-[#B84A14]"
          >
            Préparer mon étude
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] p-5 sm:p-9 lg:col-span-7">
          <h3 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
            Pour un premier échange, rassemblez si possible :
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {service.preparationChecklist.map((item, index) => (
              <li
                key={item}
                className="flex items-baseline gap-3 border-t border-[#0F2233]/10 pt-3.5 text-sm leading-relaxed text-[#0F2233]"
              >
                <span className="tabular-nums text-xs font-bold text-[#B84A14]" aria-hidden="true">
                  0{index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-[#0F2233]/10 pt-4 text-xs leading-relaxed text-[#52616C]">
            Un plan, des photos ou une estimation de surface sont utiles, mais restent facultatifs pour une première prise de contact.
          </p>
        </div>
      </div>
    </section>

    <section className="bg-[#FFFFFF] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="editorial-eyebrow text-[#B84A14]">FAQ dédiée</p>
          <h2 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.025em] text-[#0F2233] sm:text-3xl">
            Questions fréquentes sur ce service
          </h2>
          <div className="mt-7">
            <AccordionList idPrefix={`service-${service.id}`} items={service.faqs} />
          </div>
        </div>
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <p className="editorial-eyebrow text-[#B84A14]">Aller plus loin</p>
          <h2 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.025em] text-[#0F2233]">
            Pages complémentaires
          </h2>
          <ul className="mt-6 divide-y divide-[#0F2233]/12 border-y border-[#0F2233]/12">
            {service.relatedRoutes.map((rel) => (
              <li key={rel.route}>
                <a
                  href={rel.route}
                  onClick={(e) => navigateFromLink(e, rel.route, onNavigate)}
                  className="group flex items-center justify-between gap-4 py-4 text-sm font-semibold text-[#0F2233] transition-colors hover:text-[#B84A14]"
                >
                  <span>{rel.label}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#B84A14] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <ClosingCTA onNavigate={onNavigate} ctaName={`service_${service.id}_closing`} />
  </>
);

const SectorsPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <PageHero
      className="page-hero-sectors"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Secteurs' }]}
      eyebrow={`Environnements ciblés · ${SECTORS.length} secteurs`}
      title={ROUTE_META['/secteurs/'].h1}
      lead="Chaque environnement industriel présente ses propres contraintes de circulation, de lisibilité et d’exploitation. Cette page présente les secteurs ciblés par notre démarche."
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
        <div className="grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 md:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector) => (
            <article
              key={sector.number}
              className="flex flex-col bg-[#F6F6F3] p-5 transition-colors duration-150 hover:bg-[#FFFFFF] sm:p-8"
            >
              <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14]">
                {sector.number}
              </span>
              <h2 className="mt-4 font-['Manrope'] text-xl font-bold leading-snug tracking-[-0.02em] text-[#0F2233]">
                {sector.title}
              </h2>
              <p className="mt-1.5 text-xs font-medium text-[#52616C]">{sector.env}</p>
              <p className="mt-4 flex-1 text-sm leading-[1.68] text-[#3B4954]">
                {sector.needs}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <RelatedServices
      onNavigate={onNavigate}
      heading="Des expertises adaptées à vos environnements"
    />
    <ClosingCTA onNavigate={onNavigate} ctaName="secteurs_closing" />
  </>
);

const MethodologyPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <PageHero
      className="page-hero-methodology"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Méthodologie' }]}
      eyebrow="Méthode d’intervention"
      title={ROUTE_META['/methodologie/'].h1}
      lead="Avant de définir le marquage ou les panneaux, nous examinons les déplacements, les zones de travail et les contraintes d’exploitation du site."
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
          className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-bold leading-snug text-[#0A1824] transition-colors hover:bg-[#E9A274] sm:whitespace-nowrap sm:px-6"
        >
          Présenter votre site
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      }
      bottomRail={
        <nav
          aria-label="Étapes de la méthodologie"
          className="grid grid-cols-2 border-t border-[#F6F6F3]/14 sm:grid-cols-4"
        >
          {METHODOLOGY_STEPS.map((item) => (
            <a
              key={item.step}
              href={`#etape-${item.step}`}
              className="group flex items-baseline gap-2 border-[#F6F6F3]/12 px-2 py-3.5 text-sm transition-colors hover:text-[#E9A274] odd:border-r odd:pr-3 even:pl-3 [&:nth-child(-n+2)]:border-b sm:gap-2.5 sm:border-b-0 sm:border-l sm:px-4 sm:py-4 sm:first:border-l-0 sm:odd:border-r-0"
            >
              <span className="tabular-nums font-['Manrope'] text-xs font-bold text-[#E9A274]">
                {item.step}
              </span>
              <span className="font-semibold text-[#F6F6F3] transition-colors group-hover:text-[#E9A274]">
                {item.title}
              </span>
            </a>
          ))}
        </nav>
      }
    />

    <section className="bg-[#F6F6F3] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="editorial-eyebrow text-[#B84A14]">Déroulé en quatre phases</p>
          <h2 className="mt-4 font-['Manrope'] text-[clamp(1.75rem,2.6vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2233]">
            Du relevé initial à la validation sur le terrain.
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12">
          <div className="grid gap-px">
            {METHODOLOGY_STEPS.map((item) => (
              <article
                id={`etape-${item.step}`}
                key={item.step}
                className="scroll-mt-24 grid gap-6 bg-[#FFFFFF] p-5 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <span className="tabular-nums font-['Manrope'] text-3xl font-bold text-[#B84A14]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.02em] text-[#0F2233]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52616C]">{item.summary}</p>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#52616C]">
                    Points clés de cette étape
                  </p>
                  <ul className="mt-4 divide-y divide-[#0F2233]/10 border-t border-[#0F2233]/10 text-sm leading-relaxed text-[#3B4954]">
                    {item.details.map((detail, idx) => (
                      <li key={detail} className="flex items-baseline gap-4 py-3.5">
                        <span className="tabular-nums shrink-0 font-['Manrope'] text-xs font-bold text-[#B84A14]">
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
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-[#52616C]">
          La proposition commerciale précise les documents remis, leur niveau de détail et le calendrier,
          en fonction du besoin et des informations disponibles.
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
        src: '/images/about-industrial-campus.webp',
        srcSet: '/images/about-industrial-campus-960.webp 960w, /images/about-industrial-campus.webp 1400w',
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
          className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-bold leading-snug text-[#0A1824] transition-colors hover:bg-[#E9A274] sm:whitespace-nowrap sm:px-6"
        >
          Échanger avec nous
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      }
      bottomRail={
        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[#F6F6F3]/14 py-5 sm:grid-cols-4 sm:gap-x-8">
          <div>
            <dt className="text-[11px] font-medium text-[#CBD4DC]/75">Structure juridique</dt>
            <dd className="mt-1 font-['Manrope'] text-sm font-semibold text-[#F6F6F3] sm:text-[15px]">
              {COMPANY.legalForm}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-[#CBD4DC]/75">Création</dt>
            <dd className="mt-1 tabular-nums font-['Manrope'] text-sm font-semibold text-[#F6F6F3] sm:text-[15px]">
              {COMPANY.foundedYear}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-[#CBD4DC]/75">Capital social</dt>
            <dd className="mt-1 tabular-nums font-['Manrope'] text-sm font-semibold text-[#F6F6F3] sm:text-[15px]">
              {COMPANY.shareCapital}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-[#CBD4DC]/75">Implantation</dt>
            <dd className="mt-1 font-['Manrope'] text-sm font-semibold text-[#F6F6F3] sm:text-[15px]">
              {COMPANY.addressLocality}
            </dd>
          </div>
        </dl>
      }
    />

    <section className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="space-y-6 text-base leading-[1.75] text-[#3B4954] lg:col-span-7">
          <p className="editorial-eyebrow text-[#B84A14]">Positionnement</p>
          <h2 className="font-['Manrope'] text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#0F2233]">
            Des repères clairs pour les sites industriels et logistiques
          </h2>
          <p>
            Créée en {COMPANY.foundedYear}, {COMPANY.brandName} est une entreprise marocaine basée à Casablanca.
            Son activité associe l’organisation des circulations, le marquage au sol et la
            signalétique pour les environnements professionnels. Ces interventions sont pensées
            comme des composantes d’un même sujet : rendre les espaces, les parcours et les
            informations plus faciles à comprendre sur le site.
          </p>
          <p>
            Basée à Casablanca, {COMPANY.brandName} intervient autour de trois leviers
            complémentaires : le{' '}
            <a
              href="/marquage-au-sol-industriel/"
              onClick={(e) => navigateFromLink(e, '/marquage-au-sol-industriel/', onNavigate)}
              className="font-semibold text-[#B84A14] underline decoration-[#B84A14]/45 underline-offset-4 transition-colors hover:text-[#0F2233]"
            >
              marquage au sol industriel
            </a>
            , la{' '}
            <a
              href="/signaletique-industrielle/"
              onClick={(e) => navigateFromLink(e, '/signaletique-industrielle/', onNavigate)}
              className="font-semibold text-[#B84A14] underline decoration-[#B84A14]/45 underline-offset-4 transition-colors hover:text-[#0F2233]"
            >
              signalétique professionnelle
            </a>{' '}
            et la conception de{' '}
            <a
              href="/plans-circulation-industrielle/"
              onClick={(e) => navigateFromLink(e, '/plans-circulation-industrielle/', onNavigate)}
              className="font-semibold text-[#B84A14] underline decoration-[#B84A14]/45 underline-offset-4 transition-colors hover:text-[#0F2233]"
            >
              plans de circulation
            </a>.
          </p>
          <p>
            L’organisation se construit à partir des usages du site : circulation des piétons et des engins, accès aux quais, zones de stockage, postes de travail et espaces réservés. Les solutions visuelles doivent traduire les choix retenus avec l’exploitant.
          </p>
          <p>
            Le périmètre est défini avec les interlocuteurs concernés. Les plans disponibles, les contraintes d’accès, les supports et les validations attendues sont examinés avant de préciser les documents remis et les interventions à réaliser.
          </p>
        </div>

        <aside className="h-fit rounded-[6px] border border-[#0F2233]/12 bg-[#F6F6F3] p-5 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="editorial-eyebrow text-[#B84A14]">
            Informations d’entreprise publiées
          </h2>
          <dl className="mt-6 divide-y divide-[#0F2233]/10 text-sm">
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-[#52616C]">Dénomination</dt>
              <dd className="font-semibold text-[#0F2233] sm:text-right">
                {COMPANY.brandName} {COMPANY.legalForm}
              </dd>
            </div>
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-[#52616C]">Création</dt>
              <dd className="tabular-nums font-semibold text-[#0F2233]">{COMPANY.foundedYear}</dd>
            </div>
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-[#52616C]">Capital social</dt>
              <dd className="tabular-nums font-semibold text-[#0F2233]">{COMPANY.shareCapital}</dd>
            </div>
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-[#52616C]">RC</dt>
              <dd className="tabular-nums font-semibold text-[#0F2233]">{COMPANY.rc}</dd>
            </div>
            <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-[#52616C]">ICE</dt>
              <dd className="tabular-nums font-semibold text-[#0F2233]">{COMPANY.ice}</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-[#52616C]">Zone d’action prioritaire</dt>
              <dd className="mt-1.5 font-medium leading-relaxed text-[#0F2233]">{COMPANY.serviceArea}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>

    <section className="bg-[#ECEEEB] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <p className="editorial-eyebrow text-[#B84A14]">Pourquoi RIAS Concept</p>
            <h2 className="mt-4 font-['Manrope'] text-[clamp(1.65rem,2.4vw,2.2rem)] font-bold leading-[1.14] tracking-[-0.03em] text-[#0F2233]">
              Une démarche pragmatique, adaptée aux contraintes industrielles.
            </h2>
            <a
              href="/methodologie/"
              onClick={(e) => navigateFromLink(e, '/methodologie/', onNavigate)}
              className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
            >
              Découvrir notre méthodologie
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 sm:grid-cols-2 lg:col-span-8">
            {DIFFERENTIATORS.map((item) => (
              <div key={item.number} className="flex flex-col bg-[#FFFFFF] p-5 sm:p-8">
                <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14]">
                  {item.number}
                </span>
                <h3 className="mt-4 font-['Manrope'] text-lg font-bold leading-snug tracking-[-0.015em] text-[#0F2233]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#3B4954]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <ClosingCTA onNavigate={onNavigate} ctaName="apropos_closing" />
  </>
);

const ResourcesPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <PageHero
      className="page-hero-resources"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Ressources' }]}
      eyebrow={`Guides pratiques · ${GUIDES.length} dossiers`}
      title={ROUTE_META['/ressources/'].h1}
      lead="Ces guides s’adressent aux responsables de site, équipes logistiques, production, HSE et achats. Choisissez le sujet correspondant à votre besoin : organiser les espaces d’un entrepôt, examiner les interactions entre piétons et engins, structurer les messages de signalétique ou comparer des devis de marquage sur un périmètre identique."
      scrim="deep"
      image={{
        src: IMAGES.plans.src,
        srcSet: IMAGES.plans.srcSet,
        alt: IMAGES.plans.alt,
        width: IMAGES.plans.width,
        height: IMAGES.plans.height,
        objectPosition: 'object-[68%_center]',
      }}
      bottomRail={
        <nav
          aria-label="Accès rapide aux guides"
          className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[#F6F6F3]/14 py-4 text-xs"
        >
          {GUIDES.map((guide, idx) => (
            <a
              key={guide.id}
              href={guide.route}
              onClick={(e) => navigateFromLink(e, guide.route, onNavigate)}
              className="group inline-flex min-h-9 items-baseline gap-2 text-[#CBD4DC] transition-colors hover:text-[#E9A274]"
            >
              <span className="tabular-nums font-['Manrope'] font-bold text-[#E9A274]">
                0{idx + 1}
              </span>
              <span className="font-semibold text-[#F6F6F3] transition-colors group-hover:text-[#E9A274]">
                {guide.category}
              </span>
            </a>
          ))}
        </nav>
      }
    />

    <section className="bg-[#F6F6F3] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {GUIDES.map((guide, idx) => (
            <article
              key={guide.id}
              className="resource-index-card flex flex-col overflow-hidden"
            >
              <a
                href={guide.route}
                onClick={(e) => navigateFromLink(e, guide.route, onNavigate)}
                className="resource-index-image block rounded-none border-b border-[#0F2233]/10"
                tabIndex={-1}
                aria-hidden="true"
              >
                <OptimizedImage
                  asset={IMAGES[guide.imageKey]}
                  showCaption={false}
                  aspectClass="aspect-[16/10]"
                  frameClassName="rounded-none border-0"
                />
              </a>
              <div className="flex flex-1 flex-col p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium text-[#52616C]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#B84A14]">{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.formatLabel}</span>
                  </div>
                  <span className="tabular-nums font-['Manrope'] font-bold text-[#0F2233]/35">
                    0{idx + 1}
                  </span>
                </div>
                <h2 className="mt-3 font-['Manrope'] text-xl font-bold leading-snug tracking-[-0.02em] text-[#0F2233] sm:text-[1.35rem]">
                  <a
                    href={guide.route}
                    onClick={(e) => navigateFromLink(e, guide.route, onNavigate)}
                    className="transition-colors hover:text-[#B84A14]"
                  >
                    {guide.title}
                  </a>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-[1.68] text-[#3B4954]">
                  {guide.excerpt}
                </p>
                <a
                  href={guide.route}
                  onClick={(e) => navigateFromLink(e, guide.route, onNavigate)}
                  className="group mt-6 inline-flex min-h-10 items-center justify-between border-t border-[#0F2233]/10 pt-4 text-sm font-semibold text-[#0F2233] transition-colors hover:text-[#B84A14]"
                >
                  <span>Lire le guide</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#B84A14] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <ClosingCTA onNavigate={onNavigate} ctaName="ressources_closing" />
  </>
);

const ResourceArticlePage: React.FC<{
  guide: GuideArticle;
  onNavigate: (route: CanonicalRoute) => void;
  onContactRequest: (service: string, message: string) => void;
}> = ({ guide, onNavigate, onContactRequest }) => {
  const featuredImage = IMAGES[guide.imageKey];
  const modifiedDate = new Intl.DateTimeFormat('fr-MA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${guide.dateModified}T12:00:00Z`));

  return (
    <>
      <PageHero
        className="resource-article-hero"
        onNavigate={onNavigate}
        maxWidthClass="max-w-6xl"
        scrim="deep"
        showMobileImage={false}
        breadcrumb={[
          { label: 'Accueil', route: '/' },
          { label: 'Ressources', route: '/ressources/' },
          { label: guide.title },
        ]}
        eyebrow={
          <>
            <span>{guide.category}</span>
            <span aria-hidden="true">·</span>
            <span>{guide.formatLabel}</span>
          </>
        }
        title={guide.title}
        lead={guide.excerpt}
        meta={<p className="m-0">Par RIAS Concept · Mis à jour le {modifiedDate}</p>}
        titleClassName="resource-article-title"
        image={{
          src: featuredImage.src,
          srcSet: featuredImage.srcSet,
          alt: featuredImage.alt,
          width: featuredImage.width,
          height: featuredImage.height,
          objectPosition: 'object-[68%_center]',
        }}
      />

      <section className="resource-article-shell">
        <div className="resource-article-layout mx-auto grid max-w-5xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_280px]">
          <article className="resource-article-content space-y-10 text-base leading-relaxed text-[#3B4954]">
            <div className="resource-article-featured">
              <OptimizedImage
                asset={featuredImage}
                priority
                showCaption={false}
                aspectClass="aspect-[16/9]"
                frameClassName="rounded-none border-0"
              />
            </div>

            <section
              aria-labelledby={`${guide.id}-direct-answer`}
              className="resource-article-answer"
            >
              <h2
                id={`${guide.id}-direct-answer`}
                className="font-['Manrope'] text-xl font-bold text-[#0F2233]"
              >
                Quelle réponse retenir ?
              </h2>
              <p className="mt-3">{guide.directAnswer}</p>
            </section>

            <section aria-labelledby={`${guide.id}-takeaways`}>
              <h2
                id={`${guide.id}-takeaways`}
                className="font-['Manrope'] text-2xl font-bold text-[#0F2233]"
              >
                Que faut-il retenir avant de commencer ?
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {guide.takeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>

            <p className="text-sm leading-relaxed text-[#3B4954]">
              Pour passer de ces recommandations à un périmètre d’intervention adapté à votre site,
              consultez notre page{' '}
              <a
                href={guide.relatedService.route}
                onClick={(event) => navigateFromLink(event, guide.relatedService.route, onNavigate)}
                className="font-semibold text-[#0F2233] underline decoration-[#B84A14]/60 underline-offset-4 hover:text-[#B84A14]"
              >
                {guide.relatedService.label.toLowerCase()}
              </a>
              .
            </p>

            <nav aria-labelledby={`${guide.id}-contents`} className="resource-article-toc">
              <h2
                id={`${guide.id}-contents`}
                className="font-['Manrope'] text-lg font-bold text-[#0F2233]"
              >
                Quelles étapes suivre dans ce guide ?
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
                {guide.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      className="underline decoration-[#0F2233]/25 underline-offset-4 hover:text-[#B84A14]"
                      href={`#${section.id}`}
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className="underline decoration-[#0F2233]/25 underline-offset-4 hover:text-[#B84A14]"
                    href={`#${guide.id}-faq`}
                  >
                    Questions fréquentes
                  </a>
                </li>
              </ol>
            </nav>

            {guide.sections.map((section) => (
              <section id={section.id} key={section.id} className="resource-article-section scroll-mt-28">
                <h2 className="font-['Manrope'] text-2xl font-bold text-[#0F2233]">
                  {section.heading}
                </h2>
                <p className="mt-4 font-semibold text-[#0F2233]">{section.answer}</p>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="table-scroll-wrap mt-5 overflow-x-auto rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF]">
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                      <caption className="px-4 py-3 text-left font-semibold text-[#0F2233]">
                        {section.table.caption}
                      </caption>
                      <thead className="bg-[#ECEEEB] text-[#0F2233]">
                        <tr>
                          {section.table.columns.map((column) => (
                            <th
                              key={column}
                              scope="col"
                              className="border-y border-[#0F2233]/12 px-4 py-3 font-semibold"
                            >
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr
                            key={`${section.id}-row-${rowIndex}`}
                            className="align-top even:bg-[#F6F6F3]"
                          >
                            {row.map((cell, cellIndex) =>
                              cellIndex === 0 ? (
                                <th
                                  key={`${cellIndex}-${cell}`}
                                  scope="row"
                                  className="border-b border-[#0F2233]/10 px-4 py-3 font-semibold text-[#0F2233]"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td
                                  key={`${cellIndex}-${cell}`}
                                  className="border-b border-[#0F2233]/10 px-4 py-3"
                                >
                                  {cell}
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            <section id={`${guide.id}-faq`} className="scroll-mt-28">
              <h2 className="font-['Manrope'] text-2xl font-bold text-[#0F2233]">
                Quelles questions se posent souvent sur ce sujet ?
              </h2>
              <div className="mt-4 divide-y divide-[#0F2233]/12 border-y border-[#0F2233]/12">
                {guide.faqs.map((item) => (
                  <details key={item.q} className="py-4">
                    <summary className="cursor-pointer font-semibold text-[#0F2233]">
                      {item.q}
                    </summary>
                    <p className="mt-3 text-sm">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-t-2 border-[#DC7F43] pt-6">
              <h2 className="font-['Manrope'] text-2xl font-bold text-[#0F2233]">
                Quelle est la prochaine étape ?
              </h2>
              <p className="mt-3">
                Rassemblez le plan disponible, les photos et les questions des équipes concernées.
                RIAS Concept peut ensuite cadrer le besoin avec les responsables du site.
              </p>
              <a
                href="/contact/"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  trackEvent('cta_click', {
                    cta_name: `resource_${guide.id}_contact`,
                    placement: 'resource_article',
                  });
                  const serviceLabel =
                    guide.relatedService.route === '/marquage-au-sol-industriel/'
                      ? 'Marquage au sol industriel'
                      : guide.relatedService.route === '/signaletique-industrielle/'
                        ? 'Signalétique industrielle et professionnelle'
                        : 'Plans de circulation et organisation des flux';
                  onContactRequest(
                    serviceLabel,
                    `Je souhaite échanger sur le besoin abordé dans le guide « ${guide.title} ». Je peux préciser le site, la ville, les surfaces et les contraintes concernées.`
                  );
                }}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#0F2233] px-5 py-3 text-sm font-semibold text-[#F6F6F3] transition-colors hover:bg-[#B84A14]"
              >
                Demander une étude adaptée à ce sujet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </section>
          </article>

          <aside className="resource-article-sidebar h-fit">
            <h2 className="text-xs font-semibold tracking-[0.04em] text-[#B84A14]">
              Ressources liées
            </h2>
            <a
              href={guide.relatedService.route}
              onClick={(e) => navigateFromLink(e, guide.relatedService.route, onNavigate)}
              className="mt-4 flex items-center justify-between gap-2 text-sm font-semibold text-[#0F2233] transition-colors hover:text-[#B84A14]"
            >
              <span>{guide.relatedService.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#B84A14]" aria-hidden="true" />
            </a>
            <a
              href="/ressources/"
              onClick={(e) => navigateFromLink(e, '/ressources/', onNavigate)}
              className="mt-3 flex items-center justify-between gap-2 text-sm font-medium text-[#52616C] transition-colors hover:text-[#B84A14]"
            >
              <span>Toutes les ressources</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
            {guide.relatedGuides.length > 0 && (
              <div className="mt-6 border-t border-[#0F2233]/12 pt-5">
                <p className="text-xs font-semibold tracking-[0.04em] text-[#B84A14]">
                  Guides associés
                </p>
                <ul className="mt-3 space-y-3">
                  {guide.relatedGuides.map((relatedGuide) => (
                    <li key={relatedGuide.route}>
                      <a
                        href={relatedGuide.route}
                        onClick={(e) => navigateFromLink(e, relatedGuide.route, onNavigate)}
                        className="text-sm font-semibold leading-relaxed text-[#0F2233] underline decoration-[#0F2233]/25 underline-offset-4 hover:text-[#B84A14]"
                      >
                        {relatedGuide.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
};

const FaqPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <PageHero
      className="page-hero-faq"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'FAQ' }]}
      eyebrow="Questions fréquentes"
      title={ROUTE_META['/faq/'].h1}
      lead="Retrouvez les réponses aux interrogations courantes avant de lancer une étude de marquage au sol, de signalétique ou de circulation."
      scrim="deep"
      image={{
        src: IMAGES.secteurs.src,
        srcSet: IMAGES.secteurs.srcSet,
        alt: IMAGES.secteurs.alt,
        width: IMAGES.secteurs.width,
        height: IMAGES.secteurs.height,
        objectPosition: 'object-[70%_center]',
      }}
      bottomRail={
        <nav
          aria-label="Catégories de questions fréquentes"
          className="flex flex-wrap gap-x-8 gap-y-2 border-t border-[#F6F6F3]/14 py-4"
        >
          {FAQ_GROUPS.map((group, idx) => (
            <a
              key={group.group}
              href={`#faq-section-${idx}`}
              className="group inline-flex min-h-9 items-baseline gap-2 text-sm text-[#CBD4DC] transition-colors hover:text-[#E9A274]"
            >
              <span className="tabular-nums font-['Manrope'] text-xs font-bold text-[#E9A274]">
                0{idx + 1}
              </span>
              <span className="font-semibold text-[#F6F6F3] transition-colors group-hover:text-[#E9A274]">
                {group.group}
              </span>
            </a>
          ))}
        </nav>
      }
    />

    <section className="bg-[#F6F6F3] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl divide-y divide-[#0F2233]/12 px-5 sm:px-8">
        {FAQ_GROUPS.map((group, idx) => (
          <div
            id={`faq-section-${idx}`}
            key={group.group}
            className="scroll-mt-24 grid gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-start lg:gap-16 lg:py-16"
          >
            <div className="lg:sticky lg:top-24 lg:col-span-4">
              <span className="tabular-nums font-['Manrope'] text-xs font-bold tracking-[0.04em] text-[#B84A14]">
                0{idx + 1} · {group.items.length} questions
              </span>
              <h2 className="mt-3 font-['Manrope'] text-2xl font-bold leading-tight tracking-[-0.025em] text-[#0F2233]">
                {group.group}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <AccordionList idPrefix={`faq-group-${idx}`} items={group.items} />
            </div>
          </div>
        ))}
      </div>
    </section>

    <RelatedServices
      onNavigate={onNavigate}
      heading="Explorer les expertises évoquées dans ces réponses"
    />
    <ClosingCTA onNavigate={onNavigate} ctaName="faq_closing" />
  </>
);

const ContactPage: React.FC<{
  prefill: ContactPrefill | null;
  onNavigate: (route: CanonicalRoute) => void;
}> = ({ prefill, onNavigate }) => (
  <>
    <PageHero
      className="page-hero-contact"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Contact' }]}
      eyebrow="Demande d’échange · Maroc"
      title={ROUTE_META['/contact/'].h1}
      lead="Présentez simplement votre site et le besoin à étudier : organisation des circulations, marquage au sol, signalétique ou démarche combinée. La ville et les zones concernées nous aident à orienter le premier échange. Les premiers éléments suffisent pour engager l’échange. Un plan ou des photos peuvent être ajoutés si vous les avez, mais ne sont pas nécessaires pour prendre contact."
      scrim="deep"
      image={{
        src: '/images/about-industrial-campus.webp',
        srcSet: '/images/about-industrial-campus-960.webp 960w, /images/about-industrial-campus.webp 1400w',
        alt: 'Façade architecturale d’un site industriel contemporain au crépuscule',
        objectPosition: 'object-[70%_center]',
      }}
      bottomRail={
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[#F6F6F3]/14 py-4 text-xs text-[#CBD4DC]">
          <a
            href={COMPANY.phoneHref}
            onClick={() => trackEvent('phone_click', { placement: 'contact_hero' })}
            className="inline-flex min-h-9 items-center gap-2 font-semibold text-[#F6F6F3] transition-colors hover:text-[#E9A274]"
          >
            <Phone className="h-3.5 w-3.5 text-[#E9A274]" aria-hidden="true" />
            <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${COMPANY.email}`}
            onClick={() => trackEvent('email_click', { placement: 'contact_hero' })}
            className="inline-flex min-h-9 max-w-full items-center gap-2 break-all font-semibold text-[#F6F6F3] transition-colors hover:text-[#E9A274]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#E9A274]" aria-hidden="true" />
            <span>{COMPANY.email}</span>
          </a>
          <span className="inline-flex min-h-9 items-center gap-2 text-[#CBD4DC]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E9A274]" aria-hidden="true" />
            <span>{COMPANY.addressLocality}, Maroc</span>
          </span>
        </div>
      }
    />

    <section className="bg-[#F6F6F3] py-14 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-[6px] border-t-2 border-t-[#DC7F43] bg-[#0A1824] p-5 text-[#F6F6F3] sm:p-7">
            <h2 className="editorial-eyebrow text-[#E9A274]">
              Coordonnées directes
            </h2>
            <ul className="mt-6 space-y-5 text-sm">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  onClick={() => trackEvent('phone_click', { placement: 'contact_page' })}
                  className="group flex items-start gap-3 text-[#F6F6F3] transition-colors hover:text-[#E9A274]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E9A274]" aria-hidden="true" />
                  <span>
                    <span className="block text-xs text-[#9AA8B4]">Téléphone</span>
                    <span className="tabular-nums font-semibold">{COMPANY.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  onClick={() => trackEvent('email_click', { placement: 'contact_page' })}
                  className="group flex items-start gap-3 text-[#F6F6F3] transition-colors hover:text-[#E9A274]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E9A274]" aria-hidden="true" />
                  <span className="break-all">
                    <span className="block text-xs text-[#9AA8B4]">E-mail</span>
                    <span className="font-semibold">{COMPANY.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { placement: 'contact_page' })}
                  className="group flex items-start gap-3 text-[#F6F6F3] transition-colors hover:text-[#E9A274]"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E9A274]" aria-hidden="true" />
                  <span>
                    <span className="block text-xs text-[#9AA8B4]">Messagerie directe</span>
                    <span className="font-semibold">Ouvrir WhatsApp</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 border-t border-[#F6F6F3]/12 pt-5 text-[#CBD4DC]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E9A274]" aria-hidden="true" />
                <span>
                  <span className="block text-xs text-[#9AA8B4]">Adresse</span>
                  <span className="leading-relaxed">{COMPANY.address}</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] p-5 text-sm leading-relaxed text-[#3B4954] sm:p-7">
            <h2 className="font-['Manrope'] text-base font-bold text-[#0F2233]">
              Informations utiles pour cadrer le besoin
            </h2>
            <ul className="mt-4 divide-y divide-[#0F2233]/10 text-xs leading-relaxed">
              <li className="py-2.5 first:pt-0">Type de site : usine, entrepôt, plateforme ou atelier</li>
              <li className="py-2.5">Ville et zones concernées</li>
              <li className="py-2.5">Surface approximative ou dimensions des zones</li>
              <li className="py-2.5">Flux à organiser : piétons, chariots, camions ou visiteurs</li>
              <li className="py-2.5 last:pb-0">Plan existant ou photos, si disponibles</li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-[#52616C]">
              Ces éléments sont facultatifs au premier contact. Vous pouvez commencer avec une
              description simple et compléter les informations lors de l’échange.
            </p>
          </div>

          <div className="rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] p-5 sm:p-7">
            <h2 className="font-['Manrope'] text-base font-bold text-[#0F2233]">
              Après l’envoi de votre demande
            </h2>
            <ol className="mt-4 divide-y divide-[#0F2233]/10 text-xs leading-relaxed text-[#3B4954]">
              <li className="flex items-baseline gap-3 py-2.5 first:pt-0">
                <span className="tabular-nums shrink-0 font-['Manrope'] font-bold text-[#B84A14]">01</span>
                <span>Votre demande est transmise à RIAS Concept.</span>
              </li>
              <li className="flex items-baseline gap-3 py-2.5">
                <span className="tabular-nums shrink-0 font-['Manrope'] font-bold text-[#B84A14]">02</span>
                <span>Les informations communiquées servent à comprendre le site et le besoin.</span>
              </li>
              <li className="flex items-baseline gap-3 py-2.5 last:pb-0">
                <span className="tabular-nums shrink-0 font-['Manrope'] font-bold text-[#B84A14]">03</span>
                <span>Un échange permet de préciser le périmètre et les éléments nécessaires à la suite.</span>
              </li>
            </ol>
            <p className="mt-4 text-xs leading-relaxed text-[#52616C]">
              Aucun délai de réponse standard n’est annoncé sur le site.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ContactForm prefill={prefill} />
        </div>
      </div>
    </section>
  </>
);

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
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">1. Éditeur du site</h2>
            <p className="mt-2.5">
              Le présent site est édité par <strong>{COMPANY.brandName} {COMPANY.legalForm}</strong>,
              société au capital de {COMPANY.shareCapital}, créée en {COMPANY.foundedYear}.
            </p>
            <ul className="mt-3 space-y-1.5">
              <li>Registre de Commerce (RC) : <span className="tabular-nums font-medium text-[#0F2233]">{COMPANY.rc}</span></li>
              <li>Identifiant Commun de l’Entreprise (ICE) : <span className="tabular-nums font-medium text-[#0F2233]">{COMPANY.ice}</span></li>
              <li>Siège social : {COMPANY.address}</li>
              <li>Directeur de la publication : {COMPANY.publicationDirector}</li>
            </ul>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">2. Contact</h2>
            <p className="mt-2.5">
              E-mail :{' '}
              <a href={`mailto:${COMPANY.email}`} className="font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]">
                {COMPANY.email}
              </a>
              <br />
              Téléphone :{' '}
              <a href={COMPANY.phoneHref} className="tabular-nums font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]">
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
        </div>
      </div>
    </section>
  </>
);

const PrivacyPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <PageHero
      compact
      maxWidthClass="max-w-4xl"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Politique de confidentialité' }]}
      eyebrow="Protection des données"
      title="Politique de confidentialité"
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
              <strong>{COMPANY.brandName} {COMPANY.legalForm}</strong>, {COMPANY.address}. Contact :{' '}
              <a href={`mailto:${COMPANY.email}`} className="break-all font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]">
                {COMPANY.email}
              </a>
              .
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              2. Données collectées et finalité
            </h2>
            <p className="mt-2.5">
              Lorsque vous soumettez le formulaire de contact, les informations saisies (nom,
              société, fonction, e-mail, téléphone, ville, service souhaité et message) sont utilisées
              pour examiner et traiter votre demande commerciale ou technique. La mesure d’audience via
              Google Tag Manager est activée uniquement après votre acceptation. Les événements prévus
              par le code du site ne transmettent ni coordonnées ni texte libre de votre demande.
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              3. Conservation et sous-traitance
            </h2>
            <p className="mt-2.5">
              Le site ne conserve pas de copie des formulaires dans une base de demandes. Lorsque
              l’envoi automatique est activé, les données du formulaire sont transmises par le Worker à
              Resend, prestataire d’acheminement des e-mails, puis à l’adresse de réception configurée
              par {COMPANY.brandName}. Cloudflare héberge le site et fournit Turnstile pour la vérification
              anti-robot. Les messages transmis peuvent rester dans les boîtes de réception et outils de
              messagerie des destinataires. {COMPANY.brandName} doit définir et appliquer leur durée de
              conservation ainsi que les modalités de suppression.
            </p>
          </div>

          <div className="py-7">
            <h2 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              4. Vos droits (Loi n° 09-08 au Maroc)
            </h2>
            <p className="mt-2.5">
              Conformément à la loi marocaine n° 09-08 relative à la protection des personnes
              physiques à l’égard du traitement des données à caractère personnel, vous disposez d’un
              droit d’accès, de rectification et d’opposition en écrivant à{' '}
              <a href={`mailto:${COMPANY.email}`} className="font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]">
                {COMPANY.email}
              </a>
              . Vous pouvez aussi utiliser le{' '}
              <a
                href="/contact/"
                onClick={(e) => navigateFromLink(e, '/contact/', onNavigate)}
                className="font-medium text-[#B84A14] underline underline-offset-4 hover:text-[#0F2233]"
              >
                formulaire de contact
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
);

const NotFoundPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <PageHero
    centered
    compact
    className="border-b-2 border-b-[#DC7F43] lg:min-h-[460px]"
    maxWidthClass="max-w-3xl"
    onNavigate={onNavigate}
    eyebrow={<span className="tabular-nums">Erreur 404</span>}
    title="Page introuvable"
    lead="L’adresse demandée n’existe pas ou a été déplacée. Vous pouvez revenir à l’accueil ou consulter nos expertises."
    actions={
      <>
        <a
          href="/"
          onClick={(e) => navigateFromLink(e, '/', onNavigate)}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-6 py-3 text-center text-sm font-bold text-[#0A1824] transition-colors hover:bg-[#E9A274] sm:w-auto"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          Retour à l’accueil
        </a>
        <a
          href="/expertises/"
          onClick={(e) => navigateFromLink(e, '/expertises/', onNavigate)}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/28 px-6 py-3 text-center text-sm font-semibold text-[#F6F6F3] transition-colors hover:border-[#F6F6F3]/60 hover:bg-[#F6F6F3]/10 sm:w-auto"
        >
          Voir nos expertises
        </a>
      </>
    }
  />
);

export default function App({ initialRoute }: { initialRoute?: CanonicalRoute | null } = {}) {
  const [currentRoute, setCurrentRoute] = useState<CanonicalRoute | null>(() =>
    initialRoute === undefined ? resolveInitialRoute() : initialRoute
  );
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);

  useEffect(() => {
    initGTMIfConfigured();
    const handlePopState = () => {
      const resolved = normalizeRoutePath(window.location.pathname);
      setCurrentRoute(resolved.route);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    applySEO(currentRoute);
  }, [currentRoute]);

  const navigate = useCallback((route: CanonicalRoute) => {
    if (window.location.pathname !== route) {
      window.history.pushState(null, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
    const main = document.getElementById('contenu');
    if (main) main.focus({ preventScroll: true });
  }, []);

  const handleContactRequest = useCallback(
    (service: string, message: string) => {
      setContactPrefill({ service, message });
      navigate('/contact/');
    },
    [navigate]
  );

  const renderPage = () => {
    const matchedGuide = currentRoute ? GUIDES.find((guide) => guide.route === currentRoute) : undefined;
    if (matchedGuide) {
      return (
        <ResourceArticlePage
          guide={matchedGuide}
          onNavigate={navigate}
          onContactRequest={handleContactRequest}
        />
      );
    }

    switch (currentRoute) {
      case '/':
        return (
          <HomePage
            onNavigate={navigate}
            contactPrefill={contactPrefill}
          />
        );
      case '/expertises/':
        return <ExpertisesPage onNavigate={navigate} />;
      case '/marquage-au-sol-industriel/':
        return (
          <ServicePage
            service={SERVICES[0]}
            onNavigate={navigate}
            onContactRequest={handleContactRequest}
          />
        );
      case '/signaletique-industrielle/':
        return (
          <ServicePage
            service={SERVICES[1]}
            onNavigate={navigate}
            onContactRequest={handleContactRequest}
          />
        );
      case '/plans-circulation-industrielle/':
        return (
          <ServicePage
            service={SERVICES[2]}
            onNavigate={navigate}
            onContactRequest={handleContactRequest}
          />
        );
      case '/secteurs/':
        return <SectorsPage onNavigate={navigate} />;
      case '/methodologie/':
        return <MethodologyPage onNavigate={navigate} />;
      case '/a-propos/':
        return <AboutPage onNavigate={navigate} />;
      case '/ressources/':
        return <ResourcesPage onNavigate={navigate} />;
      case '/faq/':
        return <FaqPage onNavigate={navigate} />;
      case '/contact/':
        return <ContactPage prefill={contactPrefill} onNavigate={navigate} />;
      case '/mentions-legales/':
        return <LegalPage onNavigate={navigate} />;
      case '/confidentialite/':
        return <PrivacyPage onNavigate={navigate} />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <Layout currentRoute={currentRoute} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}
