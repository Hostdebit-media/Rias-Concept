/**
 * Shared contact-form vocabulary used by both the browser form
 * (src/components/ContactForm.tsx) and the Cloudflare Worker
 * (worker/index.ts). Keeping a single source of truth prevents the
 * client labels and the worker normalization from drifting apart:
 * a renamed label would previously have been silently delivered as
 * the generic "autre" service.
 */

export const SERVICE_CHOICES = [
  'Marquage au sol industriel',
  'Signalétique industrielle et professionnelle',
  'Plans de circulation et organisation des flux',
  'Démarche globale (plan, marquage et signalétique)',
  'Autre demande d’information',
] as const;

export type ServiceChoice = (typeof SERVICE_CHOICES)[number];
export type ServiceCode = 'marquage' | 'signaletique' | 'plans' | 'global' | 'autre';

const ALLOWED_SERVICES = new Set<string>(['marquage', 'signaletique', 'plans', 'global', 'autre']);

/** Human-readable French label for each internal service code, used in lead e-mails. */
export const SERVICE_LABELS: Record<ServiceCode, ServiceChoice> = {
  marquage: 'Marquage au sol industriel',
  signaletique: 'Signalétique industrielle et professionnelle',
  plans: 'Plans de circulation et organisation des flux',
  global: 'Démarche globale (plan, marquage et signalétique)',
  autre: 'Autre demande d’information',
};

export function normalizeService(raw: string): ServiceCode {
  const lower = raw.toLowerCase();
  if (ALLOWED_SERVICES.has(lower)) return lower as ServiceCode;
  if (lower.includes('globale') || lower.includes('combinée')) return 'global';
  if (lower.includes('signal')) return 'signaletique';
  if (lower.includes('plan') || lower.includes('circulation') || lower.includes('flux'))
    return 'plans';
  if (lower.includes('marquage')) return 'marquage';
  return 'autre';
}

export function serviceLabelForCode(code: string): string {
  return SERVICE_LABELS[normalizeService(code)];
}

/** Single e-mail pattern shared by the client form and the worker. */
export const CONTACT_EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

/**
 * Optional phone field: empty is valid. When provided, accept only
 * dialling characters and require a plausible number of digits
 * (7–15, covering Moroccan national and +212 international formats).
 */
const PHONE_CHARS_RE = /^[+0-9][0-9\s().-]*$/;

export function isValidOptionalPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.length > 40 || !PHONE_CHARS_RE.test(trimmed)) return false;
  const digitCount = trimmed.replaceAll(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 15;
}
