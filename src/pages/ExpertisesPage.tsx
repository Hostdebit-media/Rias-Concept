import React from 'react';
import { ArrowRight } from 'lucide-react';
import { type CanonicalRoute, IMAGES, ROUTE_META, SERVICES } from '../data/site';
import { navigateFromLink, PageHero, ClosingCTA } from '../components/page-shared';
import { trackEvent } from '../lib/analytics';
import { OptimizedImage } from '../components/OptimizedImage';

const ExpertisesPage: React.FC<{ onNavigate: (route: CanonicalRoute) => void }> = ({
  onNavigate,
}) => (
  <>
    <PageHero
      className="page-hero-expertise"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Expertises' }]}
      eyebrow="Nos expertises"
      title={ROUTE_META['/expertises/'].h1}
      lead="Trois expertises complémentaires qui s’articulent autour d’un même objectif : rendre les circulations, zones opérationnelles et consignes immédiatement lisibles."
      image={{
        src: IMAGES.hero.src,
        srcSet: IMAGES.hero.srcSet,
        alt: IMAGES.hero.alt,
        width: IMAGES.hero.width,
        height: IMAGES.hero.height,
        objectPosition: 'object-right',
      }}
      actions={
        <>
          <a
            href="/contact/"
            onClick={(e) => {
              trackEvent('cta_click', {
                cta_name: 'expertises_hero_contact',
                placement: 'page_hero',
              });
              navigateFromLink(e, '/contact/', onNavigate);
            }}
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-bold leading-snug text-[#0A1824] transition-colors hover:bg-[#E9A274] sm:whitespace-nowrap sm:px-6"
          >
            Demander une étude
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <a
            href="/methodologie/"
            onClick={(e) => navigateFromLink(e, '/methodologie/', onNavigate)}
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/28 px-5 py-3 text-center text-sm font-semibold leading-snug text-[#F6F6F3] transition-colors hover:border-[#F6F6F3] hover:bg-[#F6F6F3]/10 sm:whitespace-nowrap"
          >
            Notre méthodologie
          </a>
        </>
      }
      bottomRail={
        <nav
          aria-label="Aller à une expertise"
          className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#F6F6F3]/14 py-5 text-sm"
        >
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#expertise-${service.id}`}
              className="group inline-flex min-h-9 items-baseline gap-2 font-medium text-[#CBD4DC] transition-colors hover:text-[#F6F6F3]"
            >
              <span className="tabular-nums text-[11px] font-semibold text-[#E9A274]">
                {service.number}
              </span>
              <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#E9A274]">
                {service.shortTitle}
              </span>
            </a>
          ))}
        </nav>
      }
    />

    {SERVICES.map((service, idx) => (
      <section
        id={`expertise-${service.id}`}
        key={service.id}
        className={`scroll-mt-20 border-t border-[#0F2233]/10 py-16 sm:py-24 ${
          idx % 2 === 1 ? 'bg-[#F6F6F3]' : 'bg-[#FFFFFF]'
        }`}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
            <OptimizedImage
              asset={service.image}
              priority={idx === 0}
              showCaption={false}
              aspectClass="aspect-[16/10]"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
          </div>
          <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
            <div className="flex items-baseline gap-2 text-xs font-medium text-[#52616C]">
              <span className="tabular-nums font-semibold text-[#B84A14]">
                Expertise {service.number}
              </span>
            </div>
            <h2 className="mt-3 font-['Manrope'] text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2233]">
              {service.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.68] text-[#3B4954]">
              {service.summary}
            </p>
            <ul className="mt-7 divide-y divide-[#0F2233]/10 border-y border-[#0F2233]/10">
              {service.solutions.map((sol, sIdx) => (
                <li
                  key={sol.title}
                  className="flex items-baseline gap-3.5 py-3 text-sm font-medium text-[#0F2233]"
                >
                  <span className="tabular-nums text-[11px] font-semibold text-[#B84A14]">
                    0{sIdx + 1}
                  </span>
                  <span>{sol.title}</span>
                </li>
              ))}
            </ul>
            <a
              href={service.route}
              onClick={(e) => navigateFromLink(e, service.route, onNavigate)}
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#0F2233] px-6 py-3 text-sm font-semibold text-[#F6F6F3] transition-colors duration-150 hover:bg-[#B84A14]"
            >
              {
                {
                  marquage: 'Marquage au sol industriel',
                  signaletique: 'Signalétique industrielle',
                  plans: 'Plans de circulation industrielle',
                }[service.id]
              }
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    ))}

    <section className="border-t border-[#0F2233]/10 bg-[#F6F6F3] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="editorial-eyebrow text-[#B84A14]">Choisir le bon point de départ</p>
          <h2 className="mt-3 font-['Manrope'] text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2233]">
            Quelle expertise correspond à votre besoin actuel ?
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#3B4954]">
            Le choix dépend de la question à traiter sur votre site. Ces trois repères pratiques
            permettent de cadrer le besoin avant de définir les prestations et les validations
            nécessaires.
          </p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          <article className="flex flex-col rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] p-6 sm:p-7">
            <h3 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              Les déplacements sont à clarifier
            </h3>
            <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#3B4954]">
              Vous devez représenter les accès, les parcours, les croisements ou les interactions
              entre piétons et véhicules.
            </p>
            <a
              href="/ressources/separer-flux-pietons-engins/"
              onClick={(e) =>
                navigateFromLink(e, '/ressources/separer-flux-pietons-engins/', onNavigate)
              }
              className="mt-5 inline-flex min-h-10 items-center gap-2 border-t border-[#0F2233]/10 pt-4 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
            >
              Guide : séparer piétons et engins{' '}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
          <article className="flex flex-col rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] p-6 sm:p-7">
            <h3 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              Les parcours doivent être matérialisés
            </h3>
            <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#3B4954]">
              Vous souhaitez rendre visibles les voies, traversées, zones de stockage ou
              emplacements déjà définis.
            </p>
            <a
              href="/ressources/organiser-allees-entrepot/"
              onClick={(e) =>
                navigateFromLink(e, '/ressources/organiser-allees-entrepot/', onNavigate)
              }
              className="mt-5 inline-flex min-h-10 items-center gap-2 border-t border-[#0F2233]/10 pt-4 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
            >
              Guide : organiser les allées d’entrepôt{' '}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
          <article className="flex flex-col rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] p-6 sm:p-7">
            <h3 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
              Les espaces doivent être identifiés
            </h3>
            <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#3B4954]">
              Vous devez orienter les personnes, identifier les zones ou rendre les informations
              visibles aux bons endroits.
            </p>
            <a
              href="/ressources/signaletique-site-industriel/"
              onClick={(e) =>
                navigateFromLink(e, '/ressources/signaletique-site-industriel/', onNavigate)
              }
              className="mt-5 inline-flex min-h-10 items-center gap-2 border-t border-[#0F2233]/10 pt-4 text-sm font-semibold text-[#B84A14] transition-colors hover:text-[#0F2233]"
            >
              Guide : signalétique de site industriel{' '}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        </div>
        <div className="mt-8 rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] px-5 py-4 sm:px-6">
          <p className="text-sm leading-[1.7] text-[#3B4954]">
            <strong className="text-[#0F2233]">
              Un projet peut associer plusieurs expertises.
            </strong>{' '}
            Le plan, le marquage et la signalétique sont complémentaires, mais leurs livrables,
            responsabilités et conditions d’intervention sont cadrés séparément selon le besoin réel
            du site. Pour situer ces prestations dans votre activité, consultez nos{' '}
            <a
              href="/secteurs/"
              onClick={(e) => navigateFromLink(e, '/secteurs/', onNavigate)}
              className="font-semibold text-[#0F2233] underline decoration-[#B84A14]/60 underline-offset-4 hover:text-[#B84A14]"
            >
              solutions par secteur
            </a>
            , la{' '}
            <a
              href="/faq/"
              onClick={(e) => navigateFromLink(e, '/faq/', onNavigate)}
              className="font-semibold text-[#0F2233] underline decoration-[#B84A14]/60 underline-offset-4 hover:text-[#B84A14]"
            >
              FAQ organisation industrielle
            </a>{' '}
            ou la présentation de{' '}
            <a
              href="/a-propos/"
              onClick={(e) => navigateFromLink(e, '/a-propos/', onNavigate)}
              className="font-semibold text-[#0F2233] underline decoration-[#B84A14]/60 underline-offset-4 hover:text-[#B84A14]"
            >
              RIAS Concept
            </a>
            .
          </p>
        </div>
      </div>
    </section>

    <ClosingCTA onNavigate={onNavigate} ctaName="expertises_closing" />
  </>
);

export default ExpertisesPage;
