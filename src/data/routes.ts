export type CanonicalRoute =
  | '/'
  | '/expertises/'
  | '/marquage-au-sol-industriel/'
  | '/signaletique-industrielle/'
  | '/plans-circulation-industrielle/'
  | '/secteurs/'
  | '/methodologie/'
  | '/a-propos/'
  | '/ressources/'
  | '/ressources/organiser-allees-entrepot/'
  | '/ressources/signaletique-site-industriel/'
  | '/ressources/separer-flux-pietons-engins/'
  | '/ressources/prix-marquage-au-sol-industriel-maroc/'
  | '/faq/'
  | '/contact/'
  | '/mentions-legales/'
  | '/confidentialite/';

// Kept as an empty export for compatibility; only canonical routes are accepted.
export const ROUTE_ALIASES: Record<string, CanonicalRoute> = {};
