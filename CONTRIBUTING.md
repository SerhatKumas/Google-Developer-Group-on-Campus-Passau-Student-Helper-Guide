# Contributing

1. Sync `main`, create a scoped branch, and prepare or update an [eight-file use case](docs/use-cases/README.md). Get the specification reviewed first.
2. Include only synthetic guide, place, contact, or sponsored-venue fixtures in Git. Keep real student contact details, private inquiries, unverified rumors, unpublished media, and credentials out of the repository.
3. Use Conventional Commits such as `docs(bureaucracy): specify city registration checklist` or `fix(places): hide expired sponsored venue`.
4. Run `npm run audit && npm run lint && npm run build`, `npm run check:freshness`, and `npm test`, then complete the [PR template](.github/pull_request_template.md).
5. Request chapter code-owner review. Consult the [verification and privacy runbooks](docs/runbooks/README.md) when updating real Passau information or contacts.

After cloning, install the pre-push guard with `git config core.hooksPath .githooks`. Configure required checks and review policies in GitHub when the remote is created.
