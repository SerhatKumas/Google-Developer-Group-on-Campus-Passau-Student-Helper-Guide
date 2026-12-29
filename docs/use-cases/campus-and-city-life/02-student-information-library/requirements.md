# Requirements

| ID | Acceptance condition |
| --- | --- |
| L1 | Every entry is one Markdown file in exactly one library category, with the metadata defined in the [data model](data-model.md). |
| L2 | Every `guide` and `contact` cites at least one official primary HTTPS source and records `lastVerifiedAt` and a later `reviewDueAt` in UTC. |
| L3 | Fees, deadlines, legal rules, addresses, phone numbers, and opening hours appear only after a person has checked them at the primary source. Anything unconfirmed is left out and listed as an open question in the PR. |
| L4 | Every `guide` and `contact` sets `officialDisclaimer: true` and shows an informational, non-legal-advice notice in the entry's language. |
| L5 | Official German terms are kept and paired with a plain-English explanation. |
| L6 | Existing guides and websites are summarized in original wording. Text, images, and reviews are not copied without permission. |
| L7 | Entries contain no private student data, personal staff contacts, private messages, or credentials. |
| L8 | `place` entries are organic recommendations. Compensated venues are excluded and follow the [places and food guide](../01-passau-places-and-food-guide/requirements.md). |
| L9 | An entry reaches `main` only through a PR approved by a reviewer who is not its author. A later change to the entry needs a new review. |
| L10 | Entries past `reviewDueAt` are reported to maintainers and are not published as current. |
| L11 | English and German versions share a slug. A missing translation is visible to maintainers. |
| L12 | The PR names the facts a person checked. |
