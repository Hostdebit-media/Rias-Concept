import React from 'react';
import { ArrowRight } from 'lucide-react';
import { type CanonicalRoute, GUIDES, IMAGES, ROUTE_META } from '../data/site';
import { navigateFromLink, PageHero, ClosingCTA } from '../components/page-shared';
import { OptimizedImage } from '../components/OptimizedImage';

const ResourcesPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <PageHero
      className="page-hero-resources"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Ressources' }]}
      eyebrow={`Guides pratiques · ${GUIDES.length} dossiers`}
      title={ROUTE_META['/ressources/'].h1}
      lead="Des repères pratiques pour les responsables de site, équipes logistiques, production et HSE : organiser les allées d’un entrepôt, examiner les croisements piétons-engins, concevoir une signalétique lisible ou préparer une demande de devis comparable. Chaque guide traite une question précise et renvoie vers l’expertise adaptée lorsque le sujet nécessite une étude sur votre site."
      scrim="deep"
      image={{
        src: IMAGES.plans.src,
        srcSet: IMAGES.plans.srcSet,
        alt: IMAGES.plans.alt,
        width: IMAGES.plans.width,
        height: IMAGES.plans.height,
        objectPosition: 'object-[68%_center]',
      }}
      bottomRail={
        <nav
          aria-label="Sections de la page ressources"
          className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-paper/14 py-4 text-xs"
        >
          {[
            { href: '#guides-pratiques', num: '01', label: 'Guides pratiques' },
            { href: '#expertises-ressources', num: '02', label: 'Expertises associées' },
            { href: '#faq-ressources', num: '03', label: 'Questions fréquentes' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex min-h-9 items-baseline gap-2 text-on-dark-muted transition-colors hover:text-copper-soft"
            >
              <span className="tabular-nums font-display font-bold text-copper-soft">
                {item.num}
              </span>
              <span className="font-semibold text-paper transition-colors group-hover:text-copper-soft">
                {item.label}
              </span>
            </a>
          ))}
        </nav>
      }
    />

    <section id="guides-pratiques" className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {GUIDES.map((guide, idx) => (
            <article key={guide.id} className="resource-index-card flex flex-col overflow-hidden">
              <div className="resource-index-image border-b border-midnight/10">
                <OptimizedImage
                  asset={IMAGES[guide.imageKey]}
                  showCaption={false}
                  aspectClass="aspect-[16/10]"
                  frameClassName="rounded-none border-0"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium text-ink-muted">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-terracotta">{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.formatLabel}</span>
                  </div>
                  <span className="tabular-nums font-display font-bold text-ink-muted">
                    0{idx + 1}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-midnight sm:text-[1.35rem]">
                  <a
                    href={guide.route}
                    onClick={(e) => navigateFromLink(e, guide.route, onNavigate)}
                    className="transition-colors hover:text-terracotta"
                  >
                    {guide.title}
                  </a>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-[1.68] text-ink-secondary">
                  {guide.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="expertises-ressources" className="scroll-mt-24 bg-paper-pure py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="editorial-eyebrow text-terracotta-deep">Bien utiliser les ressources</p>
          <h2 className="mt-3 font-display text-[clamp(1.65rem,2.4vw,2.2rem)] font-bold leading-tight tracking-[-0.03em] text-midnight">
            Des guides pour comprendre, des expertises pour passer à l’action
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
            Les articles apportent des repères pour préparer une réflexion et échanger avec vos
            équipes. Ils ne remplacent pas l’analyse de la configuration réelle, les consignes
            internes ni les validations des responsables compétents de votre site.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <a
            href="/marquage-au-sol-industriel/"
            onClick={(e) => navigateFromLink(e, '/marquage-au-sol-industriel/', onNavigate)}
            className="group flex flex-col rounded-[6px] border border-midnight/12 bg-paper/40 p-5 transition-colors hover:border-terracotta hover:bg-paper-pure"
          >
            <h3 className="font-display font-bold text-midnight">Marquage au sol</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
              Matérialiser les parcours, zones et emplacements définis pour votre site.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
              Voir le service{' '}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
          <a
            href="/signaletique-industrielle/"
            onClick={(e) => navigateFromLink(e, '/signaletique-industrielle/', onNavigate)}
            className="group flex flex-col rounded-[6px] border border-midnight/12 bg-paper/40 p-5 transition-colors hover:border-terracotta hover:bg-paper-pure"
          >
            <h3 className="font-display font-bold text-midnight">Signalétique industrielle</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
              Identifier les zones, destinations et informations utiles aux utilisateurs.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
              Voir le service{' '}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
          <a
            href="/plans-circulation-industrielle/"
            onClick={(e) => navigateFromLink(e, '/plans-circulation-industrielle/', onNavigate)}
            className="group flex flex-col rounded-[6px] border border-midnight/12 bg-paper/40 p-5 transition-colors hover:border-terracotta hover:bg-paper-pure"
          >
            <h3 className="font-display font-bold text-midnight">Plans de circulation</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
              Étudier les flux, accès et interactions avant de matérialiser les parcours.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
              Voir le service{' '}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
        <div id="faq-ressources" className="scroll-mt-24 mt-12 border-t border-midnight/12 pt-8">
          <h2 className="font-display text-xl font-bold text-midnight">
            Questions fréquentes sur les guides RIAS Concept
          </h2>
          <div className="mt-4 divide-y divide-midnight/12 border-y border-midnight/12">
            <details className="py-4">
              <summary className="cursor-pointer font-semibold text-midnight">
                Comment choisir le guide adapté à mon besoin ?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Choisissez selon la question opérationnelle à traiter : organisation des allées et
                zones d’entrepôt, séparation des flux piétons et engins, conception de la
                signalétique ou préparation d’un devis de marquage. Chaque fiche précise son sujet
                et les points à examiner.
              </p>
            </details>
            <details className="py-4">
              <summary className="cursor-pointer font-semibold text-midnight">
                Les guides remplacent-ils une étude sur site ou les consignes HSE ?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Non. Ils fournissent des repères généraux pour préparer la réflexion. Les choix
                applicables doivent être examinés selon la configuration, l’activité et les règles
                du site, puis validés par les responsables compétents.
              </p>
            </details>
            <details className="py-4">
              <summary className="cursor-pointer font-semibold text-midnight">
                Comment utiliser un guide pour préparer un premier échange avec RIAS Concept ?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Identifiez les zones concernées, le type de site, la ville et la question
                prioritaire. Un plan, un croquis ou des photos peuvent aider à décrire le contexte,
                sans être indispensables pour prendre contact.
              </p>
            </details>
            <details className="py-4">
              <summary className="cursor-pointer font-semibold text-midnight">
                Les recommandations sont-elles identiques pour toutes les usines et tous les
                entrepôts ?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Non. Les flux, équipements, supports, contraintes d’exploitation et règles internes
                varient d’un site à l’autre. Les articles présentent des points de vigilance à
                adapter et à valider avec les équipes concernées.
              </p>
            </details>
          </div>
          <p className="mt-5 text-sm text-ink-secondary">
            Vous avez d’autres questions sur le déroulement d’un projet ? Consultez la{' '}
            <a
              href="/faq/"
              onClick={(e) => navigateFromLink(e, '/faq/', onNavigate)}
              className="font-semibold text-midnight underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta"
            >
              FAQ organisation industrielle
            </a>
            .
          </p>
        </div>
      </div>
    </section>

    <ClosingCTA tone="light" onNavigate={onNavigate} ctaName="ressources_closing" />
  </>
);

export default ResourcesPage;
