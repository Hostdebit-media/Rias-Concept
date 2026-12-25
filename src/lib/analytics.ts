declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export type AnalyticsEventName =
  | 'page_view'
  | 'cta_click'
  | 'form_start'
  | 'form_submit'
  | 'form_error'
  | 'simulator_start'
  | 'simulator_complete'
  | 'phone_click'
  | 'email_click'
  | 'whatsapp_click';

const CONSENT_STORAGE_KEY = 'rias_analytics_consent';
const firedOnceKeys = new Set<string>();
let gtmInjected = false;

// Public GTM container ID; Vite env can override it per environment.
const DEFAULT_GTM_ID = 'GTM-PCM8F7NJ';

function getGTMId(): string {
  return (import.meta.env.VITE_GTM_ID || DEFAULT_GTM_ID).trim();
}

export function isGTMConfigured(): boolean {
  return /^GTM-[A-Z0-9]+$/.test(getGTMId());
}

export function getAnalyticsConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === 'granted';
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(granted: boolean): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, granted ? 'granted' : 'denied');
  } catch {
    // ignore storage errors
  }
  if (granted) {
    initGTMIfConfigured();
  }
}

export function initGTMIfConfigured(): void {
  const gtmId = getGTMId();
  if (!isGTMConfigured() || gtmInjected) return;
  if (!getAnalyticsConsent()) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);
  gtmInjected = true;
}

/**
 * Safe zero-PII event helper.
 * Never pass names, emails, phone numbers, company names, or free-text messages.
 */
export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {},
  dedupeKey?: string
): void {
  if (typeof window === 'undefined' || !getAnalyticsConsent()) return;
  if (dedupeKey) {
    if (firedOnceKeys.has(dedupeKey)) return;
    firedOnceKeys.add(dedupeKey);
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    page_path: window.location.pathname,
    ...params,
  });
}
