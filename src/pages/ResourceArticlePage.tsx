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
              consultez notre page dédiée :{' '}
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
              <section
                id={section.id}
                key={section.id}
                className="resource-article-section scroll-mt-28"
              >
                <h2 className="font-['Manrope'] text-2xl font-bold text-[#0F2233]">
                  {section.heading}
                </h2>
                <p className="mt-4 font-semibold text-[#0F2233]">{section.answer}</p>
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

export default ResourceArticlePage;
