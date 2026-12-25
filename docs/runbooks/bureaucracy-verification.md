# Bureaucracy and official contact verification

- Assign a named maintainer for each guide category (city registration, visa/residence permit, health insurance, Rundfunkbeitrag, banking, university offices, semester ticket).
- Run `npm run check:freshness` at the start of every semester (winter and summer) and whenever a student reports an outdated step.
- Verify every deadline, fee, document list, and contact detail directly against the official primary webpage before updating `lastVerifiedAt` and setting a new `reviewDueAt`.
- Never copy unverified third-party blog advice as official fact. Keep the informational (non-legal-advice) disclaimer visible on every bureaucracy page.
- If a procedure changes urgently or cannot be verified, mark the guide as outdated/under review visibly rather than leaving stale instructions unmarked.
