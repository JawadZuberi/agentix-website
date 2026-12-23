# Agentix launch checks

The planner and local playground work without credentials. Use separate preview and production settings. Redeploy after changing public values or build-time settings. Store secrets in the host’s encrypted environment settings. Never put tokens in client variables.

## Enquiries and scheduling

- Set RESEND_API_KEY, CONTACT_FROM (verified sender) and CONTACT_TO (approved inbox). The form waits for a provider ID. This indicates acceptance only. Confirm delivery separately with a controlled test inbox before directing live traffic.
- AGENTIX_BOOKING_URL accepts an HTTPS scheduling page. Confirm the calendar owner and time zone.
- Set AGENTIX_CRM_URL and AGENTIX_CRM_TOKEN together to enable a server-side HTTPS JSON POST with bearer authentication. The body contains id, source, name, email, phone, company, service, budget and message. The id is the Resend receipt ID and is also the Idempotency-Key header. Confirm field mapping, deduplication, retention and access with the CRM owner.
- Set AGENTIX_CONFIRMATIONS=enabled to send a fixed acknowledgement. Enable only after configuring edge abuse limits on /api/contact. CRM and confirmation run after the primary provider accepts the request. Review follow-up errors in runtime logs and reconcile against the team inbox. There is no durable retry queue.
- Use a test inbox and CRM sandbox. Verify one valid submission, invalid fields, provider rejection, failed CRM response and unavailable calendar. Avoid customer data.

## Optional model

Set NEXT_PUBLIC_AGENTIX_MODEL=enabled plus AGENTIX_MODEL_URL (full HTTPS chat completions endpoint), AGENTIX_MODEL_NAME and AGENTIX_MODEL_KEY. Use a provider authorized for the intended data. The endpoint must accept messages and max_tokens and return choices[0].message.content. The server limits input to 5,000 characters and requests to 20 seconds. Disable the public switch and redeploy to revert to local tools.

Configure edge limits and provider spending caps first. Per-process request counters reset on cold starts and are shared behind unrecognized proxies. Use fictional samples to verify the four modes and provider failures. Model outputs require review.

## Domain and measurement

- Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin after domain ownership and routing are verified. Redirect alternate origins at the host. Set GOOGLE_SITE_VERIFICATION to the verification token, verify the property and submit /sitemap.xml in Search Console.
- AGENTIX_METRICS=enabled opts in to site metric logs. Review consent, access and retention needs before enabling. The client respects Do Not Track. Filter hosting logs by [site-metric] for page visits, accepted form events, browser errors and performance. Events are best effort and can be spoofed. Reconcile leads using provider records. No query or form content is in the metric payload.
- Test the production build with mobile and desktop Lighthouse, keyboard navigation, reduced motion and physical iOS and Android devices. Record loading, interaction and layout shift measurements per device separately from field data. Repeat after enabling integrations.
- Check /industries/healthcare with Booking verified and 14:00 through product, implementation, return link and contact. Check that invoice 118 blocks a mismatched queue request and 127 permits review. Verify links, downloaded reports and original hero scroll on a slow connection.
- Confirm legal terms, privacy disclosures, approved team details and customer permissions before publishing any testimonials or results. Regional articles are examples for distributed teams and make no local office claims.

## Request checks

- Contact and model requests use same-origin JSON POSTs. The handlers check the browser’s Fetch Metadata header when present and cap actual body size, including streamed JSON. Contact accepts 40,000 bytes, model requests 32,000 bytes and model responses 128,000 bytes. Keep the public gateway’s own limits and deadlines in place.
- The contact route logs CRM and confirmation failures separately. An accepted team email remains successful when an optional integration fails. Check both integrations in a staging environment before enabling them for production.
- Run `node --test tests/intake.test.mjs` on Node 22.18+ to check the request helpers without contacting any provider.


## Regression and performance checks

Use Node 22.18+ or Node 24 and run `npm test` for the local sales, ticket and API rules. In a browser, select a planner workflow, change the connection count and tick two checks. Verify that desktop, mobile and in-page consultation links open the same brief and that editing a rate does not change the URL. Repeat for all playground tools and both voice cases. Typed content must stay out of the URL.

The public site before this patch was tested once per route with Lighthouse 13.9.1 in mobile emulation. These lab results are a baseline only. Repeat against the deployment after release.

| Page | Performance | Accessibility | SEO | LCP | Total blocking time | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 78 | 97 | 100 | 1.7 s | 500 ms | 0 |
| Playground | 92 | 100 | 100 | 1.2 s | 40 ms | 0 |
| Planner | 93 | 100 | 100 | 1.2 s | 80 ms | 0 |
| Contact | 92 | 100 | 100 | 1.2 s | 110 ms | 0 |
