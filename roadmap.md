# English/Spanish language toggle
- [x] Add persistent EN/ES controls to the header and footer with English as the default.
- [x] Translate every visible page and section, including SEO pages, pricing, alt text, and metadata.
- [x] Add focused language tests and verify desktop/mobile switching, persistence, and purchase links (18 tests passed; browser checks passed at desktop, 390px, and 375px).

# Pricing revision
- [x] Move the immediate announcement into Services and preserve December's menu.
- [x] Switch prices at Seattle midnight and redirect the retired pricing page to Services.
- [x] Verify real-date desktop/mobile flows and January rollover; leave unpublished.

# FAQ and Spanish landing pages
- [x] Add /faq with ten bilingual Q&As, route metadata, FAQPage schema, and Square booking links.
- [x] Add permanently Spanish /barbero-en-seattle with services, location, and booking details.
- [x] Add both footer links and verify desktop/mobile language, metadata, routing, and booking flows.

# Vercel direct pricing access
- [x] Reproduce the live custom-domain 404 in a fresh browser tab.
- [x] Add the Vercel SPA fallback while preserving booking and scheduled pricing behavior.
- [x] Verify routing tests and preview direct access, refresh, and January redirect (9 tests passed).
- [ ] Confirm live direct access after Vercel production redeployment (blocked until the updated configuration is deployed).