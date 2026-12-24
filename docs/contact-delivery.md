# Contact delivery

The Worker accepts one delivery provider. Resend is preferred; the HTTPS webhook is the fallback.

## Resend setup

Use a sender address or domain verified in Resend. Store the values as Worker secrets:

```sh
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_TO_EMAIL
npx wrangler secret put CONTACT_FROM_EMAIL
npx wrangler deploy
```

Check configuration without sending a lead:

```sh
npm run test:contact -- --url=https://rias.hdmd.workers.dev
```

For an end-to-end delivery test, provide a mailbox you are authorized to use. This sends one real test message to the configured destination:

```sh
CONTACT_TEST_EMAIL=your-test-mailbox@example.com \
npm run test:contact -- --url=https://rias.hdmd.workers.dev --submit
```

The endpoint `/api/contact/health` reports only whether a provider is configured and which provider is active. It never returns secrets or lead data.

## HTTPS webhook setup

```sh
npx wrangler secret put LEAD_WEBHOOK_URL
npx wrangler deploy
npm run test:contact -- --url=https://rias.hdmd.workers.dev
```

The Worker accepts only public `https://` webhook URLs and rejects localhost and private-network targets.
