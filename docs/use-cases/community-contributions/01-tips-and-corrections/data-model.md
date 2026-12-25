# Data model

- A private report has an opaque ID, kind, locale, target slug and revision if applicable, message, optional owner reference, state and created time. Keep notes and reviewer identity restricted.
- Track new, investigating, resolved and dismissed states. Record the resulting entry and revision privately. Index by state and target.
- Tip drafts have an owner and revision. Accept an edit only against the latest owned draft. Maintain a separate partnership queue.
- The public entry contains only the approved guide, contact or place fields. Never expose a report ID in public results.
