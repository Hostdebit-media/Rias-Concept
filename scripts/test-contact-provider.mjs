const args = process.argv.slice(2);
const urlArg = args.find((arg) => arg.startsWith('--url='));
const baseUrl = (urlArg ? urlArg.slice('--url='.length) : process.env.CONTACT_TEST_URL || 'http://localhost:8787').replace(/\/+$/, '');
const shouldSubmit = args.includes('--submit');

async function request(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  const body = await response.json().catch(() => null);
  return { response, body };
}

try {
  const health = await request('/api/contact/health', { headers: { Accept: 'application/json' } });
  if (!health.response.ok || !health.body?.configured) {
    console.error(`Contact provider is not configured at ${baseUrl}:`, health.body || health.response.status);
    process.exitCode = 1;
  } else {
    console.log(`Contact provider configured: ${health.body.provider}`);
  }

  if (shouldSubmit) {
    const testEmail = process.env.CONTACT_TEST_EMAIL;
    if (!testEmail) throw new Error('Set CONTACT_TEST_EMAIL before using --submit.');
    const result = await request('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: 'RIAS Concept test',
        company: 'RIAS Concept',
        role: 'Test technique',
        email: testEmail,
        phone: '',
        city: 'Casablanca',
        service: 'autre',
        message: 'Test technique du fournisseur de livraison du formulaire.',
        consent: true,
        website_url: '',
      }),
    });
    if (!result.response.ok || result.body?.accepted !== true) {
      console.error('Contact delivery test failed:', result.body || result.response.status);
      process.exitCode = 1;
    } else {
      console.log('Contact delivery test accepted by the configured provider.');
    }
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
