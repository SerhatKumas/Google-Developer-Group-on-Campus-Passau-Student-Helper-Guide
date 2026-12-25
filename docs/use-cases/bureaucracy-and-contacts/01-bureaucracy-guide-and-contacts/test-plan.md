# Test plan

- B1/B3: Unit and contract tests verify `officialSourceUrl` validation, `reviewDueAt > lastVerifiedAt`, and overdue flagging (`npm run audit:content` and `npm run check:freshness`).
- B2: Integration/UI test confirms the EN and DE disclaimer renders on every bureaucracy guide detail and printable view.
- B4/B5: Auth tests verify unauthenticated/student actors cannot publish or self-approve, and private reporter fields never appear in public JSON or search responses.
- B6: Rate-limit and queue tests verify outdated reports land in restricted storage only.
- B7: Accessibility and localization checks cover EN/DE labels, keyboard navigation, and mobile viewport readability.
