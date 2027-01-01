import React from 'react';
import { ArrowRight } from 'lucide-react';
import { type CanonicalRoute, GUIDES, IMAGES } from '../data/site';
import { navigateFromLink, renderParagraphWithLinks, PageHero } from '../components/page-shared';
import { trackEvent } from '../lib/analytics';
import { shouldHandleClientNavigation } from '../lib/navigation';
import { OptimizedImage } from '../components/OptimizedImage';

const ResourceArticlePage: React.FC<{
  route: CanonicalRoute;
  onNavigate: (route: CanonicalRoute) => void;
  onContactRequest: (service: string, message: string) => void;
}> = ({ route, onNavigate, onContactRequest }) => {
  const guide = GUIDES.find((item) => item.route === route);
  if (!guide) return null;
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
          <article className="resource-article-content space-y-10 text-base leading-relaxed text-ink-secondary">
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
                className="font-display text-xl font-bold text-midnight"
              >
                Quelle réponse retenir ?
              </h2>
              <p className="mt-3 font-serif text-[1.2rem] font-medium leading-[1.6] text-midnight">{guide.directAnswer}</p>
            </section>

            <section aria-labelledby={`${guide.id}-takeaways`}>
              <h2
                id={`${guide.id}-takeaways`}
                className="font-display text-2xl font-bold text-midnight"
              >
                Que faut-il retenir avant de commencer ?
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {guide.takeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>

            <p className="text-sm leading-relaxed text-ink-secondary">
              Pour passer de ces recommandations à un périmètre d’intervention adapté à votre site,
              consultez notre page dédiée :{' '}
              <a
                href={guide.relatedService.route}
                onClick={(event) => navigateFromLink(event, guide.relatedService.route, onNavigate)}
                className="font-semibold text-midnight underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta"
              >
                {guide.relatedService.label.toLowerCase()}
              </a>
              .
            </p>

            <nav aria-labelledby={`${guide.id}-contents`} className="resource-article-toc">
              <h2
                id={`${guide.id}-contents`}
                className="font-display text-lg font-bold text-midnight"
              >
                Quelles étapes suivre dans ce guide ?
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
                {guide.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      className="underline decoration-midnight/25 underline-offset-4 hover:text-terracotta"
                      href={`#${section.id}`}
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className="underline decoration-midnight/25 underline-offset-4 hover:text-terracotta"
                    href={`#${guide.id}-faq`}
                  >
                    Questions fréquentes
                  </a>
                </li>
              </ol>
            </nav>

            {guide.sections.map((section) => (
              <section
                id={section.id}
                key={section.id}
                className="resource-article-section scroll-mt-28"
              >
                <h2 className="font-display text-2xl font-bold text-midnight">
                  {section.heading}
                </h2>
                <p className="mt-4 font-semibold text-midnight">{section.answer}</p>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4">
                    {renderParagraphWithLinks(paragraph, onNavigate)}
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
                  <div className="table-scroll-wrap mt-5 overflow-x-auto rounded-[6px] border border-midnight/12 bg-paper-pure">
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                      <caption className="px-4 py-3 text-left font-semibold text-midnight">
                        {section.table.caption}
                      </caption>
                      <thead className="bg-mineral text-midnight">
                        <tr>
                          {section.table.columns.map((column) => (
                            <th
                              key={column}
                              scope="col"
                              className="border-y border-midnight/12 px-4 py-3 font-semibold"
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
                            className="align-top even:bg-paper"
                          >
                            {row.map((cell, cellIndex) =>
                              cellIndex === 0 ? (
                                <th
                                  key={`${cellIndex}-${cell}`}
                                  scope="row"
                                  className="border-b border-midnight/10 px-4 py-3 font-semibold text-midnight"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td
                                  key={`${cellIndex}-${cell}`}
                                  className="border-b border-midnight/10 px-4 py-3"
                                >
                                  {cell}
                                </td>
                              ),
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
              <h2 className="font-display text-2xl font-bold text-midnight">
                Quelles questions se posent souvent sur ce sujet ?
              </h2>
              <div className="mt-4 divide-y divide-midnight/12 border-y border-midnight/12">
                {guide.faqs.map((item) => (
                  <details key={item.q} className="py-4">
                    <summary className="cursor-pointer font-semibold text-midnight">
                      {item.q}
                    </summary>
                    <p className="mt-3 text-sm">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-t-2 border-copper pt-6">
              <h2 className="font-display text-2xl font-bold text-midnight">
                Quelle est la prochaine étape ?
              </h2>
              <p className="mt-3">
                Rassemblez le plan disponible, les photos et les questions des équipes concernées.
                RIAS Concept peut ensuite cadrer le besoin avec les responsables du site.
              </p>
              <a
                href="/contact/"
                onClick={(event) => {
                  if (!shouldHandleClientNavigation(event)) return;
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
                    `Je souhaite échanger sur le besoin abordé dans le guide « ${guide.title} ». Je peux préciser le site, la ville, les surfaces et les contraintes concernées.`,
                  );
                }}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-midnight px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-terracotta"
              >
                Demander une étude adaptée à ce sujet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </section>
          </article>

          <aside className="resource-article-sidebar h-fit">
            <h2 className="text-xs font-semibold tracking-[0.04em] text-terracotta">
              Ressources liées
            </h2>
            <a
              href={guide.relatedService.route}
              onClick={(e) => navigateFromLink(e, guide.relatedService.route, onNavigate)}
              className="mt-4 flex items-center justify-between gap-2 text-sm font-semibold text-midnight transition-colors hover:text-terracotta"
            >
              <span>{guide.relatedService.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
            </a>
            <a
              href="/ressources/"
              onClick={(e) => navigateFromLink(e, '/ressources/', onNavigate)}
              className="mt-3 flex items-center justify-between gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-terracotta"
            >
              <span>Toutes les ressources</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
            {guide.relatedGuides.length > 0 && (
              <div className="mt-6 border-t border-midnight/12 pt-5">
                <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                  Guides associés
                </p>
                <ul className="mt-3 space-y-3">
                  {guide.relatedGuides.map((relatedGuide) => (
                    <li key={relatedGuide.route}>
                      <a
                        href={relatedGuide.route}
                        onClick={(e) => navigateFromLink(e, relatedGuide.route, onNavigate)}
                        className="text-sm font-semibold leading-relaxed text-midnight underline decoration-midnight/25 underline-offset-4 hover:text-terracotta"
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

export default ResourceArticlePage;
