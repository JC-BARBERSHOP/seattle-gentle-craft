# Architecture rules
- Keep the future menu and effective-date logic in shared pricing data, with a boundary-aware React hook for mounted pages; this prevents the homepage and pricing page from disagreeing at rollover.
- Handle homepage section hashes after navigation so retired pricing links land on the visible Services section rather than the top of the homepage.