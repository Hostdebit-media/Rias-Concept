import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// Page components were split out of App.tsx into src/pages/*; conversion
// copy assertions scan the shell and every page module together.
const pagesDir = new URL('../src/pages/', import.meta.url);
const pageSources = readdirSync(pagesDir)
  .filter((file) => file.endsWith('.tsx'))
  .sort()
  .map((file) => readFileSync(new URL(file, pagesDir), 'utf8'));
const shared = readFileSync(new URL('../src/components/page-shared.tsx', import.meta.url), 'utf8');
const app = [
  readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8'),
  ...pageSources,
  shared,
].join('\n');
const form = readFileSync(new URL('../src/components/ContactForm.tsx', import.meta.url), 'utf8');
const faq = readFileSync(new URL('../src/data/faq.ts', import.meta.url), 'utf8');
const analytics = readFileSync(new URL('../src/lib/analytics.ts', import.meta.url), 'utf8');
const guides = readFileSync(new URL('../src/data/guides.ts', import.meta.url), 'utf8');

assert.ok(app.includes('cta_name: `service_${service.id}`'), 'Service CTA event is retained');
assert.ok(
  app.includes('Des espaces lisibles.'),
  'Homepage leads with one clear industrial-space proposition',
);
assert.ok(
  app.includes('CirculationPlanDiagram'),
  'Homepage hero uses the RIAS circulation-plan diagram',
);
assert.ok(
  app.includes('{COMPANY.legalForm}') &&
    app.includes('{COMPANY.foundedYear}') &&
    app.includes('{COMPANY.addressLocality}'),
  'Homepage proof row uses verified company facts',
);
assert.ok(
  !app.includes('id="simulateur"'),
  'Homepage contact section no longer stacks the optional simulator above the form',
);

assert.equal(
  (app.match(/onContactRequest=\{handleContactRequest\}/g) || []).length,
  4,
  'All three service pages and resource articles receive the contact-prefill handler',
);
assert.ok(
  app.includes('setContactPrefill({ service, message })'),
  'Commercial CTAs prefill the contact form',
);
assert.ok(app.includes("placement: 'resource_article'"), 'Resource CTA clicks are attributed');
assert.ok(
  app.includes('Après l’envoi de votre demande') &&
    app.includes('Les premiers éléments suffisent pour engager l’échange.'),
  'Contact messaging explains the next steps and lowers the initial information barrier',
);
assert.ok(
  app.includes('Aucun délai de réponse standard n’est annoncé sur le site.'),
  'Contact copy avoids inventing a response-time commitment',
);
assert.ok(
  app.includes('Flux à organiser : piétons, chariots, camions ou visiteurs'),
  'Contact guidance identifies useful operational project details',
);
assert.ok(
  form.includes('Une description initiale suffit') &&
    form.includes('Plan et photos facultatifs.') &&
    form.includes('Le reste est facultatif.'),
  'Contact form explains that optional project details are not blockers',
);
assert.ok(
  analytics.includes("| 'form_submit'") &&
    analytics.includes("| 'phone_click'") &&
    analytics.includes("| 'whatsapp_click'"),
  'Lead submission and direct-contact event types remain available',
);
assert.ok(
  guides.includes('relatedService:'),
  'Guides remain linked to their relevant service pages',
);

for (const phrase of [
  'Quels éléments font varier le prix',
  'Peut-on refaire le marquage au sol d’un entrepôt déjà en activité',
  'Quand faut-il rénover un marquage au sol industriel',
  'Comment déterminer le nombre et l’emplacement des panneaux',
  'Quels formats de plans pouvez-vous utiliser',
  'Un plan de circulation remplace-t-il la validation HSE',
])
  assert.ok(faq.includes(phrase), `Commercial objection FAQ exists: ${phrase}`);

console.log('Commercial conversion regression tests passed.');
