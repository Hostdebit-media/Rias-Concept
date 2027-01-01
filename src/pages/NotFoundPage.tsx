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

export default NotFoundPage;
