# Audit sponsored listings and local recommendations

Read the [rule](../rules/05-sponsored-listings-and-recommendations.md).

- Verify `sponsored-place` entries require `partnership-reviewer` approval, bilingual disclosure (`Sponsored` / `Gesponsert`), sponsor identity, and ordered UTC visibility windows.
- Confirm organic `place` lists do not mix unmarked sponsored venues.
- Run `npm run audit:content` and verify expiry filtering on public reads.
