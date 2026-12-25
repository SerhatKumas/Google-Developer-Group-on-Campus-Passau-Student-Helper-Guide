# Audit playbooks

Run `npm run audit` for automated checks and `npm run check:freshness` for review-date status. Use these playbooks and record manual evidence whenever a change affects students, contributors, sponsors, or reviewers.

- [Branch isolation and Git hygiene](01-git-and-branching-audit.md) · `npm run audit:git`
- [Commits and pull requests](02-commit-and-push-audit.md) · `npm run audit:gov`
- [Factual accuracy and freshness](03-factual-accuracy-and-freshness-audit.md) · `npm run audit:content` & `npm run check:freshness`
- [Community contributions and tip review](04-community-contributions-audit.md) · reviewer or integration check
- [Sponsored listings and local recommendations](05-sponsored-listings-and-recommendations-audit.md) · `npm run audit:content`
- [Privacy and media rights](06-privacy-and-media-rights-audit.md) · `npm run audit:gov`
- [Specification-first development](07-use-cases-and-specifications-audit.md) · `npm run audit:use-cases`
- [Localization, accessibility, and student UX](08-localization-and-accessibility-audit.md) · reviewer or integration check
- [Guide architecture, search, and public reads](09-guide-architecture-and-search-audit.md) · reviewer or integration check
- [AI assistance and human verification](10-ai-assistance-audit.md) · reviewer or integration check

The starter audits inspect repository governance, use-case completeness, project skills (`npm run audit:skills`), and synthetic guide fixtures. Production authorization, caching, live URL reachability, legal disclaimers, and accessibility require separate evidence.
