import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { CONTACT_EMAIL_RE, SERVICE_CHOICES, isValidOptionalPhone } from '../lib/contact-services';

export interface ContactPrefill {
  service?: string;
  message?: string;
}

interface ContactFormProps {
  prefill?: ContactPrefill | null;
}

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; message: string }
  | { kind: 'not_configured'; message: string }
  | { kind: 'error'; message: string };

const TURNSTILE_SITE_KEY = '0x4AAAAAAG6hTx-ptXRMcBqd';

export const ContactForm: React.FC<ContactFormProps> = ({ prefill }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState<string>(SERVICE_CHOICES[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [started, setStarted] = useState(false);
  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const statusRegionRef = useRef<HTMLDivElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const [turnstileActivated, setTurnstileActivated] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileError, setTurnstileError] = useState('');
  const [turnstileAttempt, setTurnstileAttempt] = useState(0);

  // Load the Turnstile widget only when the verification area approaches the viewport.
  // The homepage embeds the contact form far below the fold; loading the 300 KB
  // challenge iframe on initial page load added ~1.9 s of blocking time on mobile.
  useEffect(() => {
    if (turnstileActivated) return;
    const container = turnstileContainerRef.current;
    if (!container) return;
    if (typeof IntersectionObserver === 'undefined') {
      setTurnstileActivated(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTurnstileActivated(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px 0px' },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [turnstileActivated]);

  useEffect(() => {
    if (!turnstileActivated) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileContainerRef.current || turnstileWidgetIdRef.current)
        return;
      const containerWidth = turnstileContainerRef.current.clientWidth;
      const useCompact = containerWidth > 0 && containerWidth < 304;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        size: useCompact ? 'compact' : 'flexible',
        action: 'contact_form',
        callback: (token) => {
          setTurnstileToken(token);
          setTurnstileError('');
        },
        'expired-callback': () => {
          setTurnstileToken('');
          setTurnstileError('La vérification a expiré. Veuillez la renouveler.');
        },
        'error-callback': () => {
          setTurnstileToken('');
          setTurnstileError('La vérification de sécurité est momentanément indisponible.');
        },
      });
    };

    const handleScriptError = () => {
      setTurnstileToken('');
      setTurnstileError(
        'La vérification de sécurité n’a pas pu se charger. Vérifiez votre connexion, réessayez, ou utilisez les coordonnées directes ci-dessous.',
      );
    };

    let script = document.querySelector<HTMLScriptElement>('script[data-rias-turnstile]');
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.dataset.riasTurnstile = 'true';
      script.addEventListener('load', renderWidget);
      script.addEventListener('error', handleScriptError);
      document.head.appendChild(script);
    } else {
      script.addEventListener('load', renderWidget);
      script.addEventListener('error', handleScriptError);
      if (window.turnstile) renderWidget();
    }

    return () => {
      script?.removeEventListener('load', renderWidget);
      script?.removeEventListener('error', handleScriptError);
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [turnstileActivated, turnstileAttempt]);

  useEffect(() => {
    if (prefill?.service) {
      setService(prefill.service);
    }
    if (prefill?.message) {
      setMessage(prefill.message);
    }
  }, [prefill]);

  const handleTurnstileRetry = () => {
    setTurnstileError('');
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
      setTurnstileAttempt((attempt) => attempt + 1);
      return;
    }
    // The widget script itself failed to load: drop the dead tag so the
    // effect re-creates it, then retry the load.
    document.querySelector('script[data-rias-turnstile]')?.remove();
    setTurnstileAttempt((attempt) => attempt + 1);
  };

  const markFormStarted = () => {
    if (!started) {
      setStarted(true);
      trackEvent('form_start', { form_id: 'contact_b2b' }, 'contact_form_start');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Demande d’étude — ${service} (${company || name || 'RIAS Concept'})`,
    );
    const body = encodeURIComponent(
      [
        `Nom : ${name}`,
        `Société : ${company}`,
        role ? `Fonction : ${role}` : '',
        `E-mail : ${email}`,
        phone ? `Téléphone : ${phone}` : '',
        city ? `Ville / zone : ${city}` : '',
        `Service souhaité : ${service}`,
        '',
        message || 'Bonjour, je souhaite échanger sur un projet d’organisation industrielle.',
      ]
        .filter(Boolean)
        .join('\n'),
    );
    return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Veuillez indiquer votre nom complet.';
    if (company.trim().length < 2)
      nextErrors.company = 'Veuillez indiquer le nom de votre société.';
    if (!CONTACT_EMAIL_RE.test(email.trim()))
      nextErrors.email = 'Veuillez saisir une adresse e-mail valide.';
    if (!isValidOptionalPhone(phone))
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide, ou laissez le champ vide.';
    if (!consent)
      nextErrors.consent = 'Veuillez confirmer votre accord pour le traitement de votre demande.';
    if (!turnstileToken)
      nextErrors.turnstile = 'Veuillez terminer la vérification de sécurité Cloudflare.';
    setTurnstileError(nextErrors.turnstile || '');
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState({ kind: 'idle' });
    if (!validate()) {
      trackEvent('form_error', { form_id: 'contact_b2b', error_type: 'client_validation' });
      window.requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setSubmitState({ kind: 'submitting' });
    // Bound the wait: without a client-side timeout a hung connection would
    // leave the submit button spinning until the browser gives up. The
    // worker itself aborts its upstream calls after 8s.
    const abortController = new AbortController();
    const abortTimer = setTimeout(() => abortController.abort(), 15000);
    // Whether any HTTP response arrived. Turnstile tokens are single-use
    // once verified server-side, so the widget is reset only in that case;
    // on a network failure the (still unused) token is kept for a retry.
    let responseReceived = false;
    try {
      const response = await fetch('/api/contact', {
        signal: abortController.signal,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          role: role.trim(),
          email: email.trim(),
          phone: phone.trim(),
          city: city.trim(),
          service,
          message: message.trim(),
          consent,
          website_url: honeypot,
          turnstileToken,
        }),
      });
      responseReceived = true;

      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      const isJson = contentType.includes('application/json');

      // Treat SPA HTML fallbacks (e.g., 200 text/html) or 405/503 as API unavailability
      if (!isJson || response.status === 404 || response.status === 405) {
        trackEvent('form_error', { form_id: 'contact_b2b', error_type: 'api_unavailable' });
        setSubmitState({
          kind: 'not_configured',
          message:
            'Le service d’envoi automatique est temporairement indisponible. Vos informations ont été conservées : utilisez l’un des canaux directs ci-dessous pour transmettre immédiatement votre demande préremplie.',
        });
        window.requestAnimationFrame(() => statusRegionRef.current?.focus());
        return;
      }

      const raw: unknown = await response.json().catch(() => null);
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        trackEvent('form_error', { form_id: 'contact_b2b', error_type: 'invalid_json_response' });
        setSubmitState({
          kind: 'not_configured',
          message:
            'La réponse du serveur d’envoi n’a pas pu être vérifiée. Vos informations ont été conservées : merci d’utiliser les contacts directs ci-dessous.',
        });
        window.requestAnimationFrame(() => statusRegionRef.current?.focus());
        return;
      }

      const data = raw as {
        success?: boolean;
        accepted?: boolean;
        code?: string;
        message?: string;
        error?: string;
      };

      // Never show success unless the backend explicitly confirms accepted: true
      if (response.ok && data.success === true && data.accepted === true) {
        trackEvent('form_submit', { form_id: 'contact_b2b', service_interest: service });
        setSubmitState({
          kind: 'success',
          message:
            data.message ||
            'Votre demande a bien été transmise à RIAS Concept. Les informations communiquées serviront à comprendre votre site et à préparer un échange sur le périmètre du besoin.',
        });
        setName('');
        setCompany('');
        setRole('');
        setEmail('');
        setPhone('');
        setCity('');
        setMessage('');
        setConsent(false);
        setHoneypot('');
        setErrors({});
        window.requestAnimationFrame(() => statusRegionRef.current?.focus());
        return;
      }

      // Honeypot or ambiguous 200 without accepted: true must never claim confirmed delivery
      if (response.ok && data.success === true && data.accepted !== true) {
        setSubmitState({
          kind: 'error',
          message:
            'La demande n’a pas pu être confirmée automatiquement. Vos informations ont été conservées : vous pouvez réessayer ou utiliser un contact direct.',
        });
        window.requestAnimationFrame(() => statusRegionRef.current?.focus());
        return;
      }

      if (response.status === 503 || data.code === 'DELIVERY_NOT_CONFIGURED') {
        trackEvent('form_error', { form_id: 'contact_b2b', error_type: 'delivery_not_configured' });
        setSubmitState({
          kind: 'not_configured',
          message:
            data.error ||
            data.message ||
            'L’envoi automatique depuis ce formulaire n’est pas encore activé. Vos informations ont été conservées : transmettez immédiatement votre message prérempli par e-mail, téléphone ou WhatsApp.',
        });
        window.requestAnimationFrame(() => statusRegionRef.current?.focus());
        return;
      }

      trackEvent('form_error', {
        form_id: 'contact_b2b',
        error_type: data.code || `http_${response.status}`,
      });
      setSubmitState({
        kind: 'error',
        message:
          data.error ||
          data.message ||
          'Une erreur est survenue lors de l’envoi. Vos informations ont été conservées : merci de réessayer ou d’utiliser un contact direct.',
      });
      window.requestAnimationFrame(() => statusRegionRef.current?.focus());
    } catch (error) {
      const timedOut = error instanceof Error && error.name === 'AbortError';
      trackEvent('form_error', {
        form_id: 'contact_b2b',
        error_type: timedOut ? 'timeout' : 'network_error',
      });
      setSubmitState({
        kind: 'not_configured',
        message: timedOut
          ? 'L’envoi a pris trop de temps. Vos informations ont été conservées : vérifiez votre connexion, réessayez, ou utilisez les boutons directs ci-dessous pour transmettre votre demande préremplie.'
          : 'Le service d’envoi n’est pas accessible depuis cet environnement. Vos informations ont été conservées : utilisez les boutons directs ci-dessous pour transmettre votre demande préremplie.',
      });
      window.requestAnimationFrame(() => statusRegionRef.current?.focus());
    } finally {
      clearTimeout(abortTimer);
      if (responseReceived) {
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.reset(turnstileWidgetIdRef.current);
        }
        setTurnstileToken('');
      }
    }
  };

  const optionalOpen = showOptionalFields || Boolean(errors.phone);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="contact-form rounded-[6px] border border-midnight/12 bg-paper-pure p-5 sm:p-7 lg:p-9"
      aria-label="Formulaire de demande d’étude ou de devis"
    >
      <div className="mb-6 border-b border-midnight/10 pb-6 sm:mb-7">
        <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-midnight">
          Décrire votre projet
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          Présentez votre site et le besoin à traiter. Une description initiale suffit ; vous
          pourrez compléter les détails lors de l’échange.
        </p>
        <p className="mt-3 text-sm font-medium leading-relaxed text-midnight">
          Nom, société, e-mail et expertise concernée suffisent pour commencer.
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
          Le reste est facultatif. Plan et photos facultatifs.
        </p>
      </div>

      {Object.values(errors).some(Boolean) && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-6 rounded-[6px] border border-terracotta/40 bg-terracotta/8 p-4 text-sm text-midnight outline-none"
        >
          <p className="font-semibold">Veuillez corriger les champs suivants :</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            {Object.entries(errors)
              .filter(([, msg]) => Boolean(msg))
              .map(([field, msg]) => (
                <li key={field}>{msg}</li>
              ))}
          </ul>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website_url">Ne pas remplir ce champ</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-midnight">
            Nom et prénom *
          </label>
          <input
            id="contact-name"
            maxLength={120}
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            value={name}
            onFocus={markFormStarted}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
            }}
            className={`mt-1.5 w-full rounded-[4px] border bg-paper/60 px-3.5 py-2.5 text-sm text-midnight transition-colors focus:border-terracotta focus:bg-paper-pure ${
              errors.name ? 'border-terracotta' : 'border-midnight/20'
            }`}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1 text-xs font-medium text-terracotta"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-midnight">
            Société *
          </label>
          <input
            id="contact-company"
            maxLength={140}
            name="company"
            type="text"
            required
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'contact-company-error' : undefined}
            value={company}
            onFocus={markFormStarted}
            onChange={(e) => {
              setCompany(e.target.value);
              if (errors.company) setErrors((prev) => ({ ...prev, company: '' }));
            }}
            className={`mt-1.5 w-full rounded-[4px] border bg-paper/60 px-3.5 py-2.5 text-sm text-midnight transition-colors focus:border-terracotta focus:bg-paper-pure ${
              errors.company ? 'border-terracotta' : 'border-midnight/20'
            }`}
          />
          {errors.company && (
            <p
              id="contact-company-error"
              role="alert"
              className="mt-1 text-xs font-medium text-terracotta"
            >
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-midnight">
            Adresse e-mail *
          </label>
          <input
            id="contact-email"
            maxLength={254}
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            value={email}
            onFocus={markFormStarted}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
            }}
            className={`mt-1.5 w-full rounded-[4px] border bg-paper/60 px-3.5 py-2.5 text-sm text-midnight transition-colors focus:border-terracotta focus:bg-paper-pure ${
              errors.email ? 'border-terracotta' : 'border-midnight/20'
            }`}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1 text-xs font-medium text-terracotta"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-service" className="block text-sm font-medium text-midnight">
            Expertise concernée
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onFocus={markFormStarted}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-[4px] border border-midnight/20 bg-paper/60 px-3.5 py-2.5 text-sm text-midnight transition-colors focus:border-terracotta focus:bg-paper-pure"
          >
            {SERVICE_CHOICES.map((choice) => (
              <option key={choice} value={choice}>
                {choice}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        aria-expanded={optionalOpen}
        aria-controls="contact-optional-fields"
        onClick={() => setShowOptionalFields((v) => !v)}
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-midnight transition-colors hover:text-terracotta"
      >
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-terracotta transition-transform duration-150 ${optionalOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
        {optionalOpen
          ? 'Masquer les précisions optionnelles'
          : 'Préciser : fonction, téléphone, ville (optionnel)'}
      </button>

      <div
        id="contact-optional-fields"
        className={`mt-4 gap-5 sm:grid-cols-2 ${optionalOpen ? 'grid' : 'hidden'}`}
      >
        <div>
          <label htmlFor="contact-role" className="block text-sm font-medium text-midnight">
            Fonction (optionnel)
          </label>
          <input
            id="contact-role"
            maxLength={120}
            name="role"
            type="text"
            autoComplete="organization-title"
            placeholder="Ex. : Responsable HSE"
            value={role}
            onFocus={markFormStarted}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5 w-full rounded-[4px] border border-midnight/20 bg-paper/60 px-3.5 py-2.5 text-sm text-midnight placeholder:text-ink-muted/75 transition-colors focus:border-terracotta focus:bg-paper-pure"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-midnight">
            Téléphone (optionnel)
          </label>
          <input
            id="contact-phone"
            maxLength={40}
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            value={phone}
            onFocus={markFormStarted}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
            }}
            className={`mt-1.5 w-full rounded-[4px] border bg-paper/60 px-3.5 py-2.5 text-sm text-midnight transition-colors focus:border-terracotta focus:bg-paper-pure ${
              errors.phone ? 'border-terracotta' : 'border-midnight/20'
            }`}
          />
          {errors.phone && (
            <p
              id="contact-phone-error"
              role="alert"
              className="mt-1 text-xs font-medium text-terracotta"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-city" className="block text-sm font-medium text-midnight">
            Ville / zone industrielle (optionnel)
          </label>
          <input
            id="contact-city"
            maxLength={100}
            name="city"
            type="text"
            placeholder="Ex. : Casablanca"
            value={city}
            onFocus={markFormStarted}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1.5 w-full rounded-[4px] border border-midnight/20 bg-paper/60 px-3.5 py-2.5 text-sm text-midnight placeholder:text-ink-muted/75 transition-colors focus:border-terracotta focus:bg-paper-pure"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-midnight">
          Contexte et précisions (surface, type de site, besoin)
        </label>
        <textarea
          id="contact-message"
          maxLength={2500}
          name="message"
          rows={4}
          value={message}
          onFocus={markFormStarted}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ex. : entrepôt à Casablanca, réorganisation des flux piétons et chariots, marquage des allées et des zones de stockage..."
          className="mt-1.5 w-full rounded-[4px] border border-midnight/20 bg-paper/60 px-3.5 py-2.5 text-sm leading-relaxed text-midnight placeholder:text-ink-muted/75 transition-colors focus:border-terracotta focus:bg-paper-pure"
        />
      </div>

      <div className="mt-5">
        <div className="flex items-start gap-3">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
            onChange={(e) => {
              markFormStarted();
              setConsent(e.target.checked);
              if (errors.consent) setErrors((prev) => ({ ...prev, consent: '' }));
            }}
            className="mt-0.5 h-5 w-5 shrink-0 rounded-[4px] border-midnight/30 accent-midnight"
          />
          <label
            htmlFor="contact-consent"
            className="text-[13px] leading-relaxed text-ink-secondary"
          >
            J’accepte que les informations saisies soient utilisées par {COMPANY.brandName} pour
            traiter ma demande de contact. Consultez notre{' '}
            <a
              href="/confidentialite/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-terracotta underline underline-offset-2 hover:text-midnight"
            >
              politique de confidentialité
            </a>
            . *
          </label>
        </div>
        {errors.consent && (
          <p
            id="contact-consent-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-terracotta"
          >
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-5">
        <p className="mb-2 text-sm font-medium text-midnight">Vérification de sécurité *</p>
        <div
          ref={turnstileContainerRef}
          role="group"
          aria-label="Vérification anti-robot Cloudflare"
          aria-describedby="contact-turnstile-hint"
          className="max-w-full overflow-x-auto"
        />
        <p id="contact-turnstile-hint" className="mt-1.5 text-xs leading-relaxed text-ink-muted">
          La vérification Cloudflare se charge automatiquement. Si aucun contrôle ne s’affiche,
          vérifiez votre connexion puis réessayez — ou utilisez un contact direct ci-dessous.
        </p>
        {turnstileError && (
          <p role="alert" className="mt-2 text-xs font-medium text-terracotta">
            {turnstileError}{' '}
            <button
              type="button"
              onClick={handleTurnstileRetry}
              className="font-semibold text-midnight underline underline-offset-2 hover:text-terracotta"
            >
              Réessayer la vérification
            </button>
          </p>
        )}
      </div>

      <div ref={statusRegionRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {submitState.kind === 'success' && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-[6px] border border-midnight/20 bg-mineral p-4 text-sm text-midnight"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-midnight" aria-hidden="true" />
            <p>{submitState.message}</p>
          </div>
        )}

        {submitState.kind === 'not_configured' && (
          <div
            role="alert"
            className="mt-6 rounded-[6px] border border-terracotta/35 bg-terracotta/8 p-5 text-sm text-midnight"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <p className="font-semibold text-midnight">Transmission directe recommandée</p>
                <p className="mt-1 leading-relaxed text-ink-secondary">{submitState.message}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={buildMailtoHref()}
                onClick={() => trackEvent('email_click', { placement: 'form_fallback' })}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-midnight px-4 py-2.5 text-center text-xs font-semibold text-paper transition-colors hover:bg-terracotta sm:w-auto"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Envoyer par e-mail prérempli
              </a>
              <a
                href={COMPANY.phoneHref}
                onClick={() => trackEvent('phone_click', { placement: 'form_fallback' })}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] border border-midnight/25 bg-paper-pure px-4 py-2.5 text-center text-xs font-semibold text-midnight transition-colors hover:bg-mineral sm:w-auto"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                <span className="tabular-nums">Appeler {COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'form_fallback' })}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] border border-midnight/25 bg-paper-pure px-4 py-2.5 text-center text-xs font-semibold text-midnight transition-colors hover:bg-mineral sm:w-auto"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                WhatsApp
              </a>
            </div>
          </div>
        )}

        {submitState.kind === 'error' && (
          <div
            role="alert"
            className="mt-6 rounded-[6px] border border-terracotta/40 bg-terracotta/10 p-4 text-sm text-midnight"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
              <p>{submitState.message}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href={buildMailtoHref()}
                onClick={() => trackEvent('email_click', { placement: 'form_error_fallback' })}
                className="inline-flex min-h-11 items-center px-2 text-midnight underline underline-offset-2 hover:text-terracotta"
              >
                Envoyer par e-mail prérempli
              </a>
              <a
                href={COMPANY.phoneHref}
                onClick={() => trackEvent('phone_click', { placement: 'form_error_fallback' })}
                className="inline-flex min-h-11 items-center px-2 text-midnight underline underline-offset-2 hover:text-terracotta"
              >
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'form_error_fallback' })}
                className="inline-flex min-h-11 items-center px-2 text-midnight underline underline-offset-2 hover:text-terracotta"
              >
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitState.kind === 'submitting'}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-midnight px-7 py-3 text-sm font-semibold text-paper transition-colors duration-150 hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitState.kind === 'submitting' ? 'Envoi en cours…' : 'Envoyer ma demande'}
        </button>
      </div>
    </form>
  );
};
