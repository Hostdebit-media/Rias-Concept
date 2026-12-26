const args = process.argv.slice(2);
const urlArg = args.find((arg) => arg.startsWith('--url='));
const baseUrl = (urlArg ? urlArg.slice('--url='.length) : process.env.CONTACT_TEST_URL || 'http://127.0.0.1:3000').replace(/\/+$/, '');

try {
  const response = await fetch(`${baseUrl}/api/contact/health`, {
    headers: { Accept: 'application/json' },
  });
  const result = await response.json().catch(() => null);

  if (!response.ok || result?.configured !== true || result?.provider !== 'resend') {
    console.error(`Resend is not configured at ${baseUrl}:`, result || response.status);
    process.exitCode = 1;
  } else {
    console.log('Contact provider health check passed: Resend is configured.');
    console.log('This check verifies configuration only; it does not submit a test email.');
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
