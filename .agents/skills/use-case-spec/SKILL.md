---
name: use-case-spec
description: Create or update an eight-file feature specification under docs/use-cases/ before implementing any Student Helper Guide feature.
---

# Use-case specification workflow

1. Choose the owning category under `docs/use-cases/`:
   - `bureaucracy-and-contacts/` — official offices, registration, visa, insurance, banking, semester procedures.
   - `campus-and-city-life/` — Passau food, cafés, housing tips, study spots, transit, sponsored venues.
   - `community-contributions/` — student tip submissions, correction reports, moderation queues.
2. Create a numbered kebab-case directory (for example `02-housing-checklist`) and copy all eight files from `docs/use-cases/_template/`.
3. Fill every file (`description.md`, `requirements.md`, `spec.md`, `data-model.md`, `api.md`, `ui-ux.md`, `test-plan.md`, `tasks.md`) with observable acceptance criteria, EN/DE requirements, privacy boundaries, freshness rules, and open decisions.
4. Register the new use case in the category's `README.md`.
5. Run `npm run audit:use-cases && npm run lint` and obtain review before writing implementation code.
