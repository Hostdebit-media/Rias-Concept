import React from 'react';
import { type CanonicalRoute, FAQ_GROUPS, IMAGES, ROUTE_META } from '../data/site';
import { PageHero, AccordionList, ClosingCTA, RelatedServices } from '../components/page-shared';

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
          className="flex flex-wrap gap-x-8 gap-y-2 border-t border-paper/14 py-4"
        >
          {FAQ_GROUPS.map((group, idx) => (
            <a
              key={group.group}
              href={`#faq-section-${idx}`}
              className="group inline-flex min-h-9 items-baseline gap-2 text-sm text-on-dark-muted transition-colors hover:text-copper-soft"
            >
              <span className="tabular-nums font-display text-xs font-bold text-copper-soft">
                0{idx + 1}
              </span>
              <span className="font-semibold text-paper transition-colors group-hover:text-copper-soft">
                {group.group}
              </span>
            </a>
          ))}
        </nav>
      }
    />

    <section className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl divide-y divide-midnight/12 px-5 sm:px-8">
        {FAQ_GROUPS.map((group, idx) => (
          <div
            id={`faq-section-${idx}`}
            key={group.group}
            className="scroll-mt-24 grid gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-start lg:gap-16 lg:py-16"
          >
            <div className="lg:sticky lg:top-24 lg:col-span-4">
              <span className="tabular-nums font-display text-xs font-bold tracking-[0.04em] text-terracotta">
                0{idx + 1} · {group.items.length} questions
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-midnight">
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
    <ClosingCTA tone="light" onNavigate={onNavigate} ctaName="faq_closing" />
  </>
);

export default FaqPage;
