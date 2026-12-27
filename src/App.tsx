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
  // Gracefully migrate legacy hash URLs (e.g., /#/expertises/)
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
      ? 'text-[#EEECE5]/75 hover:text-[#F7F6F1]'
      : 'text-[#142737]/72 hover:text-[#A64A1D]';
  const currentClass = tone === 'dark' ? 'text-[#F7F6F1]' : 'text-[#142737]';
  const sepClass = tone === 'dark' ? 'text-[#EEECE5]/40' : 'text-[#142737]/35';

  return (
    <nav aria-label="Fil d’Ariane" className="mb-6 text-xs font-medium">
      <ol className="flex flex-wrap items-center gap-2">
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

const AccordionList: React.FC<{
  items: { q: string; a: string }[];
  idPrefix: string;
}> = ({ items, idPrefix }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#142737]/12 border-y border-[#142737]/12">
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
                className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#A64A1D]"
              >
                <span className="font-['Manrope'] text-base font-semibold text-[#142737] sm:text-[17px]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#A64A1D] transition-transform ${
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
              className="pb-5 pr-8 text-sm leading-relaxed text-[#142737]/80"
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
  <section className="rias-page-hero py-16 text-[#F7F6F1] sm:py-20">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#D98148] uppercase">
          Étude & devis
        </p>
        <h2 className="mt-3 font-['Manrope'] text-3xl font-bold tracking-tight text-[#F7F6F1] sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#EEECE5]/80">{description}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href="/contact/"
          onClick={(e) =>
            navigateFromLink(e, '/contact/', onNavigate, () =>
              trackEvent('cta_click', { cta_name: ctaName, placement: 'closing_band' })
            )
          }
          className="inline-flex items-center gap-2 rounded-lg bg-[#D98148] px-6 py-3.5 text-sm font-semibold text-[#111820] transition-colors hover:bg-[#F7F6F1]"
        >
          Demander un devis
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={COMPANY.phoneHref}
          onClick={() => trackEvent('phone_click', { placement: 'closing_band' })}
          className="inline-flex items-center gap-2 rounded-lg border border-[#EEECE5]/25 px-5 py-3.5 text-sm font-semibold text-[#F7F6F1] transition-colors hover:bg-[#EEECE5]/10"
        >
          <Phone className="h-4 w-4 text-[#D98148]" aria-hidden="true" />
          <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
        </a>
      </div>
    </div>
  </section>
);

const RelatedServices: React.FC<{
  onNavigate: (route: CanonicalRoute) => void;
  heading: string;
}> = ({ onNavigate, heading }) => (
  <section className="border-t border-[#142737]/10 bg-[#EEECE5]/45 py-14 sm:py-16">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737] sm:text-3xl">{heading}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {SERVICES.map((service) => (
          <a
            key={service.route}
            href={service.route}
            onClick={(e) => navigateFromLink(e, service.route, onNavigate)}
            className="flex items-center justify-between gap-4 rounded-xl border border-[#142737]/12 bg-[#FFFFFF] p-5 text-sm font-semibold leading-relaxed text-[#142737] transition-colors hover:border-[#A64A1D] hover:text-[#A64A1D]"
          >
            <span>{service.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#A64A1D]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  </section>
);

const EditorialImg: React.FC<{
  asset: (typeof IMAGES)[keyof typeof IMAGES];
  priority?: boolean;
  className?: string;
}> = ({ asset, priority = false, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={asset.alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-[#142737] p-6 text-center text-[#EEECE5] ${className}`}
      >
        <div className="mb-3 h-px w-12 bg-[#D98148]" />
        <p className="max-w-xs text-sm font-medium text-[#F7F6F1]">{asset.alt}</p>
        <p className="mt-1 text-xs text-[#EEECE5]/70">Visuel temporairement indisponible</p>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      srcSet={asset.srcSet}
      sizes="(min-width: 1024px) 50vw, 100vw"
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
    eyebrow: '01 / Au sol',
    label: '01 / Marquage au sol',
    cta: 'Structurer les zones',
  },
  {
    eyebrow: '02 / À hauteur de vue',
    label: '02 / Signalétique',
    cta: 'Clarifier les repères',
  },
  {
    eyebrow: '03 / En plan',
    label: '03 / Plans de circulation',
    cta: 'Visualiser les flux',
  },
];





const HomePage: React.FC<{
  onNavigate: (route: CanonicalRoute) => void;
  contactPrefill: ContactPrefill | null;
}> = ({ onNavigate, contactPrefill }) => {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      setShowBackTop(window.scrollY > 600);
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
      {/* 1. Editorial Hero */}
      <section
        id="accueil"
        aria-labelledby="home-hero-title"
        className="home-hero relative overflow-hidden bg-[#F7F6F1] pb-14 pt-12 sm:pt-16 lg:pb-16 lg:pt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-56 -top-56 h-[560px] w-[560px] rounded-full border border-[#142737]/[0.08]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(380px,0.98fr)] lg:gap-14">
            <div className="py-2 lg:py-6">
              <p className="editorial-eyebrow text-xs font-semibold tracking-[0.12em] text-[#A64A1D]">
                RIAS Concept · Organisation visuelle industrielle
              </p>
              <h1
                id="home-hero-title"
                className="mt-6 font-['Manrope'] text-[clamp(2.5rem,5.4vw,4.65rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#142737]"
              >
                Organisation visuelle
                <span className="block font-editorial-serif font-normal text-[#A64A1D]">industrielle au Maroc</span>
              </h1>
              <p className="mt-5 font-editorial-serif text-xl leading-snug text-[#142737] sm:text-2xl">
                Des espaces industriels lisibles. Des circulations mieux organisées.
              </p>
              <p className="mt-3 max-w-xl text-base leading-[1.65] text-[#58656E] sm:mt-4 sm:text-[17px]">
                RIAS Concept accompagne les usines, entrepôts et plateformes logistiques au Maroc dans
                l’organisation de leurs espaces et de leurs flux. À partir des usages et des contraintes
                du site, nous articulons plans de circulation, marquage au sol industriel et signalétique
                pour rendre les zones, les parcours et les repères opérationnels plus lisibles. Basés à
                Casablanca, nous intervenons prioritairement dans la région Casablanca-Settat.
              </p>
              <div className="home-hero-actions mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8">
                <a
                  href="#contact-accueil"
                  onClick={(e) => {
                    trackEvent('cta_click', { cta_name: 'hero_project', placement: 'hero' });
                    scrollToSection('contact-accueil')(e);
                  }}
                  className="home-hero-cta inline-flex min-h-[52px] items-center justify-center gap-3 whitespace-nowrap rounded-[3px] bg-[#A64A1D] px-6 text-xs font-bold tracking-[0.06em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#873B18]"
                >
                  Étudier mon site industriel
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#expertises"
                  onClick={(e) => {
                    trackEvent('cta_click', { cta_name: 'hero_expertises', placement: 'hero' });
                    scrollToSection('expertises')(e);
                  }}
                  className="home-hero-cta inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[3px] border border-[#142737]/28 bg-transparent px-6 text-xs font-bold tracking-[0.06em] text-[#142737] transition-colors duration-200 hover:border-[#142737] hover:bg-[#142737] hover:text-[#F7F6F1]"
                >
                  Découvrir nos expertises
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-[#142737]">
                <a href={COMPANY.phoneHref} onClick={() => trackEvent('phone_click', { placement: 'home_hero' })} className="inline-flex min-h-11 items-center gap-2 hover:text-[#A64A1D]"><Phone className="h-4 w-4 text-[#A64A1D]" aria-hidden="true" />{COMPANY.phoneDisplay}</a>
                <a href={COMPANY.whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { placement: 'home_hero' })} className="inline-flex min-h-11 items-center gap-2 hover:text-[#A64A1D]"><MessageCircle className="h-4 w-4 text-[#A64A1D]" aria-hidden="true" />WhatsApp</a>
              </div>
            </div>

            <figure className="m-0 min-w-0">
              <div className="relative isolate aspect-[4/3] overflow-hidden border border-[#142737]/15 bg-[#F7F6F1] p-4 sm:p-6 lg:p-8">
                <svg viewBox="0 0 720 540" role="img" aria-labelledby="hero-plan-title hero-plan-desc" className="h-full w-full">
                  <title id="hero-plan-title">Schéma de principe d’organisation des flux industriels</title>
                  <desc id="hero-plan-desc">Plan illustratif montrant des zones de stockage, des quais, un parcours piéton et une circulation d’engins distincts. Ce schéma ne représente pas un site client.</desc>
                  <defs>
                    <pattern id="hero-plan-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path d="M24 0H0V24" fill="none" stroke="#142737" strokeOpacity=".08" strokeWidth="1" />
                    </pattern>
                    <marker id="hero-plan-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                      <path d="M0 0L6 3L0 6" fill="none" stroke="#A64A1D" strokeWidth="1.2" />
                    </marker>
                    <marker id="hero-plan-arrow-copper" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                      <path d="M0 0L6 3L0 6" fill="none" stroke="#D98148" strokeWidth="1.2" />
                    </marker>
                  </defs>
                  <rect width="720" height="540" fill="#F7F6F1" />
                  <rect width="720" height="540" fill="url(#hero-plan-grid)" />
                  <g fill="none" stroke="#142737" strokeWidth="3">
                    <path d="M62 78H658V450H62Z" />
                    <path d="M62 78V42H658V78" strokeWidth="1.5" />
                    <path d="M510 78V172H658" strokeWidth="1.5" />
                    <path d="M62 335H190V450" strokeWidth="1.5" />
                  </g>
                  <g fill="#EEECE5" stroke="#142737" strokeOpacity=".45" strokeWidth="1.5">
                    <rect x="92" y="112" width="190" height="174" />
                    <rect x="302" y="112" width="168" height="174" />
                    <rect x="492" y="112" width="132" height="174" />
                    <rect x="222" y="316" width="402" height="102" />
                  </g>
                  <g stroke="#58656E" strokeWidth="2" opacity=".72">
                    <path d="M112 138H262M112 158H262M112 178H262M112 198H262M112 218H262M112 238H262M112 258H262" />
                    <path d="M322 138H450M322 158H450M322 178H450M322 198H450M322 218H450M322 238H450M322 258H450" />
                    <path d="M512 138H604M512 158H604M512 178H604M512 198H604M512 218H604M512 238H604M512 258H604" />
                  </g>
                  <g fill="#142737" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="700" letterSpacing="1.1">
                    <text x="112" y="101">STOCKAGE A</text>
                    <text x="322" y="101">PRÉPARATION</text>
                    <text x="512" y="101">QUAIS</text>
                    <text x="242" y="304">ALLÉE DE CIRCULATION</text>
                  </g>
                  <g fill="none" stroke="#A64A1D" strokeWidth="5" strokeDasharray="12 9" strokeLinecap="round" markerEnd="url(#hero-plan-arrow)">
                    <path d="M92 385H180V465H590V385" />
                  </g>
                  <g fill="none" stroke="#D98148" strokeWidth="5" strokeDasharray="4 10" strokeLinecap="round" markerEnd="url(#hero-plan-arrow-copper)">
                    <path d="M118 300V335H430V300" />
                    <path d="M540 300V335H610V300" />
                  </g>
                  <g fill="#A64A1D" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="700" letterSpacing="1">
                    <text x="86" y="492">CHEMINEMENT PIÉTON</text>
                  </g>
                  <g fill="#8C3E17" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="700" letterSpacing="1">
                    <text x="390" y="354">FLUX ENGINS</text>
                  </g>
                  <g fill="#142737">
                    <rect x="78" y="18" width="154" height="28" rx="2" />
                    <text x="92" y="37" fill="#F7F6F1" fontFamily="DM Sans, sans-serif" fontSize="11" fontWeight="700" letterSpacing="1.2">SCHÉMA DE PRINCIPE</text>
                  </g>
                  <g stroke="#A64A1D" strokeWidth="1.2" fill="none">
                    <path d="M62 472V508M658 472V508M62 500H658" />
                    <path d="M62 495L68 500L62 505M658 495L652 500L658 505" />
                  </g>
                  <text x="360" y="523" textAnchor="middle" fill="#58656E" fontFamily="DM Sans, sans-serif" fontSize="10" letterSpacing="1.5">ZONAGE · ACCÈS · CIRCULATIONS</text>
                </svg>
              </div>
              <figcaption className="mt-3 text-sm leading-relaxed text-[#46545E]">Schéma de principe · illustration non issue d’un site client</figcaption>
            </figure>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-[#142737]/12 bg-[#142737]/12 sm:grid-cols-4">
            <div className="bg-[#FFFEFA] px-4 py-4 sm:px-5"><dt className="text-xs text-[#58656E]">Structure</dt><dd className="mt-1 font-['Manrope'] text-sm font-bold text-[#142737]">{COMPANY.legalForm}</dd></div>
            <div className="bg-[#FFFEFA] px-4 py-4 sm:px-5"><dt className="text-xs text-[#58656E]">Création</dt><dd className="mt-1 font-['Manrope'] text-sm font-bold text-[#142737]">{COMPANY.foundedYear}</dd></div>
            <div className="bg-[#FFFEFA] px-4 py-4 sm:px-5"><dt className="text-xs text-[#58656E]">Implantation</dt><dd className="mt-1 font-['Manrope'] text-sm font-bold text-[#142737]">{COMPANY.addressLocality}</dd></div>
            <div className="bg-[#FFFEFA] px-4 py-4 sm:px-5"><dt className="text-xs text-[#58656E]">Zone prioritaire</dt><dd className="mt-1 font-['Manrope'] text-sm font-bold text-[#142737]">Casablanca-Settat</dd></div>
          </dl>
        </div>
      </section>

      {/* 3. Target industrial sectors */}
      <section
        id="secteurs"
        aria-labelledby="sectors-title"
        className="bg-[#FFFEFA] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_0.65fr] lg:items-end lg:gap-12">
            <div>
              <p className="editorial-eyebrow text-xs font-semibold tracking-[0.12em] text-[#A64A1D]">
                Marchés prioritaires
              </p>
              <h2
                id="sectors-title"
                className="mt-4 font-['Manrope'] text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#142737]"
              >
                Des solutions pour
                <br />
                <span className="font-editorial-serif text-[#142737]">
                  les usines et les entrepôts.
                </span>
              </h2>
            </div>
            <div className="lg:pb-1">
              <p className="max-w-md text-base leading-relaxed text-[#58656E]">
                Nous intervenons sur les environnements de production et de logistique où les
                déplacements, les zones de travail et les repères visuels doivent être clairement
                organisés selon les usages réels du site.
              </p>
              <a
                href="/secteurs/"
                onClick={linkTo('/secteurs/')}
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#A64A1D] transition-colors hover:text-[#142737]"
              >
                Découvrir les autres environnements
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SECTORS.slice(0, 2).map((sector) => (
              <article key={sector.number} className="flex min-h-[190px] flex-col border border-[#142737]/12 bg-[#F7F6F1] p-6 sm:p-8">
                <span className="text-sm font-semibold tracking-[0.08em] text-[#A64A1D]">{sector.number}</span>
                <h3 className="mt-5 font-['Manrope'] text-xl font-semibold leading-snug text-[#142737]">{sector.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#46545E]">{sector.env}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#46545E]">{sector.needs}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 border-t border-[#142737]/12 pt-5">
            <p className="text-sm leading-relaxed text-[#46545E]">
              Autres environnements concernés :{' '}
              <span className="font-semibold text-[#142737]">
                {SECTORS.slice(2).map((sector) => sector.title).join(' · ')}
              </span>
              .
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#58656E]">
              Ces secteurs décrivent des environnements auxquels les expertises peuvent s’appliquer,
              et non une liste de références clients publiées.
            </p>
          </div>
        </div>
      </section>

      {/* Service capability strip */}
      <div
        role="region"
        aria-label="Les composantes de l’approche RIAS"
        className="border-b border-[#F7F6F1]/10 bg-[#142737] py-5 text-[#F7F6F1]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-3 px-5 sm:px-8 lg:grid-cols-4">
          {[
            'Marquage au sol industriel',
            'Signalétique professionnelle',
            'Plans de circulation',
            'Organisation des espaces',
          ].map((item) => (
            <span
              key={item}
              className="flex items-center gap-3 text-xs font-semibold tracking-[0.06em] text-[#E7E5DE]"
            >
              <span
                aria-hidden="true"
                className="h-[6px] w-[6px] shrink-0 rotate-45 bg-[#D98148]"
              />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 4. Core services — Editorial Hairline Grid */}
      <section
        id="expertises"
        aria-labelledby="services-title"
        className="bg-[#F7F6F1] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_0.65fr] lg:items-end lg:gap-12">
            <div>
              <p className="editorial-eyebrow text-xs font-semibold tracking-[0.12em] text-[#A64A1D]">
                Nos expertises
              </p>
              <h2
                id="services-title"
                className="mt-4 font-['Manrope'] text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#142737]"
              >
                Trois expertises.
                <br />
                <span className="font-editorial-serif text-[#142737]">
                  Pour des sites mieux organisés.
                </span>
              </h2>
            </div>
            <div className="lg:pb-1">
              <p className="max-w-md text-base leading-relaxed text-[#58656E]">
                Trois leviers complémentaires : le plan organise les déplacements, le marquage matérialise les parcours et la signalétique rend les informations et les zones identifiables.
              </p>
              <a
                href="/expertises/"
                onClick={linkTo('/expertises/')}
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#A64A1D] transition-colors hover:text-[#142737]"
              >
                Toutes nos expertises
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid border-y border-[#142737]/15 lg:grid-cols-3">
            {SERVICES.map((service, idx) => {
              const meta = HOME_SERVICES_META[idx] || HOME_SERVICES_META[0];
              return (
                <article
                  key={service.id}
                  className={`group flex flex-col border-t-2 border-t-transparent py-8 transition-colors duration-200 hover:border-t-[#A64A1D] hover:bg-[#EEECE5]/45 lg:py-9 ${
                    idx > 0
                      ? 'border-t border-[#142737]/15 lg:border-l lg:border-t-2 lg:pl-8'
                      : ''
                  } ${idx < SERVICES.length - 1 ? 'lg:pr-8' : ''}`}
                >
                  <span className="font-editorial-serif tabular-nums text-base text-[#A64A1D]">
                    {meta.eyebrow}
                  </span>
                  <figure className="relative m-0 my-6 aspect-[1.48] overflow-hidden bg-[#D9D7D0]">
                    <EditorialImg
                      asset={service.image}
                      className="h-full w-full object-cover contrast-[1.03] saturate-[0.8] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0C1C28]/60 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 left-3.5 text-[10px] font-bold tracking-[0.12em] text-[#FFFFFF]"
                    >
                      {meta.label}
                    </span>
                  </figure>
                  <h3 className="max-w-xs font-['Manrope'] text-[1.45rem] font-semibold leading-tight tracking-[-0.025em] text-[#142737]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-3 max-w-sm flex-1 text-sm leading-relaxed text-[#58656E]">
                    {service.summary}
                  </p>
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
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#A64A1D] transition-colors hover:text-[#142737]"
                    >
                      {meta.cta}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-[#46545E]">
            Les visuels présentés sont des illustrations de concepts d’organisation industrielle,
            et non des photographies de chantiers clients.
          </p>
          <div className="mt-8 flex flex-col gap-4 border-t border-[#142737]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-['Manrope'] text-xl font-semibold text-[#142737]">Maintenance et rénovation</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#46545E]">Maintenance et rénovation des marquages et dispositifs de signalétique existants.</p>
            </div>
            <a href="#contact-accueil" onClick={scrollToSection('contact-accueil')} className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-[#A64A1D] hover:text-[#142737]">Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      {/* 5. Method Band — 4-Column Navy Timeline */}
      <section
        id="methode"
        aria-labelledby="method-title"
        className="bg-[#142737] py-20 text-[#F7F6F1] sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_0.65fr] lg:items-start lg:gap-12">
            <div>
              <p className="editorial-eyebrow text-xs font-semibold tracking-[0.12em] text-[#E8A477]">
                Notre méthode
              </p>
              <h2
                id="method-title"
                className="mt-4 max-w-2xl font-['Manrope'] text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#F7F6F1]"
              >
                Du terrain à une lecture{' '}
                <span className="font-editorial-serif text-[#F0B182]">qui tient la route.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[#CBD4D9] lg:pt-8">
              Nous partons du fonctionnement réel du site pour définir les interventions, les préparer avec
              vos équipes et vérifier le résultat sur place.
            </p>
          </div>

          <div className="grid border-y border-[#F7F6F1]/20 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((item, idx) => (
              <article
                key={item.step}
                className={`py-8 lg:min-h-[250px] ${
                  idx > 0
                    ? 'border-t border-[#F7F6F1]/20 sm:border-t-0 lg:border-l lg:pl-6'
                    : ''
                } ${idx === 1 ? 'sm:border-l sm:border-[#F7F6F1]/20 sm:pl-6 lg:pl-6' : ''} ${
                  idx === 2 ? 'sm:border-t sm:border-[#F7F6F1]/20 lg:border-t-0' : ''
                } ${
                  idx === 3
                    ? 'sm:border-l sm:border-t sm:border-[#F7F6F1]/20 sm:pl-6 lg:border-t-0'
                    : ''
                } ${idx < 3 ? 'sm:pr-6' : ''}`}
              >
                <span className="font-editorial-serif tabular-nums text-[1.35rem] text-[#F0B182]">
                  {item.step}
                </span>
                <div className="relative my-6 h-px bg-[#F7F6F1]/25">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[-3px] h-[7px] w-[7px] rounded-full bg-[#D98148]"
                  />
                </div>
                <h3 className="font-['Manrope'] text-[1.25rem] font-semibold leading-snug text-[#F7F6F1]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-[#CBD4D9]">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#CBD4D9]">
              <span>Chaque site possède sa propre logique.</span>
              <strong className="font-semibold tracking-[0.08em] text-[#E8A477]">
                Observer · Concevoir · Déployer · Vérifier
              </strong>
            </div>
            <a
              href="/methodologie/"
              onClick={linkTo('/methodologie/')}
              className="inline-flex shrink-0 items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#F0B182] transition-colors hover:text-[#F7F6F1]"
            >
              Voir les étapes de notre méthode
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Company facts — factual trust signals, not customer testimonials */}
      <section
        aria-labelledby="company-proof-title"
        className="border-y border-[#142737]/10 bg-[#EEECE5]/55 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="editorial-eyebrow text-xs font-semibold tracking-[0.12em] text-[#A64A1D]">
                Repères sur l’entreprise
              </p>
              <h2 id="company-proof-title" className="mt-3 max-w-xl font-['Manrope'] text-2xl font-semibold leading-tight tracking-tight text-[#142737] sm:text-3xl">
                Un interlocuteur marocain, ancré à Casablanca.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#46545E]">
                RIAS Concept est une SARL marocaine créée en {COMPANY.foundedYear}, basée à {COMPANY.addressLocality}.
                Son périmètre d’intervention couvre {COMPANY.serviceArea}.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden border border-[#142737]/10 bg-[#142737]/10 sm:grid-cols-4">
              <div className="bg-[#F7F6F1] p-4 sm:p-5"><dt className="text-xs text-[#58656E]">Structure</dt><dd className="mt-2 font-['Manrope'] text-base font-semibold text-[#142737]">{COMPANY.legalForm}</dd></div>
              <div className="bg-[#F7F6F1] p-4 sm:p-5"><dt className="text-xs text-[#58656E]">Création</dt><dd className="mt-2 font-['Manrope'] text-base font-semibold text-[#142737]">{COMPANY.foundedYear}</dd></div>
              <div className="bg-[#F7F6F1] p-4 sm:p-5"><dt className="text-xs text-[#58656E]">Implantation</dt><dd className="mt-2 font-['Manrope'] text-base font-semibold text-[#142737]">{COMPANY.addressLocality}</dd></div>
              <div className="bg-[#F7F6F1] p-4 sm:p-5"><dt className="text-xs text-[#58656E]">Zone principale</dt><dd className="mt-2 font-['Manrope'] text-sm font-semibold leading-snug text-[#142737]">Casablanca-Settat</dd></div>
            </dl>
          </div>
          <div className="mt-6 flex flex-col gap-3 border-t border-[#142737]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-xs leading-relaxed text-[#58656E]">
              Les visuels du site sont des illustrations de présentation. Ils ne représentent pas des chantiers ou des réalisations clients de RIAS Concept.
            </p>
            <a href="/contact/" onClick={linkTo('/contact/')} className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-[#A64A1D] transition-colors hover:text-[#142737]">
              Échanger sur votre projet <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. Contact panel with optional orientation tool */}
      <section
        id="contact-accueil"
        aria-labelledby="contact-home-title"
        className="bg-[#F7F6F1] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="border-t-2 border-[#D98148] bg-[#142737] p-6 text-[#F7F6F1] sm:p-10 lg:p-14">
            <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div className="min-w-0">
                <p className="editorial-eyebrow text-xs font-semibold tracking-[0.12em] text-[#E8A477]">
                  Parlons de votre espace
                </p>
                <h2
                  id="contact-home-title"
                  className="mt-5 max-w-lg font-['Manrope'] text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#F7F6F1]"
                >
                  Un projet de marquage, de panneaux ou de circulation ?{' '}
                  <span className="font-editorial-serif text-[#F0B182]">
                    Parlons de votre site.
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-[#CBD4D9]">
                  Ville, type de site et besoin : ces trois éléments suffisent pour amorcer l’étude.
                  Un plan ou des photos peuvent compléter votre demande, sans être obligatoires.
                </p>

                <div className="mt-6 border-t border-[#F7F6F1]/20 pt-5">
                  <h3 className="text-sm font-semibold text-[#F7F6F1]">Pour préparer l’échange</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#E4E9EC]">Précisez les zones concernées et les flux à organiser : piétons, chariots ou camions.</p>
                </div>
              </div>

              <div className="min-w-0">
                <ContactForm prefill={contactPrefill} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ and practical resources */}
      <section
        id="questions"
        aria-labelledby="faq-title"
        className="bg-[#FFFEFA] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div className="min-w-0">
              <p className="editorial-eyebrow text-xs font-semibold tracking-[0.12em] text-[#A64A1D]">
                Questions fréquentes
              </p>
              <h2
                id="faq-title"
                className="mt-4 font-['Manrope'] text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#142737]"
              >
                Questions fréquentes
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#58656E]">
                Quelques réponses pour comprendre le périmètre des interventions et la manière
                d’aborder un projet.
              </p>
              <a
                href="/faq/"
                onClick={linkTo('/faq/')}
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#A64A1D] transition-colors hover:text-[#142737]"
              >
                Consulter toute la FAQ
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <AccordionList idPrefix="home-faq" items={homeFaqItems} />
          </div>

          {/* Resources discovery strip */}
          <div className="mt-20 border-t border-[#142737]/15 pt-14">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="editorial-eyebrow text-xs font-semibold tracking-[0.12em] text-[#A64A1D]">
                  Ressources pratiques
                </p>
                <h2 className="mt-3 font-['Manrope'] text-2xl font-semibold tracking-tight text-[#142737] sm:text-3xl">
                  Repères utiles pour vos projets
                </h2>
              </div>
              <a
                href="/ressources/"
                onClick={linkTo('/ressources/')}
                className="inline-flex shrink-0 items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#A64A1D] transition-colors hover:text-[#142737]"
              >
                Lire les guides complets
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="grid gap-6 border-t border-[#142737]/15 pt-8 sm:grid-cols-2">
              {GUIDES.map((guide) => (
                <a
                  key={guide.id}
                  href={guide.route}
                  onClick={linkTo(guide.route)}
                  className="group flex flex-col border-b border-[#142737]/15 pb-6 transition-colors hover:border-[#A64A1D]"
                >
                  <p className="text-xs font-semibold text-[#A64A1D]">{guide.category}</p>
                  <h3 className="mt-2 font-['Manrope'] text-lg font-semibold leading-snug text-[#142737] transition-colors group-hover:text-[#A64A1D]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#58656E]">
                    {guide.excerpt}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Back to top button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Retour en haut de page"
          className="fixed right-5 bottom-5 z-40 grid h-11 w-11 place-items-center border border-[#F7F6F1]/15 bg-[#142737] text-[#F7F6F1] transition-colors duration-200 hover:bg-[#A64A1D]"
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
    <section className="rias-page-hero page-hero-expertise py-16 text-[#F7F6F1] sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Breadcrumb
          tone="dark"
          onNavigate={onNavigate}
          items={[{ label: 'Accueil', route: '/' }, { label: 'Expertises' }]}
        />
        <h1 className="max-w-3xl font-['Manrope'] text-4xl font-extrabold tracking-tight sm:text-5xl">
          {ROUTE_META['/expertises/'].h1}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EEECE5]/82">
          Trois expertises complémentaires qui s’articulent autour d’un même objectif : rendre les
          circulations, zones opérationnelles et consignes immédiatement lisibles.
        </p>
      </div>
    </section>

    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
        {SERVICES.map((service, idx) => (
          <article
            key={service.id}
            className="grid items-center gap-10 border-b border-[#142737]/12 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12"
          >
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <OptimizedImage asset={service.image} aspectClass="aspect-[16/10]" />
            </div>
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <span className="tabular-nums text-xs font-bold tracking-[0.12em] text-[#A64A1D]">
                EXPERTISE {service.number}
              </span>
              <h2 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#142737]">
                {service.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#142737]/80">{service.summary}</p>
              <ul className="mt-6 space-y-2 text-sm text-[#142737]/85">
                {service.solutions.slice(0, 3).map((sol) => (
                  <li key={sol.title} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A64A1D]"
                      aria-hidden="true"
                    />
                    <span>{sol.title}</span>
                  </li>
                ))}
              </ul>
              <a
                href={service.route}
                onClick={(e) => navigateFromLink(e, service.route, onNavigate)}
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#142737] px-5 py-3 text-sm font-semibold text-[#F7F6F1] transition-colors hover:bg-[#A64A1D]"
              >
                Découvrir l’expertise « {service.shortTitle} »
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>

    <ClosingCTA onNavigate={onNavigate} ctaName="expertises_closing" />
  </>
);

const ServicePage: React.FC<{
  service: ServiceDetail;
  onNavigate: (route: CanonicalRoute) => void;
  onContactRequest: (service: string, message: string) => void;
}> = ({ service, onNavigate, onContactRequest }) => (
  <>
    <section className="rias-page-hero page-hero-service py-16 text-[#F7F6F1] sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Breadcrumb
            tone="dark"
            onNavigate={onNavigate}
            items={[
              { label: 'Accueil', route: '/' },
              { label: 'Expertises', route: '/expertises/' },
              { label: service.shortTitle },
            ]}
          />
          <span className="tabular-nums text-xs font-semibold tracking-[0.14em] text-[#D98148] uppercase">
            Expertise {service.number}
          </span>
          <h1 className="mt-3 font-['Manrope'] text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {ROUTE_META[service.route].h1}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#EEECE5]/82">{service.summary}</p>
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
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#D98148] px-6 py-3.5 text-sm font-semibold text-[#111820] transition-colors hover:bg-[#F7F6F1]"
          >
            {service.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="lg:col-span-6">
          <OptimizedImage
            asset={service.image}
            priority
            captionTone="dark"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>
    </section>

    <section className="border-b border-[#142737]/10 bg-[#EEECE5]/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737] sm:text-3xl">
          Enjeux courants rencontrés sur site
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {service.problems.map((problem, idx) => (
            <div
              key={problem}
              className="rounded-xl border border-[#142737]/12 bg-[#FFFFFF] p-6"
            >
              <span className="tabular-nums text-xs font-bold text-[#A64A1D]">0{idx + 1}</span>
              <p className="mt-2 text-sm leading-relaxed text-[#142737]/85">{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737] sm:text-3xl">
          Ce que couvre notre intervention
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {service.solutions.map((sol) => (
            <div
              key={sol.title}
              className="border-t-2 border-[#142737] bg-[#FFFFFF] p-6"
            >
              <h3 className="font-['Manrope'] text-lg font-bold text-[#142737]">{sol.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#142737]/80">{sol.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-[#142737]/12 bg-[#FFFFFF] p-6 sm:p-8">
          <div className="max-w-3xl">
            <h3 className="font-['Manrope'] text-xl font-bold text-[#142737]">Livrables possibles</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#142737]/75">
              Les documents et supports remis sont définis selon le périmètre retenu, les données disponibles et les validations du site. La liste ci-dessous présente des exemples, pas un engagement automatique pour chaque intervention.
            </p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#142737]/85">
                <span aria-hidden="true" className="mt-0.5 text-[#A64A1D]">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          <div className="rounded-xl border border-[#142737]/12 bg-[#FFFFFF] p-6">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
              Zones d’application
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#142737]/85">
              {service.applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#142737]/12 bg-[#FFFFFF] p-6">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
              Précisions techniques
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#142737]/80">
              {service.technicalNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#142737]/12 bg-[#EEECE5] p-6">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
              Bénéfices recherchés
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#142737]">
              {service.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="border-y border-[#142737]/10 bg-[#F7F6F1] py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">Préparer votre demande</p>
          <h2 className="mt-3 font-['Manrope'] text-2xl font-bold text-[#142737] sm:text-3xl">
            Les informations utiles pour cadrer votre projet
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#142737]/75">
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
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142737] px-5 py-3 text-sm font-semibold text-[#F7F6F1] transition-colors hover:bg-[#A64A1D]"
          >
            Préparer mon étude
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="lg:col-span-7 rounded-xl border border-[#142737]/12 bg-white p-6 sm:p-8">
          <h3 className="font-['Manrope'] text-lg font-bold text-[#142737]">Pour un premier échange, rassemblez si possible :</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {service.preparationChecklist.map((item, index) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#142737]/85">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#EEECE5] text-xs font-bold text-[#A64A1D]" aria-hidden="true">
                  {index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-[#142737]/10 pt-4 text-xs leading-relaxed text-[#142737]/65">
            Un plan, des photos ou une estimation de surface sont utiles, mais restent facultatifs pour une première prise de contact.
          </p>
        </div>
      </div>
    </section>

    <section className="border-t border-[#142737]/10 bg-[#EEECE5]/60 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737]">
            Questions fréquentes sur ce service
          </h2>
          <div className="mt-6">
            <AccordionList idPrefix={`service-${service.id}`} items={service.faqs} />
          </div>
        </div>
        <div className="lg:col-span-5">
          <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737]">
            Pages complémentaires
          </h2>
          <ul className="mt-6 space-y-3">
            {service.relatedRoutes.map((rel) => (
              <li key={rel.route}>
                <a
                  href={rel.route}
                  onClick={(e) => navigateFromLink(e, rel.route, onNavigate)}
                  className="flex items-center justify-between rounded-xl border border-[#142737]/12 bg-[#FFFFFF] px-5 py-4 text-sm font-semibold text-[#142737] transition-colors hover:border-[#A64A1D] hover:text-[#A64A1D]"
                >
                  <span>{rel.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#A64A1D]" aria-hidden="true" />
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
    <section className="rias-page-hero page-hero-sectors py-16 text-[#F7F6F1] sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Breadcrumb
            tone="dark"
            onNavigate={onNavigate}
            items={[{ label: 'Accueil', route: '/' }, { label: 'Secteurs' }]}
          />
          <h1 className="font-['Manrope'] text-4xl font-extrabold tracking-tight sm:text-5xl">
            {ROUTE_META['/secteurs/'].h1}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#EEECE5]/82">
            Chaque environnement industriel présente ses propres contraintes de circulation, de
            lisibilité et d’exploitation. Cette page présente les secteurs ciblés par notre
            démarche.
          </p>
        </div>
        <div className="lg:col-span-6">
          <OptimizedImage
            asset={IMAGES.secteurs}
            priority
            captionTone="dark"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector) => (
            <article
              key={sector.number}
              className="flex flex-col rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7"
            >
              <span className="tabular-nums text-xs font-bold tracking-[0.12em] text-[#A64A1D]">
                SECTEUR {sector.number}
              </span>
              <h2 className="mt-3 font-['Manrope'] text-xl font-bold text-[#142737]">
                {sector.title}
              </h2>
              <p className="mt-2 text-xs font-medium text-[#142737]/72">{sector.env}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[#142737]/82">
                {sector.needs}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8 rounded-xl border border-[#142737]/10 bg-[#EEECE5] p-5 text-xs leading-relaxed text-[#142737]/75">
          Précision éditoriale : les secteurs listés correspondent aux environnements professionnels
          ciblés par {COMPANY.brandName}. Aucune référence client ou certification spécifique n’est
          revendiquée sans autorisation écrite et validation technique préalable.
        </p>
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
    <section className="rias-page-hero page-hero-methodology py-16 text-[#F7F6F1] sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Breadcrumb
            tone="dark"
            onNavigate={onNavigate}
            items={[{ label: 'Accueil', route: '/' }, { label: 'Méthodologie' }]}
          />
          <h1 className="font-['Manrope'] text-4xl font-extrabold tracking-tight sm:text-5xl">
            {ROUTE_META['/methodologie/'].h1}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#EEECE5]/82">
            Avant de définir le marquage ou les panneaux, nous examinons les déplacements, les zones
            de travail et les contraintes d’exploitation du site.
          </p>
        </div>
        <div className="lg:col-span-6">
          <OptimizedImage
            asset={IMAGES.methodo}
            priority
            captionTone="dark"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl space-y-8 px-5 sm:px-8">
        {METHODOLOGY_STEPS.map((item) => (
          <article
            key={item.step}
            className="grid gap-6 rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7 sm:grid-cols-12 sm:p-9"
          >
            <div className="sm:col-span-4">
              <span className="tabular-nums font-['Manrope'] text-4xl font-extrabold text-[#A64A1D]">
                {item.step}
              </span>
              <h2 className="mt-2 font-['Manrope'] text-2xl font-bold text-[#142737]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-[#142737]/72">{item.summary}</p>
            </div>
            <div className="sm:col-span-8 sm:border-l sm:border-[#142737]/10 sm:pl-8">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-[#142737]/72 uppercase">
                Points clés de cette étape
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#142737]/85">
                {item.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A64A1D]"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <p className="text-xs leading-relaxed text-[#142737]/72">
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
    <section className="rias-page-hero page-hero-about py-16 text-[#F7F6F1] sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Breadcrumb
          tone="dark"
          onNavigate={onNavigate}
          items={[{ label: 'Accueil', route: '/' }, { label: 'À propos' }]}
        />
        <h1 className="max-w-3xl font-['Manrope'] text-4xl font-extrabold tracking-tight sm:text-5xl">
          {ROUTE_META['/a-propos/'].h1}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EEECE5]/82">
          RIAS Concept accompagne les usines et les entrepôts dans le marquage au sol, la signalétique
          et la préparation des plans de circulation.
        </p>
      </div>
    </section>

    <section className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="space-y-6 text-base leading-relaxed text-[#142737]/85 lg:col-span-7">
          <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737] sm:text-3xl">
            Des repères clairs pour les sites industriels et logistiques
          </h2>
          <p>
            Créée en 2014, {COMPANY.brandName} est une entreprise marocaine basée à Casablanca.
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
              className="font-medium text-[#A64A1D] underline underline-offset-4"
            >
              marquage au sol industriel
            </a>
            , la{' '}
            <a
              href="/signaletique-industrielle/"
              onClick={(e) => navigateFromLink(e, '/signaletique-industrielle/', onNavigate)}
              className="font-medium text-[#A64A1D] underline underline-offset-4"
            >
              signalétique professionnelle
            </a>{' '}
            et la conception de{' '}
            <a
              href="/plans-circulation-industrielle/"
              onClick={(e) => navigateFromLink(e, '/plans-circulation-industrielle/', onNavigate)}
              className="font-medium text-[#A64A1D] underline underline-offset-4"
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

        <aside className="rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7 lg:col-span-5">
          <h2 className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
            Informations d’entreprise publiées
          </h2>
          <dl className="mt-5 divide-y divide-[#142737]/10 text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#142737]/72">Dénomination</dt>
              <dd className="font-semibold text-[#142737]">
                {COMPANY.brandName} {COMPANY.legalForm}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#142737]/72">Création</dt>
              <dd className="tabular-nums font-semibold text-[#142737]">{COMPANY.foundedYear}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#142737]/72">Capital social</dt>
              <dd className="tabular-nums font-semibold text-[#142737]">{COMPANY.shareCapital}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#142737]/72">RC</dt>
              <dd className="font-semibold text-[#142737]">{COMPANY.rc}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#142737]/72">ICE</dt>
              <dd className="tabular-nums font-semibold text-[#142737]">{COMPANY.ice}</dd>
            </div>
            <div className="py-3">
              <dt className="text-[#142737]/72">Zone d’action prioritaire</dt>
              <dd className="mt-1 font-medium text-[#142737]">{COMPANY.serviceArea}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>

    <ClosingCTA onNavigate={onNavigate} ctaName="apropos_closing" />
  </>
);

const ResourcesPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <section className="rias-page-hero page-hero-resources py-16 text-[#F7F6F1] sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Breadcrumb
          tone="dark"
          onNavigate={onNavigate}
          items={[{ label: 'Accueil', route: '/' }, { label: 'Ressources' }]}
        />
        <h1 className="max-w-3xl font-['Manrope'] text-4xl font-extrabold tracking-tight sm:text-5xl">
          {ROUTE_META['/ressources/'].h1}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EEECE5]/82">
          Ces guides s’adressent aux responsables de site, équipes logistiques, production, HSE et achats. Choisissez le sujet correspondant à votre besoin : organiser les espaces d’un entrepôt, examiner les interactions entre piétons et engins, structurer les messages de signalétique ou comparer des devis de marquage sur un périmètre identique.
        </p>
      </div>
    </section>

    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="resource-index-card flex flex-col rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7"
            >
              <div className="resource-index-image mb-6 overflow-hidden rounded-sm">
                <OptimizedImage asset={IMAGES[guide.imageKey]} aspectClass="aspect-[16/9]" />
              </div>
              <div className="flex items-center justify-between gap-3 text-xs font-semibold tracking-[0.08em] text-[#A64A1D] uppercase">
                <span>{guide.category}</span>
                <span className="text-[#142737]/72">{guide.formatLabel}</span>
              </div>
              <h2 className="mt-4 font-['Manrope'] text-xl font-bold leading-snug text-[#142737]">
                {guide.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#142737]/78">
                {guide.excerpt}
              </p>
              <a
                href={guide.route}
                onClick={(e) => navigateFromLink(e, guide.route, onNavigate)}
                className="mt-6 inline-flex items-center gap-2 border-t border-[#142737]/10 pt-4 text-sm font-semibold text-[#142737] transition-colors hover:text-[#A64A1D]"
              >
                Lire « {guide.title} »
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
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
      <section className="rias-page-hero resource-article-hero text-[#F7F6F1]">
        <div className="resource-article-hero-inner mx-auto max-w-5xl px-5 sm:px-8">
          <Breadcrumb
            tone="dark"
            onNavigate={onNavigate}
            items={[
              { label: 'Accueil', route: '/' },
              { label: 'Ressources', route: '/ressources/' },
              { label: guide.title },
            ]}
          />
          <p className="resource-article-kicker">
            {guide.category} <span aria-hidden="true">/</span> {guide.formatLabel}
          </p>
          <h1 className="resource-article-title mt-5">
            {guide.title}
          </h1>
          <p className="resource-article-deck mt-5">
            {guide.excerpt}
          </p>
          <p className="resource-article-byline mt-7">
            Par RIAS Concept · Mis à jour le {modifiedDate}
          </p>
        </div>
      </section>

      <section className="resource-article-shell">
        <div className="resource-article-layout mx-auto grid max-w-5xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_280px]">
          <article className="resource-article-content space-y-10 text-base leading-relaxed text-[#142737]/85">
            <div className="resource-article-featured">
              <OptimizedImage asset={featuredImage} priority aspectClass="aspect-[16/9]" />
            </div>

            <section
              aria-labelledby={`${guide.id}-direct-answer`}
              className="resource-article-answer rounded-xl border-l-4 border-[#A64A1D] bg-[#EEECE5]/70 p-5 sm:p-6"
            >
              <h2
                id={`${guide.id}-direct-answer`}
                className="font-['Manrope'] text-xl font-bold text-[#142737]"
              >
                Quelle réponse retenir ?
              </h2>
              <p className="mt-3">{guide.directAnswer}</p>
            </section>

            <section aria-labelledby={`${guide.id}-takeaways`} className="resource-article-takeaways">
              <h2
                id={`${guide.id}-takeaways`}
                className="font-['Manrope'] text-2xl font-bold text-[#142737]"
              >
                Que faut-il retenir avant de commencer ?
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {guide.takeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>

            <p className="text-sm leading-relaxed text-[#142737]/80">
              Pour passer de ces recommandations à un périmètre d’intervention adapté à votre site,
              consultez notre page
              {' '}
              <a
                href={guide.relatedService.route}
                onClick={(event) => navigateFromLink(event, guide.relatedService.route, onNavigate)}
                className="font-semibold text-[#142737] underline decoration-[#A64A1D]/60 underline-offset-4 hover:text-[#A64A1D]"
              >
                {guide.relatedService.label.toLowerCase()}
              </a>.
            </p>

            <nav
              aria-labelledby={`${guide.id}-contents`}
              className="resource-article-toc rounded-xl border border-[#142737]/12 bg-[#FFFFFF] p-5"
            >
              <h2
                id={`${guide.id}-contents`}
                className="font-['Manrope'] text-lg font-bold text-[#142737]"
              >
                Quelles étapes suivre dans ce guide ?
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
                {guide.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      className="underline decoration-[#142737]/25 underline-offset-4 hover:text-[#A64A1D]"
                      href={`#${section.id}`}
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className="underline decoration-[#142737]/25 underline-offset-4 hover:text-[#A64A1D]"
                    href={`#${guide.id}-faq`}
                  >
                    Questions fréquentes
                  </a>
                </li>
              </ol>
            </nav>

            {guide.sections.map((section) => (
              <section id={section.id} key={section.id} className="resource-article-section scroll-mt-28">
                <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737]">
                  {section.heading}
                </h2>
                <p className="mt-4 font-medium text-[#142737]">{section.answer}</p>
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
                  <div className="mt-5 overflow-x-auto rounded-xl border border-[#142737]/12 bg-[#FFFFFF]">
                    <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                      <caption className="px-4 py-3 text-left font-semibold text-[#142737]">
                        {section.table.caption}
                      </caption>
                      <thead className="bg-[#EEECE5] text-[#142737]">
                        <tr>
                          {section.table.columns.map((column) => (
                            <th
                              key={column}
                              scope="col"
                              className="border-y border-[#142737]/12 px-4 py-3 font-semibold"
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
                            className="align-top even:bg-[#F7F6F1]/70"
                          >
                            {row.map((cell, cellIndex) =>
                              cellIndex === 0 ? (
                                <th
                                  key={`${cellIndex}-${cell}`}
                                  scope="row"
                                  className="border-b border-[#142737]/10 px-4 py-3 font-semibold text-[#142737]"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td
                                  key={`${cellIndex}-${cell}`}
                                  className="border-b border-[#142737]/10 px-4 py-3"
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

            <section id={`${guide.id}-faq`} className="resource-article-faq scroll-mt-28">
              <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737]">
                Quelles questions se posent souvent sur ce sujet ?
              </h2>
              <div className="mt-4 divide-y divide-[#142737]/12 border-y border-[#142737]/12">
                {guide.faqs.map((item) => (
                  <details key={item.q} className="py-4">
                    <summary className="cursor-pointer font-semibold text-[#142737]">
                      {item.q}
                    </summary>
                    <p className="mt-3 text-sm">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="resource-article-cta border-t-2 border-[#D98148] pt-6">
              <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737]">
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
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142737] px-5 py-3 text-sm font-semibold text-[#F7F6F1] hover:bg-[#A64A1D]"
              >
                Demander une étude adaptée à ce sujet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </section>
          </article>
          <aside className="resource-article-sidebar h-fit rounded-2xl border border-[#142737]/12 bg-[#EEECE5]/60 p-6">
            <h2 className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
              Quelles ressources complètent ce guide ?
            </h2>
            <a
              href={guide.relatedService.route}
              onClick={(e) => navigateFromLink(e, guide.relatedService.route, onNavigate)}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#142737] hover:text-[#A64A1D]"
            >
              {guide.relatedService.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/ressources/"
              onClick={(e) => navigateFromLink(e, '/ressources/', onNavigate)}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#142737]/75 hover:text-[#A64A1D]"
            >
              Toutes les ressources
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {guide.relatedGuides.length > 0 && (
              <div className="mt-6 border-t border-[#142737]/12 pt-5">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
                  Guides associés
                </p>
                <ul className="mt-3 space-y-3">
                  {guide.relatedGuides.map((relatedGuide) => (
                    <li key={relatedGuide.route}>
                      <a
                        href={relatedGuide.route}
                        onClick={(e) => navigateFromLink(e, relatedGuide.route, onNavigate)}
                        className="text-sm font-semibold leading-relaxed text-[#142737] underline decoration-[#142737]/25 underline-offset-4 hover:text-[#A64A1D]"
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
    <section className="rias-page-hero page-hero-faq py-16 text-[#F7F6F1] sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Breadcrumb
          tone="dark"
          onNavigate={onNavigate}
          items={[{ label: 'Accueil', route: '/' }, { label: 'FAQ' }]}
        />
        <h1 className="max-w-3xl font-['Manrope'] text-4xl font-extrabold tracking-tight sm:text-5xl">
          {ROUTE_META['/faq/'].h1}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EEECE5]/82">
          Retrouvez les réponses aux interrogations courantes avant de lancer une étude de
          marquage au sol, de signalétique ou de circulation.
        </p>
      </div>
    </section>

    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl space-y-12 px-5 sm:px-8">
        {FAQ_GROUPS.map((group, idx) => (
          <div key={group.group}>
            <h2 className="mb-4 text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">
              {group.group}
            </h2>
            <AccordionList idPrefix={`faq-group-${idx}`} items={group.items} />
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
    <section className="rias-page-hero page-hero-contact py-16 text-[#F7F6F1] sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Breadcrumb
          tone="dark"
          onNavigate={onNavigate}
          items={[{ label: 'Accueil', route: '/' }, { label: 'Contact' }]}
        />
        <h1 className="max-w-3xl font-['Manrope'] text-4xl font-extrabold tracking-tight sm:text-5xl">
          {ROUTE_META['/contact/'].h1}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EEECE5]/82">
          Présentez simplement votre site et le besoin à étudier : organisation des circulations,
          marquage au sol, signalétique ou démarche combinée. La ville et les zones concernées nous
          aident à orienter le premier échange. Les premiers éléments suffisent pour engager l’échange.
          Un plan ou des photos peuvent être ajoutés si vous les avez, mais ne sont pas nécessaires
          pour prendre contact.
        </p>
      </div>
    </section>

    <section className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7">
            <h2 className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
              Coordonnées directes
            </h2>
            <ul className="mt-5 space-y-5 text-sm">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  onClick={() => trackEvent('phone_click', { placement: 'contact_page' })}
                  className="flex items-start gap-3 text-[#142737] transition-colors hover:text-[#A64A1D]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A64A1D]" aria-hidden="true" />
                  <span>
                    <span className="block text-xs text-[#142737]/72">Téléphone</span>
                    <span className="tabular-nums font-semibold">{COMPANY.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  onClick={() => trackEvent('email_click', { placement: 'contact_page' })}
                  className="flex items-start gap-3 text-[#142737] transition-colors hover:text-[#A64A1D]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A64A1D]" aria-hidden="true" />
                  <span className="break-all">
                    <span className="block text-xs text-[#142737]/72">E-mail</span>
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
                  className="flex items-start gap-3 text-[#142737] transition-colors hover:text-[#A64A1D]"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A64A1D]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-xs text-[#142737]/72">Messagerie directe</span>
                    <span className="font-semibold">Ouvrir WhatsApp</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[#142737]/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A64A1D]" aria-hidden="true" />
                <span>
                  <span className="block text-xs text-[#142737]/72">Adresse</span>
                  <span className="leading-relaxed">{COMPANY.address}</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#142737]/10 bg-[#EEECE5] p-6 text-sm leading-relaxed text-[#142737]/82">
            <h2 className="font-['Manrope'] text-base font-bold text-[#142737]">
              Informations utiles pour cadrer le besoin
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed">
              <li>Type de site : usine, entrepôt, plateforme ou atelier</li>
              <li>Ville et zones concernées</li>
              <li>Surface approximative ou dimensions des zones</li>
              <li>Flux à organiser : piétons, chariots, camions ou visiteurs</li>
              <li>Plan existant ou photos, si disponibles</li>
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-[#142737]/70">
              Ces éléments sont facultatifs au premier contact. Vous pouvez commencer avec une
              description simple et compléter les informations lors de l’échange.
            </p>
          </div>
          <div className="rounded-2xl border border-[#142737]/10 bg-[#FFFFFF] p-6">
            <h2 className="font-['Manrope'] text-base font-bold text-[#142737]">
              Après l’envoi de votre demande
            </h2>
            <ol className="mt-3 space-y-3 text-xs leading-relaxed text-[#142737]/80">
              <li><span className="mr-2 font-semibold text-[#A64A1D]">01</span>Votre demande est transmise à RIAS Concept.</li>
              <li><span className="mr-2 font-semibold text-[#A64A1D]">02</span>Les informations communiquées servent à comprendre le site et le besoin.</li>
              <li><span className="mr-2 font-semibold text-[#A64A1D]">03</span>Un échange permet de préciser le périmètre et les éléments nécessaires à la suite.</li>
            </ol>
            <p className="mt-3 text-xs leading-relaxed text-[#142737]/65">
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
  <section className="py-16 sm:py-20">
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <Breadcrumb
        onNavigate={onNavigate}
        items={[{ label: 'Accueil', route: '/' }, { label: 'Mentions légales' }]}
      />
      <h1 className="font-['Manrope'] text-3xl font-extrabold tracking-tight text-[#142737] sm:text-4xl">
        Mentions légales
      </h1>
      <div className="mt-10 space-y-8 rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7 text-sm leading-relaxed text-[#142737]/85 sm:p-10">
        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">1. Éditeur du site</h2>
          <p className="mt-2">
            Le présent site est édité par <strong>{COMPANY.brandName} {COMPANY.legalForm}</strong>,
            société au capital de {COMPANY.shareCapital}, créée en {COMPANY.foundedYear}.
          </p>
          <ul className="mt-3 space-y-1">
            <li>Registre de Commerce (RC) : {COMPANY.rc}</li>
            <li>Identifiant Commun de l’Entreprise (ICE) : {COMPANY.ice}</li>
            <li>Siège social : {COMPANY.address}</li>
            <li>Directeur de la publication : {COMPANY.publicationDirector}</li>
          </ul>
        </div>

        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">2. Contact</h2>
          <p className="mt-2">
            E-mail :{' '}
            <a href={`mailto:${COMPANY.email}`} className="font-medium text-[#A64A1D] underline">
              {COMPANY.email}
            </a>
            <br />
            Téléphone :{' '}
            <a href={COMPANY.phoneHref} className="font-medium text-[#A64A1D] underline">
              {COMPANY.phoneDisplay}
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">3. Hébergement</h2>
          <p className="mt-2">
            Hébergeur : {COMPANY.hostingProvider}
            <br />
            Adresse : {COMPANY.hostingAddress}
            <br />
            Site :{' '}
            <a
              href={COMPANY.hostingWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#A64A1D] underline"
            >
              {COMPANY.hostingWebsite}
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">
            4. Propriété intellectuelle et visuels
          </h2>
          <p className="mt-2">
            L’ensemble des textes, éléments graphiques et contenus du site relève du droit de la
            propriété intellectuelle. Les visuels d’ambiance présents sur le site sont des
            illustrations visuelles et ne représentent pas des photographies de chantiers clients.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const PrivacyPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <section className="py-16 sm:py-20">
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <Breadcrumb
        onNavigate={onNavigate}
        items={[{ label: 'Accueil', route: '/' }, { label: 'Politique de confidentialité' }]}
      />
      <h1 className="font-['Manrope'] text-3xl font-extrabold tracking-tight text-[#142737] sm:text-4xl">
        Politique de confidentialité
      </h1>
      <div className="mt-10 space-y-8 rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7 text-sm leading-relaxed text-[#142737]/85 sm:p-10">
        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">
            1. Responsable du traitement
          </h2>
          <p className="mt-2">
            Le responsable du traitement des données collectées via ce site est{' '}
            <strong>{COMPANY.brandName} {COMPANY.legalForm}</strong>, {COMPANY.address}. Contact :{' '}
            <a href={`mailto:${COMPANY.email}`} className="font-medium text-[#A64A1D] underline">
              {COMPANY.email}
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">
            2. Données collectées et finalité
          </h2>
          <p className="mt-2">
            Lorsque vous soumettez le formulaire de contact, les informations saisies (nom,
            société, fonction, e-mail, téléphone, ville, service souhaité et message) sont utilisées
            pour examiner et traiter votre demande commerciale ou technique. La mesure d’audience via
            Google Tag Manager est activée uniquement après votre acceptation. Les événements prévus
            par le code du site ne transmettent ni coordonnées ni texte libre de votre demande.
          </p>
        </div>

        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">
            3. Conservation et sous-traitance
          </h2>
          <p className="mt-2">
            Le site ne conserve pas de copie des formulaires dans une base de demandes. Lorsque
            l’envoi automatique est activé, les données du formulaire sont transmises par le Worker à
            Resend, prestataire d’acheminement des e-mails, puis à l’adresse de réception configurée
            par {COMPANY.brandName}. Cloudflare héberge le site et fournit Turnstile pour la vérification
            anti-robot. Les messages transmis peuvent rester dans les boîtes de réception et outils de
            messagerie des destinataires. {COMPANY.brandName} doit définir et appliquer leur durée de
            conservation ainsi que les modalités de suppression.
          </p>
        </div>

        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">
            4. Vos droits (Loi n° 09-08 au Maroc)
          </h2>
          <p className="mt-2">
            Conformément à la loi marocaine n° 09-08 relative à la protection des personnes
            physiques à l’égard du traitement des données à caractère personnel, vous disposez d’un
            droit d’accès, de rectification et d’opposition en écrivant à{' '}
            <a href={`mailto:${COMPANY.email}`} className="font-medium text-[#A64A1D] underline">
              {COMPANY.email}
            </a>
            . Vous pouvez aussi utiliser le{' '}
            <a
              href="/contact/"
              onClick={(e) => navigateFromLink(e, '/contact/', onNavigate)}
              className="font-medium text-[#A64A1D] underline underline-offset-4"
            >
              formulaire de contact
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  </section>
);

const NotFoundPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <section className="py-24 sm:py-32">
    <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
      <p className="tabular-nums text-xs font-bold tracking-[0.14em] text-[#A64A1D] uppercase">
        Erreur 404
      </p>
      <h1 className="mt-3 font-['Manrope'] text-4xl font-extrabold tracking-tight text-[#142737] sm:text-5xl">
        Page introuvable
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#142737]/78">
        L’adresse demandée n’existe pas ou a été déplacée. Vous pouvez revenir à l’accueil ou
        consulter nos expertises.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="/"
          onClick={(e) => navigateFromLink(e, '/', onNavigate)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#142737] px-5 py-3 text-sm font-semibold text-[#F7F6F1] hover:bg-[#A64A1D]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour à l’accueil
        </a>
        <a
          href="/expertises/"
          onClick={(e) => navigateFromLink(e, '/expertises/', onNavigate)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#142737]/20 px-5 py-3 text-sm font-semibold text-[#142737] hover:bg-[#EEECE5]"
        >
          Voir nos expertises
        </a>
      </div>
    </div>
  </section>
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
    trackEvent('page_view', {
      page_type: currentRoute ? ROUTE_META[currentRoute].pageType : 'error',
      page_path: currentRoute || window.location.pathname,
      lang: 'fr-MA',
    });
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
