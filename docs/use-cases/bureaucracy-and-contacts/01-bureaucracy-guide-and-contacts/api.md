# API and integration contracts

- `GET /api/guides?locale=&topic=` (public): returns approved `guide` projections with computed `freshnessStatus`. Omits drafts and private fields.
- `GET /api/contacts?locale=&topic=` (public): returns approved institutional `contact` projections with computed `freshnessStatus`.
- `POST /api/reports/outdated` (public rate-limited or authenticated): submits a correction hint into the restricted moderation queue; returns a reference ID without echoing personal data publicly.
- `POST /api/admin/guides/:slug/approve` (`guide-reviewer`): compare-and-set approval on the exact `revision` with verified `officialSourceUrl`, `lastVerifiedAt`, and `reviewDueAt`; rejects self-approval or invalid dates.
