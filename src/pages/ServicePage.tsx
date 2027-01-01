import React from 'react';
import { ArrowRight } from 'lucide-react';
import { type CanonicalRoute, type ServiceDetail, COMPANY, ROUTE_META } from '../data/site';
import { navigateFromLink, PageHero, AccordionList, ClosingCTA } from '../components/page-shared';
import { trackEvent } from '../lib/analytics';
import { shouldHandleClientNavigation } from '../lib/navigation';
import { OptimizedImage } from '../components/OptimizedImage';

const ServicePage: React.FC<{
  service: ServiceDetail;
  onNavigate: (route: CanonicalRoute) => void;
  onContactRequest: (service: string, message: string) => void;
}> = ({ service, onNavigate, onContactRequest }) => (
  <>
    <PageHero
      className="page-hero-service"
      onNavigate={onNavigate}
      breadcrumb={[
        { label: 'Accueil', route: '/' },
        { label: 'Expertises', route: '/expertises/' },
        { label: service.shortTitle },
      ]}
      eyebrow={<span className="tabular-nums">Expertise {service.number}</span>}
      title={ROUTE_META[service.route].h1}
      lead={service.summary}
      image={{
        src: service.image.src,
        srcSet: service.image.srcSet,
        alt: service.image.alt,
        width: service.image.width,
        height: service.image.height,
        objectPosition: 'object-[68%_center]',
      }}
      actions={
        <>
          <a
            href="/contact/"
            onClick={(e) => {
              if (!shouldHandleClientNavigation(e)) return;
              e.preventDefault();
              trackEvent('cta_click', {
                cta_name: `service_${service.id}`,
                placement: 'service_hero',
              });
              const serviceLabel = {
                marquage: 'Marquage au sol industriel',
                signaletique: 'Signalétique industrielle et professionnelle',
                plans: 'Plans de circulation et organisation des flux',
              }[service.id];
              onContactRequest(
                serviceLabel,
                `Je souhaite échanger sur ${service.shortTitle.toLowerCase()} pour mon site. Je peux préciser la ville, la surface et les contraintes d’exploitation.`,
              );
            }}
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC7F43] px-5 py-3 text-center text-sm font-bold leading-snug text-[#0A1824] transition-colors duration-150 hover:bg-[#E9A274] sm:whitespace-nowrap sm:px-6"
          >
            <span>{service.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <a
            href="#enjeux-service"
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-[4px] border border-[#F6F6F3]/28 px-5 py-3 text-center text-sm font-semibold leading-snug text-[#F6F6F3] transition-colors duration-150 hover:border-[#F6F6F3] hover:bg-[#F6F6F3]/10 sm:whitespace-nowrap"
          >
            Enjeux &amp; livrables
          </a>
        </>
      }
      bottomRail={
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#F6F6F3]/14 py-4 text-xs text-[#CBD4DC]">
          <span className="inline-flex items-baseline gap-2">
            <span className="tabular-nums font-['Manrope'] font-bold text-[#E9A274]">01</span>
            <span>Intervention {COMPANY.addressLocality} &amp; Maroc</span>
          </span>
          <span className="inline-flex items-baseline gap-2">
            <span className="tabular-nums font-['Manrope'] font-bold text-[#E9A274]">02</span>
            <span>Périmètre cadré avant déploiement</span>
          </span>
          <span className="inline-flex items-baseline gap-2">
            <span className="tabular-nums font-['Manrope'] font-bold text-[#E9A274]">03</span>
            <span>Validation avec l’exploitant</span>
          </span>
        </div>
      }
    />

    <section
      id="enjeux-service"
      className="scroll-mt-20 border-b border-[#0F2233]/10 bg-[#ECEEEB] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <p className="editorial-eyebrow text-[#B84A14]">Diagnostic terrain</p>
          <h2 className="mt-4 font-['Manrope'] text-2xl font-bold leading-[1.14] tracking-[-0.028em] text-[#0F2233] sm:text-3xl">
            Enjeux courants rencontrés sur site
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 sm:grid-cols-2 lg:col-span-8">
          {service.problems.map((problem, idx) => (
            <div key={problem} className="bg-[#FFFFFF] p-5 sm:p-7">
              <span className="tabular-nums font-['Manrope'] text-sm font-bold text-[#B84A14]">
                0{idx + 1}
              </span>
              <p className="mt-3 text-sm leading-[1.68] text-[#0F2233]">{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-[#FFFFFF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 grid items-end gap-8 border-b border-[#0F2233]/12 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="editorial-eyebrow text-[#B84A14]">Périmètre d’intervention</p>
            <h2 className="mt-4 font-['Manrope'] text-2xl font-bold tracking-[-0.028em] text-[#0F2233] sm:text-3xl">
              Ce que couvre notre intervention
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="max-w-[54ch] text-sm leading-[1.68] text-[#3B4954] lg:ml-auto">
              {
                {
                  marquage:
                    'Matérialisation au sol des allées, cheminements, emplacements et zones de sécurité selon l’état réel du support et les règles validées par le site.',
                  signaletique:
                    'Architecture de l’information visuelle à hauteur de vue : orientation, identification des zones, supports multilingues et consignes QHSE.',
                  plans:
                    'Représentation claire des déplacements piétons et engins, des points de croisement et des accès avant tout déploiement sur site.',
                }[service.id]
              }
            </p>
          </div>
        </div>

        {/* Distinct visual showcase per service using existing optimized illustrations */}
        {(() => {
          const secondaryAsset = {
            marquage: {
              src: '/images/marquage-au-sol-industriel-entrepot-maroc.webp',
              srcSet:
                '/images/marquage-au-sol-industriel-entrepot-maroc-640.webp 640w, /images/marquage-au-sol-industriel-entrepot-maroc-960.webp 960w, /images/marquage-au-sol-industriel-entrepot-maroc.webp 1200w',
              width: 1200,
              height: 670,
              alt: 'Illustration d’allées d’entrepôt organisées par marquage au sol industriel au Maroc',
              caption: 'Illustration de zonage et de délimitation des voies en entrepôt',
              isIllustration: true as const,
            },
            signaletique: {
              src: '/images/signaletique-industrielle-usine-maroc.webp',
              srcSet:
                '/images/signaletique-industrielle-usine-maroc-640.webp 640w, /images/signaletique-industrielle-usine-maroc-960.webp 960w, /images/signaletique-industrielle-usine-maroc.webp 1200w',
              width: 1200,
              height: 670,
              alt: 'Illustration de panneaux de signalétique industrielle installés dans une usine au Maroc',
              caption:
                'Illustration d’implantation de signalétique directionnelle et sécurité en usine',
              isIllustration: true as const,
            },
            plans: {
              src: '/images/plan-circulation-entrepot-logistique.webp',
              srcSet:
                '/images/plan-circulation-entrepot-logistique-640.webp 640w, /images/plan-circulation-entrepot-logistique-960.webp 960w, /images/plan-circulation-entrepot-logistique.webp 1200w',
              width: 1200,
              height: 670,
              alt: 'Illustration d’un plan de circulation pour entrepôt logistique détaillant accès et zones',
              caption:
                'Illustration de structuration des flux et des zones sur plan de circulation',
              isIllustration: true as const,
            },
          }[service.id];

          return service.id === 'signaletique' ? (
            <div className="mb-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <OptimizedImage
                  asset={secondaryAsset}
                  showCaption
                  aspectClass="aspect-[16/9]"
                  sizes="(min-width: 1024px) 48vw, 100vw"
                />
              </div>
              <div className="divide-y divide-[#0F2233]/12 border-y border-[#0F2233]/12 lg:col-span-6">
                {service.solutions.map((sol, idx) => (
                  <div key={sol.title} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="tabular-nums font-['Manrope'] text-xs font-bold text-[#B84A14]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-['Manrope'] text-lg font-bold tracking-[-0.02em] text-[#0F2233]">
                        {sol.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-7 text-sm leading-[1.68] text-[#3B4954]">{sol.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <OptimizedImage
                  asset={secondaryAsset}
                  showCaption
                  aspectClass={
                    service.id === 'plans' ? 'aspect-[21/9]' : 'aspect-[16/9] sm:aspect-[21/9]'
                  }
                  sizes="(min-width: 1280px) 1216px, 100vw"
                />
              </div>
              <div
                className={
                  service.id === 'plans'
                    ? 'divide-y divide-[#0F2233]/12 border-y border-[#0F2233]/12'
                    : 'grid gap-5 md:grid-cols-2'
                }
              >
                {service.solutions.map((sol, idx) =>
                  service.id === 'plans' ? (
                    <div
                      key={sol.title}
                      className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                    >
                      <div className="flex items-baseline gap-3 md:col-span-5">
                        <span className="tabular-nums font-['Manrope'] text-xs font-bold text-[#B84A14]">
                          0{idx + 1}
                        </span>
                        <h3 className="font-['Manrope'] text-lg font-bold tracking-[-0.02em] text-[#0F2233]">
                          {sol.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-[1.68] text-[#3B4954] md:col-span-7">
                        {sol.desc}
                      </p>
                    </div>
                  ) : (
                    <div
                      key={sol.title}
                      className="rounded-[6px] border border-[#0F2233]/12 bg-[#F6F6F3] p-5 sm:p-8"
                    >
                      <span className="tabular-nums text-xs font-semibold text-[#B84A14]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-['Manrope'] text-xl font-bold tracking-[-0.02em] text-[#0F2233]">
                        {sol.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.68] text-[#3B4954]">{sol.desc}</p>
                    </div>
                  ),
                )}
              </div>
            </>
          );
        })()}

        {service.renovation && (
          <div className="mt-10 rounded-[6px] border border-[#0F2233]/12 bg-[#F6F6F3] p-5 sm:p-8">
            <p className="editorial-eyebrow text-[#B84A14]">Reprise &amp; rénovation</p>
            <h3 className="mt-3 font-['Manrope'] text-xl font-bold tracking-[-0.02em] text-[#0F2233] sm:text-2xl">
              Rénover un marquage au sol industriel
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-[1.68] text-[#3B4954]">
              {service.renovation.intro}
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-4 border-t border-[#0F2233]/10 pt-5 sm:grid-cols-2">
              {service.renovation.items.map((item, rIdx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 text-sm leading-relaxed text-[#0F2233]"
                >
                  <span
                    aria-hidden="true"
                    className="tabular-nums text-xs font-bold text-[#B84A14]"
                  >
                    0{rIdx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10 rounded-[6px] border border-[#0F2233]/12 bg-[#0A1824] p-5 text-[#F6F6F3] sm:p-10">
          <div className="max-w-3xl">
            <p className="editorial-eyebrow text-[#E9A274]">Supports &amp; documents</p>
            <h3 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.025em] text-[#F6F6F3]">
              Livrables possibles
            </h3>
            <p className="mt-2.5 text-sm leading-[1.68] text-[#CBD4DC]">
              Les documents et supports remis sont définis selon le périmètre retenu, les données
              disponibles et les validations du site. La liste ci-dessous présente des exemples, pas
              un engagement automatique pour chaque intervention.
            </p>
          </div>
          <ul className="mt-7 grid gap-x-8 divide-y divide-[#F6F6F3]/12 border-t border-[#F6F6F3]/12 sm:grid-cols-2">
            {service.deliverables.map((item, dIdx) => (
              <li
                key={item}
                className="flex items-baseline gap-3.5 py-3.5 text-sm leading-relaxed text-[#F6F6F3]"
              >
                <span
                  aria-hidden="true"
                  className="tabular-nums text-xs font-semibold text-[#E9A274]"
                >
                  0{dIdx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[6px] border border-[#0F2233]/12 bg-[#0F2233]/12 lg:grid-cols-3">
          <div className="bg-[#FFFFFF] p-5 sm:p-7">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B84A14]">
              Zones d’application
            </h3>
            <ul className="mt-4 divide-y divide-[#0F2233]/8 text-sm text-[#3B4954]">
              {service.applications.map((item) => (
                <li key={item} className="py-2.5 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#FFFFFF] p-5 sm:p-7">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B84A14]">
              Précisions techniques
            </h3>
            <ul className="mt-4 divide-y divide-[#0F2233]/8 text-sm leading-relaxed text-[#3B4954]">
              {service.technicalNotes.map((item) => (
                <li key={item} className="py-2.5 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#F6F6F3] p-5 sm:p-7">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B84A14]">
              Bénéfices recherchés
            </h3>
            <ul className="mt-4 divide-y divide-[#0F2233]/10 text-sm font-medium text-[#0F2233]">
              {service.benefits.map((item) => (
                <li key={item} className="py-2.5 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="border-y border-[#0F2233]/10 bg-[#F6F6F3] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <p className="editorial-eyebrow text-[#B84A14]">Préparer votre demande</p>
          <h2 className="mt-4 font-['Manrope'] text-2xl font-bold leading-[1.14] tracking-[-0.028em] text-[#0F2233] sm:text-3xl">
            Les informations utiles pour cadrer votre projet
          </h2>
          <p className="mt-4 text-sm leading-[1.68] text-[#3B4954] sm:text-base">
            Vous n’avez pas besoin d’un dossier complet pour commencer. Quelques informations
            permettent de comprendre le site, de préciser le périmètre et d’identifier les éléments
            à vérifier.
          </p>
          <a
            href="/contact/"
            onClick={(event) => {
              if (!shouldHandleClientNavigation(event)) return;
              event.preventDefault();
              trackEvent('cta_click', {
                cta_name: 'service_checklist',
                service_id: service.id,
                placement: 'service_checklist',
              });
              onContactRequest(
                service.title,
                `Je souhaite cadrer un projet de ${service.title.toLowerCase()}. Voici les éléments que je peux partager : ville et type de site, zones concernées, plans ou croquis, photos et contraintes d’exploitation. Je souhaite être accompagné pour préciser le périmètre.`,
              );
            }}
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#0F2233] px-6 py-3 text-sm font-semibold text-[#F6F6F3] transition-colors duration-150 hover:bg-[#B84A14]"
          >
            Préparer mon étude
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="rounded-[6px] border border-[#0F2233]/12 bg-[#FFFFFF] p-5 sm:p-9 lg:col-span-7">
          <h3 className="font-['Manrope'] text-lg font-bold text-[#0F2233]">
            Pour un premier échange, rassemblez si possible :
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {service.preparationChecklist.map((item, index) => (
              <li
                key={item}
                className="flex items-baseline gap-3 border-t border-[#0F2233]/10 pt-3.5 text-sm leading-relaxed text-[#0F2233]"
              >
                <span className="tabular-nums text-xs font-bold text-[#B84A14]" aria-hidden="true">
                  0{index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-[#0F2233]/10 pt-4 text-xs leading-relaxed text-[#52616C]">
            Un plan, des photos ou une estimation de surface sont utiles, mais restent facultatifs
            pour une première prise de contact.
          </p>
        </div>
      </div>
    </section>

    <section className="bg-[#FFFFFF] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="editorial-eyebrow text-[#B84A14]">FAQ dédiée</p>
          <h2 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.025em] text-[#0F2233] sm:text-3xl">
            Questions fréquentes sur ce service
          </h2>
          <div className="mt-7">
            <AccordionList idPrefix={`service-${service.id}`} items={service.faqs} />
          </div>
        </div>
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <p className="editorial-eyebrow text-[#B84A14]">Aller plus loin</p>
          <h2 className="mt-3 font-['Manrope'] text-2xl font-bold tracking-[-0.025em] text-[#0F2233]">
            Pages complémentaires
          </h2>
          <ul className="mt-6 divide-y divide-[#0F2233]/12 border-y border-[#0F2233]/12">
            {service.relatedRoutes.map((rel) => (
              <li key={rel.route}>
                <a
                  href={rel.route}
                  onClick={(e) => navigateFromLink(e, rel.route, onNavigate)}
                  className="group flex items-center justify-between gap-4 py-4 text-sm font-semibold text-[#0F2233] transition-colors hover:text-[#B84A14]"
                >
                  <span>{rel.label}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#B84A14] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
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

export default ServicePage;
