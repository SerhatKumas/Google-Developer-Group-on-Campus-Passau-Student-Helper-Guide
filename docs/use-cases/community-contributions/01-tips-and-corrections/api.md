# API and integration contracts

- `POST /api/reports/outdated` accepts locale, target, text and a request key. Return 202 with an opaque receipt. Replaying the key within the same session returns the same receipt.
- `POST /api/me/tips` and `PATCH /api/me/tips/{id}` require student login. Return 401 for no session, 404 for inaccessible drafts and 409 for a stale revision.
- `POST /api/review/reports/{id}/decision` requires a guide reviewer and current revision. Return 403 for forbidden actions. A correction creates a draft in the owning workflow.
- Return 422 for invalid input and 429 for excessive attempts. Keep messages and contact data out of errors.
