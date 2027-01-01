/** Shared page primitives extracted from App.tsx so route pages can be code-split. */
import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { type CanonicalRoute, COMPANY, ROUTE_META, SERVICES } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { shouldHandleClientNavigation } from '../lib/navigation';

export function navigateFromLink(
  event: React.MouseEvent<HTMLAnchorElement>,
  route: CanonicalRoute,
  onNavigate: (route: CanonicalRoute) => void,
  beforeNavigate?: () => void,
): void {
  if (!shouldHandleClientNavigation(event)) return;
  event.preventDefault();
  beforeNavigate?.();
  onNavigate(route);
}

const INLINE_LINK_RE = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

function isCanonicalRoute(value: string): value is CanonicalRoute {
  return Object.prototype.hasOwnProperty.call(ROUTE_META, value);
}

export function renderParagraphWithLinks(
  text: string,
  onNavigate: (route: CanonicalRoute) => void,
): React.ReactNode {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  INLINE_LINK_RE.lastIndex = 0;

  while ((match = INLINE_LINK_RE.exec(text)) !== null) {
    const fullMatch = match[0] ?? '';
    const label = match[1] ?? fullMatch;
    const href = match[2] ?? '';
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (isCanonicalRoute(href)) {
      nodes.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          onClick={(event) => navigateFromLink(event, href, onNavigate)}
          className="font-semibold text-[#0F2233] underline decoration-[#B84A14]/60 underline-offset-4 transition-colors hover:text-[#B84A14]"
        >
          {label}
        </a>,
      );
    } else {
      nodes.push(fullMatch);
    }
    lastIndex = match.index + fullMatch.length;
  }

  if (lastIndex === 0) return text;
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export const Breadcrumb: React.FC<{
  items: { label: string; route?: CanonicalRoute }[];
  onNavigate: (route: CanonicalRoute) => void;
  tone?: 'light' | 'dark';
}> = ({ items, onNavigate, tone = 'light' }) => {
  const linkClass =
    tone === 'dark' ? 'text-[#CBD4DC] hover:text-[#F6F6F3]' : 'text-[#52616C] hover:text-[#B84A14]';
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

export interface PageHeroImage {
  src: string;
  srcSet?: string;
  alt: string;
  width?: number;
  height?: number;
  objectPosition?: string;
}

export const PageHero: React.FC<{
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
      <div
        className="hero-blueprint-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        className={`relative mx-auto flex w-full flex-1 flex-col justify-end px-5 sm:px-8 ${maxWidthClass} ${spacingClass}`}
      >
        <div
          className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${
            bottomRail ? 'pb-8 sm:pb-10 lg:pb-14' : ''
          }`}
        >
          {breadcrumb && <Breadcrumb tone="dark" onNavigate={onNavigate} items={breadcrumb} />}
          {eyebrow && (
            <p className={`editorial-eyebrow text-[#E9A274] ${centered ? 'justify-center' : ''}`}>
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
            <div
              className={`mt-6 text-xs text-[#CBD4DC]/80 ${centered ? 'flex justify-center' : ''}`}
            >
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

export const AccordionList: React.FC<{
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

export const ClosingCTA: React.FC<{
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
  <section className="bg-[#FFFFFF] py-16 sm:py-24 lg:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-8">
      <div className="rias-cta-band">
        <div
          className="hero-blueprint-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative grid gap-8 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-16 lg:py-20">
          <div className="lg:col-span-7">
            <p className="editorial-eyebrow text-[#E9A274]">Étude &amp; devis</p>
            <h2 className="mt-4 max-w-[20ch] font-['Manrope'] text-[clamp(1.9rem,3.3vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#F6F6F3] [text-wrap:balance]">
              {title}
            </h2>
            <p className="mt-4 max-w-[50ch] text-[15.5px] leading-[1.68] text-[#CBD4DC] sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end xl:flex-row xl:justify-end">
            <a
              href="/contact/"
              onClick={(e) =>
                navigateFromLink(e, '/contact/', onNavigate, () =>
                  trackEvent('cta_click', { cta_name: ctaName, placement: 'closing_band' }),
                )
              }
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#DC7F43] px-7 text-center text-sm font-semibold text-[#0A1824] transition-colors duration-150 hover:bg-[#F6F6F3] sm:w-auto sm:whitespace-nowrap"
            >
              Demander un devis
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={COMPANY.phoneHref}
              onClick={() => trackEvent('phone_click', { placement: 'closing_band' })}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[4px] border border-[#F6F6F3]/28 px-6 text-center text-sm font-medium text-[#F6F6F3] transition-colors duration-150 hover:border-[#E9A274] hover:bg-[#F6F6F3]/10 sm:w-auto sm:whitespace-nowrap"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#E9A274]" aria-hidden="true" />
              <span className="tabular-nums whitespace-nowrap">{COMPANY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const RelatedServices: React.FC<{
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

export const EditorialImg: React.FC<{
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

export const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Usages réels avant tracé',
    desc: 'Flux piétons, engins et quais sont analysés avant chaque préconisation.',
  },
  {
    number: '02',
    title: 'Système visuel cohérent',
    desc: 'Plan, marquage et signalétique sont pensés ensemble pour éviter les contradictions.',
  },
  {
    number: '03',
    title: 'Ancrage à Casablanca-Settat',
    desc: 'SARL marocaine créée en 2014 et basée à Casablanca.',
  },
  {
    number: '04',
    title: 'Périmètre cadré en amont',
    desc: 'Supports, phasages et validations HSE sont cadrés en amont avec vos équipes.',
  },
];
