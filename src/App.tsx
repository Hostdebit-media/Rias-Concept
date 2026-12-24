import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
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
import { Simulator, SimulatorSelection } from './components/Simulator';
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
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route!);
                }}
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
  <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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
          onClick={(e) => {
            e.preventDefault();
            trackEvent('cta_click', { cta_name: ctaName, placement: 'closing_band' });
            onNavigate('/contact/');
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D98148] px-6 py-3.5 text-sm font-semibold text-[#111820] transition-colors hover:bg-[#F7F6F1]"
        >
          Demander une étude de site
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

const HomePage: React.FC<{
  onNavigate: (route: CanonicalRoute) => void;
  onApplySimulator: (selection: SimulatorSelection) => void;
}> = ({ onNavigate, onApplySimulator }) => {
  const linkTo = (route: CanonicalRoute) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <>
      {/* Hero */}
      <section className="border-b border-[#142737]/10 bg-[#142737] text-[#F7F6F1]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D98148] uppercase">
              Marquage industriel · Signalétique · Plans de circulation
            </p>
            <h1 className="mt-4 font-['Manrope'] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#F7F6F1] sm:text-5xl lg:text-[54px]">
              {COMPANY.signature}
            </h1>
            <p className="mt-5 font-['Manrope'] text-lg font-medium text-[#EEECE5]/90 sm:text-xl">
              {COMPANY.secondaryTagline}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EEECE5]/78">
              RIAS Concept accompagne les usines, entrepôts et plateformes logistiques au Maroc
              dans la structuration de leurs espaces opérationnels — de l’étude des flux au
              déploiement du marquage au sol et de la signalétique.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="/contact/"
                onClick={(e) => {
                  trackEvent('cta_click', { cta_name: 'hero_study', placement: 'hero' });
                  linkTo('/contact/')(e);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D98148] px-6 py-3.5 text-sm font-semibold text-[#111820] transition-colors hover:bg-[#F7F6F1]"
              >
                Demander une étude de site
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/expertises/"
                onClick={(e) => {
                  trackEvent('cta_click', { cta_name: 'hero_services', placement: 'hero' });
                  linkTo('/expertises/')(e);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-[#EEECE5]/30 px-6 py-3.5 text-sm font-semibold text-[#F7F6F1] transition-colors hover:bg-[#EEECE5]/10"
              >
                Découvrir nos expertises
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <OptimizedImage
              asset={IMAGES.hero}
              priority
              captionTone="dark"
              aspectClass="aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      {/* Positioning band */}
      <section className="border-b border-[#142737]/10 bg-[#EEECE5] py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">
              Positionnement
            </p>
            <h2 className="mt-2 font-['Manrope'] text-2xl font-bold tracking-tight text-[#142737] sm:text-3xl">
              Au-delà du traçage, une logique d’organisation visuelle.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-[#142737]/82">
              Établie à Casablanca depuis {COMPANY.foundedYear}, {COMPANY.brandName} aborde chaque
              site industriel ou logistique comme un système de déplacements à rendre immédiatement
              lisible. L’objectif : clarifier les allées, distinguer les flux piétons et engins, et
              relayer les consignes par une signalétique cohérente.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Core Services */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">
                Trois expertises complémentaires
              </p>
              <h2 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#142737] sm:text-4xl">
                Des solutions structurées pour rendre vos espaces lisibles
              </h2>
            </div>
            <a
              href="/expertises/"
              onClick={linkTo('/expertises/')}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#A64A1D] transition-colors hover:text-[#142737]"
            >
              Voir toutes les expertises
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#142737]/12 bg-[#FFFFFF]"
              >
                <div className="p-4 pb-0">
                  <OptimizedImage
                    asset={service.image}
                    showCaption={false}
                    aspectClass="aspect-[16/10]"
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="tabular-nums text-xs font-bold tracking-[0.12em] text-[#A64A1D]">
                    {service.number}
                  </span>
                  <h3 className="mt-2 font-['Manrope'] text-xl font-bold text-[#142737]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#142737]/78">
                    {service.summary}
                  </p>
                  <div className="mt-6 border-t border-[#142737]/10 pt-4">
                    <a
                      href={service.route}
                      onClick={linkTo(service.route)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#142737] transition-colors hover:text-[#A64A1D]"
                    >
                      Explorer l’expertise
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#142737]/72">
            Note : les visuels présentés ci-dessus sont des illustrations visuelles de concepts
            d’organisation industrielle, et non des photographies de chantiers clients.
          </p>
        </div>
      </section>

      {/* Methodology preview */}
      <section className="border-y border-[#142737]/10 bg-[#EEECE5] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">
                Méthodologie
              </p>
              <h2 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#142737] sm:text-4xl">
                Une démarche claire en quatre étapes
              </h2>
            </div>
            <a
              href="/methodologie/"
              onClick={linkTo('/methodologie/')}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#A64A1D] hover:text-[#142737]"
            >
              Découvrir le déroulé complet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col border-t-2 border-[#142737] bg-[#F7F6F1] p-6"
              >
                <span className="tabular-nums font-['Manrope'] text-2xl font-extrabold text-[#A64A1D]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-['Manrope'] text-lg font-bold text-[#142737]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#142737]/78">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simulator */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">
              Outil d’orientation
            </p>
            <h2 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#142737] sm:text-4xl">
              Cadrer votre besoin avant le premier échange
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#142737]/78">
              Sélectionnez votre contexte pour préparer les points clés à aborder lors de l’étude
              et préremplir votre demande de contact.
            </p>
          </div>
          <Simulator onApplyToContact={onApplySimulator} />
        </div>
      </section>

      {/* Target sectors */}
      <section className="border-t border-[#142737]/10 bg-[#EEECE5]/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">
                Secteurs ciblés
              </p>
              <h2 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#142737] sm:text-4xl">
                Des réponses pensées pour les environnements exigeants
              </h2>
            </div>
            <a
              href="/secteurs/"
              onClick={linkTo('/secteurs/')}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#A64A1D] hover:text-[#142737]"
            >
              Explorer les secteurs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#142737]/12 bg-[#142737]/12 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sector) => (
              <div key={sector.number} className="bg-[#FFFFFF] p-7">
                <span className="tabular-nums text-xs font-bold tracking-[0.12em] text-[#A64A1D]">
                  {sector.number}
                </span>
                <h3 className="mt-2 font-['Manrope'] text-lg font-bold text-[#142737]">
                  {sector.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#142737]/75">{sector.needs}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#142737]/72">
            Ces environnements représentent les marchés ciblés par nos expertises d’organisation
            visuelle et ne constituent pas une liste de références clients publiées.
          </p>
        </div>
      </section>

      {/* Resources & FAQ preview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">
              Ressources pratiques
            </p>
            <h2 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#142737]">
              Repères utiles pour vos projets
            </h2>
            <div className="mt-8 divide-y divide-[#142737]/12 border-y border-[#142737]/12">
              {GUIDES.map((guide) => (
                <a
                  key={guide.id}
                  href="/ressources/"
                  onClick={linkTo('/ressources/')}
                  className="group block py-5 transition-colors"
                >
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#A64A1D] uppercase">
                    {guide.category}
                  </p>
                  <h3 className="mt-1.5 font-['Manrope'] text-lg font-bold text-[#142737] transition-colors group-hover:text-[#A64A1D]">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#142737]/75">
                    {guide.excerpt}
                  </p>
                </a>
              ))}
            </div>
            <a
              href="/ressources/"
              onClick={linkTo('/ressources/')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#142737] hover:text-[#A64A1D]"
            >
              Lire les guides complets
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A64A1D] uppercase">
              Questions fréquentes
            </p>
            <h2 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#142737]">
              L’essentiel avant de nous contacter
            </h2>
            <div className="mt-8">
              <AccordionList
                idPrefix="home-faq"
                items={[
                  ...FAQ_GROUPS[0].items.slice(0, 2),
                  FAQ_GROUPS[1].items[0],
                  FAQ_GROUPS[1].items[1],
                ]}
              />
            </div>
            <a
              href="/faq/"
              onClick={linkTo('/faq/')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#142737] hover:text-[#A64A1D]"
            >
              Consulter toute la FAQ
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ClosingCTA onNavigate={onNavigate} ctaName="home_closing" />
    </>
  );
};

const ExpertisesPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(service.route);
                }}
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#142737] px-5 py-3 text-sm font-semibold text-[#F7F6F1] transition-colors hover:bg-[#A64A1D]"
              >
                Consulter le détail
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
}> = ({ service, onNavigate }) => (
  <>
    <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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
              e.preventDefault();
              trackEvent('cta_click', { cta_name: `service_${service.id}`, placement: 'service_hero' });
              onNavigate('/contact/');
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
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.route);
                  }}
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
    <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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

    <ClosingCTA onNavigate={onNavigate} ctaName="secteurs_closing" />
  </>
);

const MethodologyPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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
            Avant toute application au sol ou pose de panneau, la compréhension des usages réels
            garantit un résultat cohérent, lisible et adapté à vos contraintes de production.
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
          Les livrables exacts (plans, schémas, prescriptions techniques et calendrier) sont
          convenus conjointement dans la proposition commerciale selon le périmètre retenu.
        </p>
      </div>
    </section>

    <ClosingCTA onNavigate={onNavigate} ctaName="methodo_closing" />
  </>
);

const AboutPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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
          Une approche sobre et pragmatique dédiée à la clarté des circulations et à l’organisation
          visuelle des environnements industriels et logistiques.
        </p>
      </div>
    </section>

    <section className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="space-y-6 text-base leading-relaxed text-[#142737]/85 lg:col-span-7">
          <h2 className="font-['Manrope'] text-2xl font-bold text-[#142737] sm:text-3xl">
            Notre vocation : rendre l’organisation industrielle visible
          </h2>
          <p>
            Fondée en {COMPANY.foundedYear} sous la forme d’une {COMPANY.legalForm} basée à
            Casablanca, {COMPANY.brandName} intervient autour de trois leviers complémentaires : le
            marquage au sol industriel, la signalétique professionnelle et la conception de plans de
            circulation.
          </p>
          <p>
            Notre conviction est simple : un espace bien identifié facilite le travail quotidien,
            réduit les ambiguïtés de circulation et appuie concrètement la compréhension des
            consignes HSE et logistiques par l’ensemble des équipes et intervenants.
          </p>
          <p>
            Plutôt que d’appliquer des solutions standardisées, nous privilégions un échange de
            cadrage avec les responsables de site, de maintenance, de logistique ou QHSE afin
            d’adapter le repérage visuel aux contraintes réelles de chaque bâtiment.
          </p>
        </div>

        <aside className="rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7 lg:col-span-5">
          <h2 className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
            Informations vérifiées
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
}) => {
  const [activeGuide, setActiveGuide] = useState<GuideArticle | null>(null);

  useEffect(() => {
    if (!activeGuide) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGuide(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeGuide]);

  return (
    <>
      <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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
            Notes pratiques et grilles de lecture pour préparer la structuration des circulations,
            du marquage au sol et de la signalétique sur votre site.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="flex flex-col rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-7"
              >
                <div className="flex items-center justify-between gap-3 text-xs font-semibold tracking-[0.08em] text-[#A64A1D] uppercase">
                  <span>{guide.category}</span>
                  <span className="text-[#142737]/72">{guide.readTime}</span>
                </div>
                <h2 className="mt-4 font-['Manrope'] text-xl font-bold leading-snug text-[#142737]">
                  {guide.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#142737]/78">
                  {guide.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="mt-6 inline-flex items-center gap-2 border-t border-[#142737]/10 pt-4 text-sm font-semibold text-[#142737] transition-colors hover:text-[#A64A1D]"
                >
                  Lire le guide complet
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111820]/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#F7F6F1] p-7 shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#A64A1D] uppercase">
                  {activeGuide.category}
                </p>
                <h2
                  id="guide-modal-title"
                  className="mt-2 font-['Manrope'] text-2xl font-bold text-[#142737] sm:text-3xl"
                >
                  {activeGuide.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Fermer le guide"
                onClick={() => setActiveGuide(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#142737]/15 text-[#142737] hover:bg-[#EEECE5]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 space-y-6">
              {activeGuide.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-['Manrope'] text-lg font-bold text-[#142737]">
                    {section.heading}
                  </h3>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-2 text-sm leading-relaxed text-[#142737]/85"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#142737]/12 pt-6">
              <a
                href={activeGuide.relatedService.route}
                onClick={(e) => {
                  e.preventDefault();
                  const route = activeGuide.relatedService.route;
                  setActiveGuide(null);
                  onNavigate(route);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#142737] px-5 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#A64A1D]"
              >
                {activeGuide.relatedService.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="text-sm font-medium text-[#142737]/75 hover:text-[#142737]"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      <ClosingCTA onNavigate={onNavigate} ctaName="ressources_closing" />
    </>
  );
};

const FaqPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({ onNavigate }) => (
  <>
    <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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

    <ClosingCTA onNavigate={onNavigate} ctaName="faq_closing" />
  </>
);

const ContactPage: React.FC<{
  prefill: ContactPrefill | null;
  onNavigate: (route: CanonicalRoute) => void;
}> = ({ prefill, onNavigate }) => (
  <>
    <section className="bg-[#142737] py-16 text-[#F7F6F1] sm:py-20">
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
          Échangez directement avec {COMPANY.brandName} ou utilisez le formulaire pour préciser
          votre site, vos flux et le type d’intervention envisagé.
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
              Éléments utiles pour accélérer l’étude
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed">
              <li>Type de site (usine, entrepôt, plateforme, atelier)</li>
              <li>Ville ou zone industrielle concernée</li>
              <li>Estimation approximative des surfaces ou zones</li>
              <li>Existence d’un plan de masse ou de photos</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ContactForm prefill={prefill} onNavigate={onNavigate} />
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
            <li>Identifiant fiscal (IF) / Taxe professionnelle (TP) : [À confirmer par le propriétaire]</li>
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
            société, fonction, e-mail, téléphone, ville, service souhaité et message) sont
            uniquement utilisées pour analyser et répondre à votre demande commerciale ou technique.
            Aucune donnée personnelle n’est transmise aux outils de mesure d’audience.
          </p>
        </div>

        <div>
          <h2 className="font-['Manrope'] text-lg font-bold text-[#142737]">
            3. Conservation et sous-traitance
          </h2>
          <p className="mt-2">
            Durée de conservation exacte : [À confirmer par le propriétaire selon sa politique
            interne et ses obligations légales].
            <br />
            Prestataire d’hébergement : {COMPANY.hostingProvider}. Prestataire d’acheminement des
            e-mails du formulaire : [À confirmer lors de l’activation du service d’envoi].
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
            . Les formalités déclaratives éventuelles auprès de la CNDP doivent être confirmées par
            le responsable du traitement : [À confirmer].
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
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#142737] px-5 py-3 text-sm font-semibold text-[#F7F6F1] hover:bg-[#A64A1D]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour à l’accueil
        </a>
        <a
          href="/expertises/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/expertises/');
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-[#142737]/20 px-5 py-3 text-sm font-semibold text-[#142737] hover:bg-[#EEECE5]"
        >
          Voir nos expertises
        </a>
      </div>
    </div>
  </section>
);

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<CanonicalRoute | null>(() =>
    resolveInitialRoute()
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

  const handleApplySimulator = useCallback(
    (selection: SimulatorSelection) => {
      setContactPrefill({
        service: selection.service,
        message: selection.summary,
      });
      navigate('/contact/');
    },
    [navigate]
  );

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={navigate} onApplySimulator={handleApplySimulator} />;
      case '/expertises/':
        return <ExpertisesPage onNavigate={navigate} />;
      case '/marquage-au-sol-industriel/':
        return <ServicePage service={SERVICES[0]} onNavigate={navigate} />;
      case '/signaletique-industrielle/':
        return <ServicePage service={SERVICES[1]} onNavigate={navigate} />;
      case '/plans-circulation-industrielle/':
        return <ServicePage service={SERVICES[2]} onNavigate={navigate} />;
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
