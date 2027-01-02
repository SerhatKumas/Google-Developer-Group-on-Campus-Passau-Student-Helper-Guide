# Data model

Metadata is stored as YAML frontmatter at the top of each Markdown file. The text below it is the entry itself.

| Field | Applies to | Rule |
| --- | --- | --- |
| `kind` | all | `guide`, `contact`, or `place` |
| `slug` | all | Lowercase kebab-case, matching the file name and shared by both languages |
| `locale` | all | `en` or `de`, matching the file name |
| `category` | all | One of the five library categories, matching the folder |
| `title`, `summary` | all | Plain-language text |
| `revision` | all | Positive integer, increased when an approved entry changes |
| `lastVerifiedAt`, `reviewDueAt` | all | UTC timestamps, with `reviewDueAt` later than `lastVerifiedAt` |
| `officialSourceUrls` | `guide`, `contact` | One or more official HTTPS URLs |
| `officialDisclaimer` | `guide`, `contact` | Always `true` |
| `officeName`, `publicDeskNote` | `contact` | Institutional details only |
| `placeType` | `place` | `food`, `cafe`, `study`, `groceries`, `essentials`, `transit`, or `housing-help` |
| `areaNote`, `priceTier` | `place` | Area, and `budget`, `moderate`, or `higher` |
| `websiteUrl` | `place` | The venue's HTTPS website |
| `sponsored` | `place` | Always `false` in the library |

## Example

This example is synthetic.

```yaml
kind: guide
slug: example-address-registration
locale: en
category: bureaucracy
title: Example address registration checklist
summary: Synthetic example of a library entry.
revision: 1
officialSourceUrls:
  - https://city.example.invalid/registration
officialDisclaimer: true
lastVerifiedAt: "2026-10-01T09:00:00Z"
reviewDueAt: "2026-12-30T09:00:00Z"
```

## Invariants and lifecycle

- `(locale, slug)` is unique across the library.
- Lifecycle: draft on a branch → reviewed PR → merged → due for review → updated or withdrawn.
- Approval is recorded by the PR review, not by a field the author can edit.
- `lastVerifiedAt` changes only when a person has rechecked the sources. Spelling or formatting edits do not change it.
- Visas, fees, and semester deadlines are reviewed within 90 days or once per semester. Other entries are reviewed at least once a year.

## Mapping to the website

The bureaucracy use case defines one `officialSourceUrl` per guide, while the library allows several. It also defines `category` as `bureaucracy` only, and `place` uses `category` for the value stored here as `placeType`. The mapping must be agreed before website integration.
