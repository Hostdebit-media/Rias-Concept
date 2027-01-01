import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { type CanonicalRoute, COMPANY, ROUTE_META } from '../data/site';
import { PageHero } from '../components/page-shared';
import { trackEvent } from '../lib/analytics';
import { type ContactPrefill, ContactForm } from '../components/ContactForm';

const ContactPage: React.FC<{
  prefill: ContactPrefill | null;
  onNavigate: (route: CanonicalRoute) => void;
}> = ({ prefill, onNavigate }) => (
  <>
    <PageHero
      tone="light"
      className="page-hero-contact"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Accueil', route: '/' }, { label: 'Contact' }]}
      eyebrow="Demande d’échange · Maroc"
      title={ROUTE_META['/contact/'].h1}
      lead="Vous recherchez un devis de marquage au sol industriel, de signalétique ou de plan de circulation au Maroc ? Décrivez votre site, sa ville et le besoin prioritaire. Les premiers éléments suffisent pour engager l’échange. Un plan ou des photos restent facultatifs pour prendre contact."
      image={{
        src: '/images/facade-site-industriel-contemporain.webp',
        srcSet:
          '/images/facade-site-industriel-contemporain-640.webp 640w, /images/facade-site-industriel-contemporain-960.webp 960w, /images/facade-site-industriel-contemporain.webp 1376w',
        width: 1376,
        height: 768,
        alt: 'Façade architecturale d’un site industriel contemporain au crépuscule',
        objectPosition: 'object-[70%_center]',
      }}
      bottomRail={
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-midnight/12 py-4 text-xs text-ink-secondary">
          <a
            href={COMPANY.phoneHref}
            onClick={() => trackEvent('phone_click', { placement: 'contact_hero' })}
            className="inline-flex min-h-9 items-center gap-2 font-semibold text-midnight transition-colors hover:text-terracotta"
          >
            <Phone className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${COMPANY.email}`}
            onClick={() => trackEvent('email_click', { placement: 'contact_hero' })}
            className="inline-flex min-h-9 max-w-full items-center gap-2 break-all font-semibold text-midnight transition-colors hover:text-terracotta"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
            <span>{COMPANY.email}</span>
          </a>
          <span className="inline-flex min-h-9 items-center gap-2 text-ink-secondary">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
            <span>{COMPANY.addressLocality}, Maroc</span>
          </span>
        </div>
      }
    />

    <section className="bg-paper py-14 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-[6px] border-t-2 border-t-copper bg-midnight-deep p-5 text-paper sm:p-7">
            <h2 className="editorial-eyebrow text-copper-soft">Coordonnées directes</h2>
            <ul className="mt-6 space-y-5 text-sm">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  onClick={() => trackEvent('phone_click', { placement: 'contact_page' })}
                  className="group flex items-start gap-3 text-paper transition-colors hover:text-copper-soft"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper-soft" aria-hidden="true" />
                  <span>
                    <span className="block text-xs text-on-dark-muted">Téléphone</span>
                    <span className="tabular-nums font-semibold">{COMPANY.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  onClick={() => trackEvent('email_click', { placement: 'contact_page' })}
                  className="group flex items-start gap-3 text-paper transition-colors hover:text-copper-soft"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper-soft" aria-hidden="true" />
                  <span className="break-all">
                    <span className="block text-xs text-on-dark-muted">E-mail</span>
                    <span className="font-semibold">{COMPANY.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { placement: 'contact_page' })}
                  className="group flex items-start gap-3 text-paper transition-colors hover:text-copper-soft"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-copper-soft"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-xs text-on-dark-muted">Messagerie directe</span>
                    <span className="font-semibold">Ouvrir WhatsApp</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 border-t border-paper/12 pt-5 text-on-dark-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-soft" aria-hidden="true" />
                <span>
                  <span className="block text-xs text-on-dark-muted">Adresse</span>
                  <span className="leading-relaxed">{COMPANY.address}</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-[6px] border border-midnight/12 bg-paper-pure p-5 text-sm leading-relaxed text-ink-secondary sm:p-7">
            <h2 className="font-display text-base font-bold text-midnight">
              Informations utiles pour cadrer le besoin
            </h2>
            <ul className="mt-4 divide-y divide-midnight/10 text-xs leading-relaxed">
              <li className="py-2.5 first:pt-0">
                Type de site : usine, entrepôt, plateforme ou atelier
              </li>
              <li className="py-2.5">Ville et zones concernées</li>
              <li className="py-2.5">Surface approximative ou dimensions des zones</li>
              <li className="py-2.5">Flux à organiser : piétons, chariots, camions ou visiteurs</li>
              <li className="py-2.5 last:pb-0">Plan existant ou photos, si disponibles</li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              Ces éléments sont facultatifs au premier contact. Vous pouvez commencer avec une
              description simple et compléter les informations lors de l’échange.
            </p>
          </div>

          <div className="rounded-[6px] border border-midnight/12 bg-paper-pure p-5 sm:p-7">
            <h2 className="font-display text-base font-bold text-midnight">
              Après l’envoi de votre demande
            </h2>
            <ol className="mt-4 divide-y divide-midnight/10 text-xs leading-relaxed text-ink-secondary">
              <li className="flex items-baseline gap-3 py-2.5 first:pt-0">
                <span className="tabular-nums shrink-0 font-display font-bold text-terracotta">
                  01
                </span>
                <span>Votre demande est transmise à RIAS Concept.</span>
              </li>
              <li className="flex items-baseline gap-3 py-2.5">
                <span className="tabular-nums shrink-0 font-display font-bold text-terracotta">
                  02
                </span>
                <span>
                  Les informations communiquées servent à comprendre le site et le besoin.
                </span>
              </li>
              <li className="flex items-baseline gap-3 py-2.5 last:pb-0">
                <span className="tabular-nums shrink-0 font-display font-bold text-terracotta">
                  03
                </span>
                <span>
                  Un échange permet de préciser le périmètre et les éléments nécessaires à la suite.
                </span>
              </li>
            </ol>
            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              Aucun délai de réponse standard n’est annoncé sur le site.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="mb-6 max-w-2xl">
            <p className="editorial-eyebrow text-terracotta-deep">Votre projet industriel</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-midnight sm:text-3xl">
              Décrivez votre besoin pour préparer l’étude
            </h2>
            <p className="mt-3 text-sm leading-[1.75] text-ink-secondary">
              Sélectionnez la prestation concernée — marquage au sol, signalétique industrielle,
              plan de circulation ou démarche combinée — puis indiquez le contexte du site. Les
              informations facultatives peuvent être précisées plus tard avec les équipes
              concernées.
            </p>
          </div>
          <ContactForm prefill={prefill} />
        </div>
      </div>
    </section>
  </>
);

export default ContactPage;
