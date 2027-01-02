/**
 * App shell: routing state only. Page components live in src/pages/* and are
 * loaded lazily per route so the entry bundle stays small; shared page
 * primitives live in src/components/page-shared.tsx.
 */
import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import type { ContactPrefill } from './components/ContactForm';
import { SERVICES, normalizeRoutePath, type CanonicalRoute, type ServiceDetail } from './data/site';
import { GUIDE_ROUTES } from './data/routes';
import { initGTMIfConfigured } from './lib/analytics';
import { applySEO } from './lib/seo';

const HomePage = lazy(() => import('./pages/HomePage'));
const ExpertisesPage = lazy(() => import('./pages/ExpertisesPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const SectorsPage = lazy(() => import('./pages/SectorsPage'));
const MethodologyPage = lazy(() => import('./pages/MethodologyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const ResourceArticlePage = lazy(() => import('./pages/ResourceArticlePage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

/** Shown only while a route chunk loads on a cold client-side navigation. */
const PageFallback: React.FC = () => (
  <section
    aria-busy="true"
    className="flex min-h-[480px] items-center justify-center bg-midnight-deep text-paper"
  >
    <span className="text-sm font-medium">Chargement…</span>
  </section>
);

// Pure route resolution: no history side effects during render. The URL bar
// is normalized afterwards in an effect (see normalizeUrlBarOnMount).
function getInitialRoute(): CanonicalRoute | null {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const hashResolved = normalizeRoutePath(hash.slice(1));
    if (hashResolved.route) return hashResolved.route;
  }
  return normalizeRoutePath(window.location.pathname).route;
}

function getServiceById(id: ServiceDetail['id']): ServiceDetail {
  const service = SERVICES.find((item) => item.id === id);
  if (!service) throw new Error(`Unknown service id: ${id}`);
  return service;
}

function normalizeUrlBarOnMount(): void {
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const hashResolved = normalizeRoutePath(hash.slice(1));
    if (hashResolved.route) {
      window.history.replaceState(null, '', hashResolved.route);
      return;
    }
  }
  const resolved = normalizeRoutePath(window.location.pathname);
  if (resolved.route && window.location.pathname !== resolved.route) {
    window.history.replaceState(null, '', resolved.route);
  }
}

export default function App({ initialRoute }: { initialRoute?: CanonicalRoute | null } = {}) {
  const [currentRoute, setCurrentRoute] = useState<CanonicalRoute | null>(() =>
    initialRoute === undefined ? getInitialRoute() : initialRoute,
  );
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);

  useEffect(() => {
    normalizeUrlBarOnMount();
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
    [navigate],
  );

  const renderPage = () => {
    if (currentRoute && GUIDE_ROUTES.has(currentRoute)) {
      return (
        <ResourceArticlePage
          route={currentRoute}
          onNavigate={navigate}
          onContactRequest={handleContactRequest}
        />
      );
    }

    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/expertises/':
        return <ExpertisesPage onNavigate={navigate} />;
      case '/marquage-au-sol-industriel/':
        return (
          <ServicePage
            service={getServiceById('marquage')}
            onNavigate={navigate}
            onContactRequest={handleContactRequest}
          />
        );
      case '/signaletique-industrielle/':
        return (
          <ServicePage
            service={getServiceById('signaletique')}
            onNavigate={navigate}
            onContactRequest={handleContactRequest}
          />
        );
      case '/plans-circulation-industrielle/':
        return (
          <ServicePage
            service={getServiceById('plans')}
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
      <Suspense fallback={<PageFallback />}>{renderPage()}</Suspense>
    </Layout>
  );
}
