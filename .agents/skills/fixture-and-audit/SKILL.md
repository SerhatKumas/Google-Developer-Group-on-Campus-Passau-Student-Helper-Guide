---
name: fixture-and-audit
description: Add or update synthetic content fixtures and run the Student Helper Guide audit, lint, build, freshness, and test checks.
---

# Fixtures and automated checks

1. Keep all repository fixtures strictly synthetic: `synthetic: true`, slug prefixed with `example-`, and external URLs restricted to `https://*.example.invalid` with no credentials.
2. Pick the matching `kind` (`guide`, `place`, `contact`, or `sponsored-place`) and include only public projection fields (no `privateNotes`, contributor emails, or internal tokens).
3. Match the required reviewer role (`guide-reviewer` for guides/contacts/organic places, `partnership-reviewer` for `sponsored-place`) and exact `revision` number.
4. Verify with:
   ```bash
   npm run audit && npm run lint && npm run build
   npm run check:freshness
   npm test
   ```
5. Update `test/content-audit.test.mjs` when adding new contract invariants.
