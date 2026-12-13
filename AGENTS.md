# Architecture rules
- Keep the future menu and effective-date logic in shared pricing data, with a boundary-aware React hook for mounted pages; this prevents the homepage and pricing page from disagreeing at rollover.
- Handle homepage section hashes after navigation so retired pricing links land on the visible Services section rather than the top of the homepage.
- Keep Vercel's SPA fallback rewrite to `/index.html` and the separate `/book` redirect; direct links and refreshes must reach React Router without changing booking behavior.
- Bundle media the app serves as files under `src/assets` and import them; do not reference `/__l5e/assets-v1/...` URLs, because those do not resolve on the custom domain.