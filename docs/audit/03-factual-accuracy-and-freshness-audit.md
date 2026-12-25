# Audit factual accuracy and freshness

Read the [rule](../rules/03-factual-accuracy-and-freshness.md).

- Confirm every bureaucracy guide and official contact cites a primary official source URL, valid UTC `lastVerifiedAt` and `reviewDueAt` (`reviewDueAt > lastVerifiedAt`), and the non-legal-advice disclaimer.
- Run `npm run audit:content` and `npm run check:freshness`.
- Record the verified source, reviewer, and date for each real-world update.
