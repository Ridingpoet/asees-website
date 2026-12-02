# asees.si Vercel deployment

This is a static frontend package intended for Vercel hosting.

## Files
- `index.html`: page structure and content
- `styles.css`: locally served styles, no Tailwind CDN
- `app.js`: accessible scenario selector and mobile navigation
- `vercel.json`: security headers and static asset caching

## Deploy
1. Create a Git repository and add these files at its root.
2. Import the repository into Vercel.
3. Framework preset: **Other**.
4. Build command: leave empty.
5. Output directory: `.`.
6. Deploy.

Alternatively, install the Vercel CLI and run `vercel` from this directory.

## Before public launch
- Confirm that the Formspree form `mkjrlakb` is active, configured with the correct destination email, and accepts test submissions.
- Publish a privacy notice that accurately describes Formspree processing, retention, contact details and any analytics/cookies actually used.
- Confirm the supplied benchmark values against the exact test log and document hardware, dataset, concurrency and measurement method.
- Review all product/security claims against the actual implementation.
- Connect the scenario interface to the real prototype API only after defining authentication, request validation, rate limits, CORS, error handling, data minimisation and logging rules.
- Configure a custom domain and verify HTTPS and headers after deployment.

## Important scope
The scenario selector is explicitly illustrative. It displays authored synthetic examples and does not execute the AML rules, The website does not execute a tokenizer, database operations or an Isolation Forest model. The reported 81/81 result and other timings are supplied benchmark statements, not generated or independently verified by this website. This package makes the static website deployable; it does not certify the SDK or its deployment environment as production-ready.

The strict Content Security Policy intentionally permits no inline scripts or styles. Keep JavaScript and CSS in their separate files. If you add analytics or external assets later, review and deliberately update the policy rather than broadly enabling third-party sources.
