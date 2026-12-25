# Requirements

| ID | Acceptance condition |
| --- | --- |
| P1 | Organic `place` entries carry category, area/neighborhood note, price tier, opening-hours note, and optional verified media with credit and alt text. |
| P2 | Sponsored or compensated venues use the distinct `sponsored-place` kind, require `partnership-reviewer` approval, and display bilingual disclosure (`Sponsored` / `Gesponsert`) plus sponsor identity and terms. |
| P3 | Expired or not-yet-active `sponsored-place` entries (`startsAt` / `endsAt`) are excluded from list, detail, and search reads. |
| P4 | Students can browse and filter by category (food, study, groceries, café, transit, housing-help) and locale (`en` / `de`) using keyboard-accessible controls. |
| P5 | Draft tips, submitter identities, and moderation notes never appear in public responses. |
| P6 | Maps or external venue links do not leak tracking credentials and work gracefully when external embeds are blocked or offline. |
