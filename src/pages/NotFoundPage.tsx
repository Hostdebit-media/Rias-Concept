import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { type CanonicalRoute } from '../data/site';
import { navigateFromLink, PageHero } from '../components/page-shared';

const NotFoundPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <PageHero
    centered
    compact
    className="border-b-2 border-b-copper lg:min-h-[460px]"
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
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control bg-copper px-6 py-3 text-center text-sm font-bold text-midnight-deep transition-colors hover:bg-copper-soft sm:w-auto"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          Retour à l’accueil
        </a>
        <a
          href="/expertises/"
          onClick={(e) => navigateFromLink(e, '/expertises/', onNavigate)}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control border border-paper/28 px-6 py-3 text-center text-sm font-semibold text-paper transition-colors hover:border-paper/60 hover:bg-paper/10 sm:w-auto"
        >
          Voir nos expertises
        </a>
      </>
    }
  />
);

export default NotFoundPage;
