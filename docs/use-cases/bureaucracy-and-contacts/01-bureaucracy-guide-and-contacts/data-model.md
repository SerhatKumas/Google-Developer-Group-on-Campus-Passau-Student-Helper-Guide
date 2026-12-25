# Data model

- `guide`: `slug`, `locale` (`en` | `de`), `category` (`bureaucracy`), `title`, `summary`, `steps[]`, `officialSourceUrl`, `officialDisclaimer` (`true`), `lastVerifiedAt`, `reviewDueAt`, `revision`, `approval` (`{ role: "guide-reviewer", revision }`), optional `media` (`{ credit, alt, rightsVerified }`).
- `contact`: `slug`, `locale` (`en` | `de`), `officeName`, `topics[]`, `officialSourceUrl`, `publicDeskNote`, `officialDisclaimer` (`true`), `lastVerifiedAt`, `reviewDueAt`, `revision`, `approval` (`{ role: "guide-reviewer", revision }`).
- Private fields (never returned by public reads): `submitterEmail`, `reviewerNotes`, `changeHistoryInternal`, `outdatedReportSender`.
- Invariants: unique `(locale, slug)`, `reviewDueAt > lastVerifiedAt`, approval revision matches published revision.
