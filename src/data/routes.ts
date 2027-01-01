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

/** Resource-article routes rendered by the lazy article page. Must stay in sync with GUIDES (src/data/guides.ts); asserted by scripts/test-structured-data.mjs. */
export const GUIDE_ROUTES: ReadonlySet<CanonicalRoute> = new Set([
  '/ressources/organiser-allees-entrepot/',
  '/ressources/signaletique-site-industriel/',
  '/ressources/separer-flux-pietons-engins/',
  '/ressources/prix-marquage-au-sol-industriel-maroc/',
]);
