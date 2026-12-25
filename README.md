# Google Developer Group on Campus Passau — Student Helper Guide

A bilingual (EN/DE) Passau student survival and city guide covering everyday life in Passau — from where to eat and study to official university/city contacts and step-by-step bureaucracy (*Anmeldung*, residence permits, health insurance, Rundfunkbeitrag, banking, semester ticket, and more).

## Start here

- [Agent instructions](AGENTS.md) and [contributing guide](CONTRIBUTING.md)
- [Project skills](.agents/skills/use-case-spec/SKILL.md) (`use-case-spec`, `guide-verification`, `fixture-and-audit`, `accessibility-i18n`)
- [Project rules](docs/rules/README.md) and [audit playbooks](docs/audit/README.md)
- [Eight-file use-case template](docs/use-cases/README.md)
- [Bureaucracy guide and official contacts](docs/use-cases/bureaucracy-and-contacts/01-bureaucracy-guide-and-contacts/description.md)
- [Passau places and food guide](docs/use-cases/campus-and-city-life/01-passau-places-and-food-guide/description.md)
- [Student tips and corrections](docs/use-cases/community-contributions/01-tips-and-corrections/description.md)
- [Verification and privacy runbooks](docs/runbooks/README.md)
- [Website AI-driven development reference](docs/reference/README.md)

## Verification

Use Node.js 24 and npm. The starter tooling has no package dependencies.

```bash
npm ci
npm run audit && npm run lint && npm run build
npm run check:freshness
npm test
```

The build writes a preview index of synthetic examples to `dist/demo-preview-index.json`. It includes sponsored examples only during their UTC display window. Run the build again to refresh the snapshot. GitHub CI runs the audit, lint, build, and test checks. Enable the local push guard after cloning with `git config core.hooksPath .githooks`.

The use cases are proposed for review. The product framework, hosting, content maintainers, and verification cadence are open decisions. This repository starts with specifications, agent skills, synthetic fixtures, and validation tooling.
