# Student Helper Guide Agent Rules

Read the [engineering directive](docs/agents/AGENTS.md), [rules](docs/rules/README.md), [audit playbooks](docs/audit/README.md), and relevant project skills under `.agents/skills/`.

1. Work on a scoped `feat/`, `fix/`, or `chore/` branch. Direct development, commits, and pushes on `main` are prohibited.
2. Locate or prepare the [eight-file use case](docs/use-cases/README.md) and obtain review before implementation. Verify official framework documentation for the version selected by the project.
3. Keep student submissions, private contacts, and unpublished media private. Use synthetic fixtures (`.invalid` URLs) in Git and tests. Keep data access behind server-side services.
4. Bind publication of bureaucracy guides, official contacts, and community tips to a human reviewer decision on the exact content revision. Record `lastVerifiedAt`, `reviewDueAt`, and an official source URL on factual guidance.
5. Separate organic student recommendations from sponsored or compensated local venue listings. Label sponsored entries clearly in EN and DE and enforce visibility windows on public reads.
6. Never fabricate fees, deadlines, visa rules, office hours, addresses, or phone numbers — with or without AI. Mark bureaucracy guides with an informational (non-legal-advice) disclaimer.
7. Support EN and DE interface labels (preserving official German terms with plain-English explanations), accessible controls, and rights-cleared media.
8. Run `npm run audit && npm run lint && npm run build` and `npm test` before requesting review.
