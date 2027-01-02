# Test plan

Automated tests use synthetic entries with `.invalid` URLs. Checks marked "review" are done by a person on each PR.

| Requirement | Scenario | Method |
| --- | --- | --- |
| L1 | Missing fields, an unknown category, or a file name that does not match its metadata is rejected | Automated |
| L2 | A missing or non-HTTPS source, or `reviewDueAt` not later than `lastVerifiedAt`, is rejected | Automated |
| L3 | Reviewer opens every source and compares each fee, deadline, rule, address, phone number, and opening hour | Review |
| L4 | An official entry without `officialDisclaimer: true` is rejected, and the visible notice is confirmed | Automated and review |
| L5 | German terms have an explanation at first use | Review |
| L6 | Wording is original and media rights are recorded | Review |
| L7 | Entry contains only public, institutional contact details | Review |
| L8 | An entry with `sponsored: true` or the kind `sponsored-place` is rejected | Automated |
| L9 | An author cannot approve their own entry, and a new commit needs another review | Repository settings check |
| L10 | Entries immediately before, at, and after `reviewDueAt` receive the correct freshness status | Automated |
| L11 | Duplicate `(locale, slug)` is rejected, and a missing translation is reported without failing the check | Automated |
| L12 | PR lists the facts a person checked | Review |

## Pilot evidence

Before the library is expanded, one entry from each of the five categories completes the full workflow. A student unfamiliar with the topic then reads each entry and notes anything unclear.
