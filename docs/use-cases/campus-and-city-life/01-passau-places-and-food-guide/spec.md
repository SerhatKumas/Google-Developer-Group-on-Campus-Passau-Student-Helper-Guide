# Technical specification

Organic student recommendations (`place`) flow through `guide-reviewer` approval; sponsored local listings (`sponsored-place`) flow through `partnership-reviewer` approval. Both use explicit public projections and separate storage/queue permissions.

Public reads evaluate UTC visibility windows (`startsAt <= now < endsAt`) for sponsored listings on every request and invalidate caches when a listing is added, edited, expired, or withdrawn. Optional third-party map embeds require privacy/consent review so page load remains fast and GDPR-friendly.
