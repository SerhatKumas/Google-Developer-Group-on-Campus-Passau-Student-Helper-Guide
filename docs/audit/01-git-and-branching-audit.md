# Audit branch isolation and Git hygiene

Read the [rule](../rules/01-git-and-branching.md).

- Confirm edits are on a scoped branch (`feat/`, `fix/`, or `chore/`), not `main`.
- Confirm drafts, private inquiries, credentials, and runtime uploads are excluded from Git.
- Run `npm run audit:git`.
