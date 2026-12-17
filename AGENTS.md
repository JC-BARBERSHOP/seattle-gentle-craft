# Architecture rules
- Keep the future menu and effective-date logic in shared pricing data, with a boundary-aware React hook for mounted pages; this prevents the homepage and pricing page from disagreeing at rollover.
- Handle homepage section hashes after navigation so retired pricing links land on the visible Services section rather than the top of the homepage.
- Keep Vercel's SPA fallback rewrite to `/index.html` with no `/book` redirect; direct booking links and refreshes must render the same-domain booking page before visitors choose Square.
- Bundle media the app serves as files under `src/assets` and import them; do not reference `/__l5e/assets-v1/...` URLs, because those do not resolve on the custom domain.
- Keep English and Spanish copy in the shared i18n data and render it through `LanguageProvider`; business details, URLs, and prices stay language-independent so the two versions cannot drift.