import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY, CanonicalRoute, ROUTE_META, SERVICES } from '../data/site';
import {
  getAnalyticsConsent,
  getAnalyticsConsentState,
  initGTMIfConfigured,
  isGTMConfigured,
  setAnalyticsConsent,
  trackEvent,
} from '../lib/analytics';
import { shouldHandleClientNavigation } from '../lib/navigation';

interface LayoutProps {
  currentRoute: CanonicalRoute | null;
  onNavigate: (route: CanonicalRoute) => void;
  children: React.ReactNode;
}

const BrandMark: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => (
  <svg
    width="30"
    height="30"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <rect
      width="64"
      height="64"
      rx="14"
      fill={inverted ? 'var(--color-paper)' : 'var(--color-midnight-deep)'}
    />
    <rect
      x="1.5"
      y="1.5"
      width="61"
      height="61"
      rx="12.5"
      fill="none"
      stroke={inverted ? 'var(--color-midnight-deep)' : 'var(--color-paper)'}
      strokeOpacity={inverted ? '0.12' : '0.14'}
      strokeWidth="1.5"
    />
    <path
      fill={inverted ? 'var(--color-midnight-deep)' : 'var(--color-paper)'}
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16 14h19c8 0 13.4 4.8 13.4 11.6 0 6.8-5.4 11.6-13.4 11.6H24V50h-8V14Zm8 7.2v8.8h10.6c3.8 0 6-1.8 6-4.4s-2.2-4.4-6-4.4H24Z"
    />
    <path
      fill={inverted ? 'var(--color-terracotta)' : 'var(--color-copper)'}
      d="M32 39.8h9.4L48.8 50h-9.4L32 39.8Z"
    />
  </svg>
);

export const Layout: React.FC<LayoutProps> = ({ currentRoute, onNavigate, children }) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showConsentBanner, setShowConsentBanner] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isGTMConfigured()) return;
    if (getAnalyticsConsentState() === 'unset') {
      setShowConsentBanner(true);
    }
  }, []);

  // Lock body scroll while the mobile menu is open (Escape/outside-click
  // handling below restores focus to the trigger).
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Move focus into the panel so keyboard users land inside the menu.
    document
      .getElementById('mobile-navigation')
      ?.querySelector<HTMLElement>('a[href]')
      ?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && mobileMenuOpen) {
        const candidates = [
          ...(mobileMenuRef.current?.querySelectorAll<HTMLElement>('button, a[href]') ?? []),
          ...(document
            .getElementById('mobile-navigation')
            ?.querySelectorAll<HTMLElement>('a[href], button') ?? []),
        ].filter((el) => el.offsetParent !== null);
        const first = candidates[0];
        const last = candidates[candidates.length - 1];
        if (first && last) {
          const active = document.activeElement;
          if (e.shiftKey && (active === first || !candidates.includes(active as HTMLElement))) {
            e.preventDefault();
            last.focus();
          } else if (
            !e.shiftKey &&
            (active === last || !candidates.includes(active as HTMLElement))
          ) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      if (e.key === 'Escape') {
        const mobileMenu = mobileMenuRef.current;
        const wasMobileOpen = mobileMenuOpen;
        const focusInsideDropdown = Boolean(
          servicesOpen && dropdownRef.current?.contains(document.activeElement),
        );
        setMobileMenuOpen(false);
        setServicesOpen(false);
        if (wasMobileOpen) {
          mobileMenu?.querySelector('button')?.focus();
        } else if (focusInsideDropdown) {
          dropdownButtonRef.current?.focus();
        }
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) setServicesOpen(false);
      const inPanel = document.getElementById('mobile-navigation')?.contains(target);
      if (mobileMenuOpen && !inPanel && !mobileMenuRef.current?.contains(target))
        setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen, servicesOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);

    if (getAnalyticsConsent()) {
      initGTMIfConfigured();
      trackEvent('page_view', {
        page_type: currentRoute ? ROUTE_META[currentRoute].pageType : 'error',
        page_path: currentRoute || window.location.pathname,
        lang: 'fr-MA',
      });
    }
  }, [currentRoute]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: CanonicalRoute) => {
    if (!shouldHandleClientNavigation(e)) return;
    e.preventDefault();
    onNavigate(route);
  };

  const isServicesActive =
    currentRoute === '/expertises/' ||
    currentRoute === '/marquage-au-sol-industriel/' ||
    currentRoute === '/signaletique-industrielle/' ||
    currentRoute === '/plans-circulation-industrielle/';

  const handleConsent = (granted: boolean) => {
    setAnalyticsConsent(granted);
    if (granted) {
      trackEvent('page_view', {
        page_type: currentRoute ? ROUTE_META[currentRoute].pageType : 'error',
        page_path: currentRoute || window.location.pathname,
        lang: 'fr-MA',
      });
    }
    setShowConsentBanner(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[4px] focus:bg-midnight focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-paper"
      >
        Aller au contenu principal
      </a>

      <header
        className={`sticky top-0 z-50 border-b bg-paper transition-colors duration-150 ${
          isScrolled ? 'border-midnight/18' : 'border-midnight/10'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-8">
          {/* Zone 1: Single-line brand mark & wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-midnight no-underline sm:gap-2.5"
            aria-label="RIAS Concept — Accueil"
          >
            <BrandMark />
            <span className="font-display text-[15.5px] font-bold tracking-[-0.025em] text-midnight sm:text-[17px]">
              RIAS Concept
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Navigation principale" className="hidden items-center gap-2 lg:flex">
            <div
              ref={dropdownRef}
              className="relative"
              onBlur={(e) => {
                if (servicesOpen && !e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setServicesOpen(false);
                }
              }}
            >
              <button
                ref={dropdownButtonRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="expertises-menu"
                aria-current={isServicesActive ? 'page' : undefined}
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`nav-link-underline inline-flex min-h-11 shrink-0 items-center gap-1.5 px-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  isServicesActive ? 'text-terracotta' : 'text-midnight hover:text-terracotta'
                }`}
              >
                Expertises
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${servicesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  id="expertises-menu"
                  className="absolute top-full left-0 mt-2 w-[310px] rounded-[6px] border border-midnight/14 bg-paper-pure p-2 shadow-[0_18px_42px_rgba(15,34,51,0.12)]"
                >
                  <a
                    href="/expertises/"
                    onClick={(e) => handleLinkClick(e, '/expertises/')}
                    aria-current={currentRoute === '/expertises/' ? 'page' : undefined}
                    className="flex items-center justify-between rounded-[4px] px-3.5 py-2.5 text-sm font-semibold text-midnight transition-colors hover:bg-mineral"
                  >
                    <span>Vue d’ensemble</span>
                    <ArrowRight className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  </a>
                  <div className="my-1.5 h-px bg-midnight/10" />
                  {SERVICES.map((service) => (
                    <a
                      key={service.id}
                      href={service.route}
                      onClick={(e) => handleLinkClick(e, service.route)}
                      aria-current={currentRoute === service.route ? 'page' : undefined}
                      className={`block rounded-[4px] px-3.5 py-2.5 transition-colors hover:bg-mineral ${
                        currentRoute === service.route ? 'bg-mineral/80' : ''
                      }`}
                    >
                      <span className="flex items-baseline gap-2.5">
                        <span className="tabular-nums text-xs font-semibold text-terracotta">
                          {service.number}
                        </span>
                        <span className="text-sm font-medium text-midnight">
                          {service.shortTitle}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {(
              [
                { label: 'Secteurs', route: '/secteurs/' },
                { label: 'Méthode', route: '/methodologie/' },
                { label: 'Ressources', route: '/ressources/' },
                { label: 'À propos', route: '/a-propos/' },
              ] as const
            ).map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={currentRoute === item.route ? 'page' : undefined}
                className={`nav-link-underline inline-flex min-h-11 shrink-0 items-center px-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  currentRoute === item.route
                    ? 'text-terracotta'
                    : 'text-midnight hover:text-terracotta'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile menu button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href="/contact/"
              onClick={(e) => {
                trackEvent('cta_click', { cta_name: 'header_devis', placement: 'header' });
                handleLinkClick(e, '/contact/');
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-[4px] bg-midnight px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-paper transition-colors duration-150 hover:bg-terracotta sm:gap-2 sm:px-4 sm:text-sm"
            >
              <span className="sm:hidden">Devis</span>
              <span className="hidden sm:inline">Demander un devis</span>
              <ArrowRight className="hidden h-3.5 w-3.5 min-[380px]:block" aria-hidden="true" />
            </a>

            <div ref={mobileMenuRef} className="mobile-menu relative lg:hidden">
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={
                  mobileMenuOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'
                }
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="mobile-menu-trigger inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-midnight/18 text-midnight transition-colors hover:bg-mineral"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div
          id="mobile-navigation"
          hidden={!mobileMenuOpen}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a')) setMobileMenuOpen(false);
          }}
          className="border-t border-midnight/10 bg-paper px-5 pt-4 pb-6 lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-0.5">
            <a
              href="/expertises/"
              onClick={(e) => handleLinkClick(e, '/expertises/')}
              aria-current={isServicesActive ? 'page' : undefined}
              className="flex min-h-11 items-center rounded-[4px] px-3 py-2 text-base font-semibold text-midnight hover:bg-mineral"
            >
              Expertises
            </a>
            <div className="ml-3 flex flex-col gap-0.5 border-l border-midnight/12 pl-3">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={service.route}
                  onClick={(e) => handleLinkClick(e, service.route)}
                  aria-current={currentRoute === service.route ? 'page' : undefined}
                  className="flex min-h-11 items-center gap-2 rounded-[4px] px-2 py-2 text-sm text-ink-secondary hover:bg-mineral hover:text-midnight"
                >
                  <span className="tabular-nums text-xs font-semibold text-terracotta">
                    {service.number}
                  </span>
                  <span>{service.shortTitle}</span>
                </a>
              ))}
            </div>
            {(
              [
                { label: 'Secteurs', route: '/secteurs/' },
                { label: 'Méthodologie', route: '/methodologie/' },
                { label: 'Ressources & guides', route: '/ressources/' },
                { label: 'Questions fréquentes', route: '/faq/' },
                { label: 'À propos', route: '/a-propos/' },
                { label: 'Contact', route: '/contact/' },
              ] as const
            ).map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={currentRoute === item.route ? 'page' : undefined}
                className={`flex min-h-11 items-center rounded-[4px] px-3 py-2 text-base font-medium hover:bg-mineral ${
                  currentRoute === item.route ? 'text-terracotta' : 'text-midnight'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 border-t border-midnight/10 pt-4">
            <a
              href="/contact/"
              onClick={(e) => {
                trackEvent('cta_click', { cta_name: 'mobile_devis', placement: 'mobile_menu' });
                handleLinkClick(e, '/contact/');
              }}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-midnight px-4 py-3 text-sm font-semibold text-paper hover:bg-terracotta"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
              <a
                href={COMPANY.phoneHref}
                onClick={() => trackEvent('phone_click', { placement: 'mobile_menu' })}
                className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-midnight hover:text-terracotta"
              >
                <Phone className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'mobile_menu' })}
                className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-midnight hover:text-terracotta"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="contenu" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <footer className="relative border-t-2 border-t-copper bg-midnight-deep text-paper">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:pt-16 lg:pb-12">
          {/* Structured directory grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-x-10 lg:pb-14">
            <div className="col-span-2 lg:col-span-4 lg:pr-6">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex min-h-11 items-center gap-3 no-underline"
              >
                <BrandMark inverted />
                <span className="font-display text-lg font-bold tracking-[-0.03em] text-paper">
                  {COMPANY.brandName}
                </span>
              </a>
              <p className="mt-4 max-w-sm text-[13.5px] leading-[1.7] text-on-dark-muted">
                {COMPANY.signature} Marquage au sol industriel, signalétique professionnelle et
                plans de circulation pour les sites industriels et logistiques au Maroc.
              </p>
              <dl className="mt-6 grid max-w-xs grid-cols-2 gap-4 border-t border-paper/12 pt-5 text-xs">
                <div>
                  <dt className="text-on-dark-muted/80">Création</dt>
                  <dd className="mt-1 tabular-nums font-display font-semibold text-paper">
                    {COMPANY.foundedYear}
                  </dd>
                </div>
                <div>
                  <dt className="text-on-dark-muted/80">Implantation</dt>
                  <dd className="mt-1 font-display font-semibold text-paper">Casablanca, Maroc</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-3">
              <p className="footer-title text-xs font-semibold tracking-[0.04em] text-copper-soft">
                Expertises
              </p>
              <ul className="mt-3 space-y-0 text-[13.5px] sm:mt-4 sm:space-y-0.5">
                <li>
                  <a
                    href="/expertises/"
                    onClick={(e) => handleLinkClick(e, '/expertises/')}
                    className="text-on-dark-muted/85 transition-colors hover:text-paper"
                  >
                    Toutes nos expertises
                  </a>
                </li>
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={service.route}
                      onClick={(e) => handleLinkClick(e, service.route)}
                      className="text-on-dark-muted/85 transition-colors hover:text-paper"
                    >
                      {service.shortTitle}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/methodologie/"
                    onClick={(e) => handleLinkClick(e, '/methodologie/')}
                    className="text-on-dark-muted/85 transition-colors hover:text-paper"
                  >
                    Méthodologie
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="footer-title text-xs font-semibold tracking-[0.04em] text-copper-soft">
                Navigation
              </p>
              <ul className="mt-3 space-y-0 text-[13.5px] sm:mt-4 sm:space-y-0.5">
                <li>
                  <a
                    href="/secteurs/"
                    onClick={(e) => handleLinkClick(e, '/secteurs/')}
                    className="text-on-dark-muted/85 transition-colors hover:text-paper"
                  >
                    Secteurs ciblés
                  </a>
                </li>
                <li>
                  <a
                    href="/a-propos/"
                    onClick={(e) => handleLinkClick(e, '/a-propos/')}
                    className="text-on-dark-muted/85 transition-colors hover:text-paper"
                  >
                    À propos
                  </a>
                </li>
                <li>
                  <a
                    href="/ressources/"
                    onClick={(e) => handleLinkClick(e, '/ressources/')}
                    className="text-on-dark-muted/85 transition-colors hover:text-paper"
                  >
                    Ressources
                  </a>
                </li>
                <li>
                  <a
                    href="/faq/"
                    onClick={(e) => handleLinkClick(e, '/faq/')}
                    className="text-on-dark-muted/85 transition-colors hover:text-paper"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="/contact/"
                    onClick={(e) => handleLinkClick(e, '/contact/')}
                    className="text-on-dark-muted/85 transition-colors hover:text-paper"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-3">
              <p className="footer-title text-xs font-semibold tracking-[0.04em] text-copper-soft">
                Contact direct
              </p>
              <ul className="mt-3 divide-y divide-paper/8 text-[13.5px] text-on-dark-muted sm:mt-4">
                <li>
                  <a
                    href={COMPANY.phoneHref}
                    onClick={() => trackEvent('phone_click', { placement: 'footer' })}
                    className="group inline-flex w-full items-center gap-3 whitespace-nowrap py-1.5 transition-colors hover:text-paper"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                    <span className="tabular-nums font-medium text-paper/95 group-hover:text-paper">
                      {COMPANY.phoneDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    onClick={() => trackEvent('email_click', { placement: 'footer' })}
                    className="inline-flex min-w-0 max-w-full items-center gap-3 break-all py-1.5 transition-colors hover:text-paper"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                    <span>{COMPANY.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { placement: 'footer' })}
                    className="inline-flex w-full items-center gap-3 py-1.5 transition-colors hover:text-paper"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 py-3 text-[12.5px] leading-relaxed text-on-dark-muted/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                  <span>{COMPANY.address}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal bottom bar */}
          <div className="flex flex-col gap-3 border-t border-paper/12 pt-6 text-xs leading-relaxed text-on-dark-muted/85 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-7">
            <p className="tabular-nums">
              © {new Date().getFullYear()} {COMPANY.brandName} {COMPANY.legalForm}. RC {COMPANY.rc}{' '}
              · ICE {COMPANY.ice}.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <a
                href="/mentions-legales/"
                onClick={(e) => handleLinkClick(e, '/mentions-legales/')}
                className="inline-flex items-center transition-colors hover:text-paper"
              >
                Mentions légales
              </a>
              <a
                href="/confidentialite/"
                onClick={(e) => handleLinkClick(e, '/confidentialite/')}
                className="inline-flex items-center transition-colors hover:text-paper"
              >
                Politique de confidentialité
              </a>
            </div>
          </div>
        </div>
      </footer>

      {showConsentBanner && (
        <div
          role="region"
          aria-label="Préférences de mesure d’audience"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-[6px] border border-paper/15 bg-midnight p-4 text-paper shadow-[0_18px_42px_rgba(10,24,36,0.3)] sm:bottom-5 sm:left-5"
        >
          <p className="text-sm leading-relaxed text-paper/90">
            Mesure d’audience anonyme pour améliorer le site. Vous pouvez accepter ou refuser.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => handleConsent(true)}
              className="min-h-11 flex-1 rounded-[4px] bg-copper px-4 py-2 text-xs font-semibold text-midnight-deep transition-colors hover:bg-paper sm:flex-none"
            >
              Accepter
            </button>
            <button
              type="button"
              onClick={() => handleConsent(false)}
              className="min-h-11 flex-1 rounded-[4px] border border-paper/30 px-4 py-2 text-xs font-semibold text-paper transition-colors hover:bg-paper/10 sm:flex-none"
            >
              Refuser
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
