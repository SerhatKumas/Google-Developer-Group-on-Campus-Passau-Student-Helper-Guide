# Test plan

- P1/P2: Fixture audit tests verify organic `place` vs `sponsored-place` fields, reviewer roles, exact revisions, and bilingual disclosure (`npm run audit:content`).
- P3: Time-boundary tests verify sponsored entries are hidden before `startsAt` and at/after `endsAt` across list, detail, and search.
- P4: Keyboard and responsive layout tests cover filter chips, search, and EN/DE switching.
- P5: Projection tests ensure private contributor fields and moderation notes are excluded from public API payloads.
- P6: Privacy test verifies no unconsented external map trackers fire on initial page load.
