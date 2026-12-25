# Data model

- `place`: `slug`, `locale` (`en` | `de`), `category` (`food` | `cafe` | `study` | `groceries` | `essentials` | `transit` | `housing-help`), `areaNote`, `hoursNote`, `title`, `priceTier` (`budget` | `moderate` | `higher`), `sponsored` (`false`), `websiteUrl`, `revision`, `approval` (`{ role: "guide-reviewer", revision }`), optional `media` (`{ credit, alt, rightsVerified }`).
- `sponsored-place`: `slug`, `locale` (`en` | `de`), `category`, `title`, `priceTier`, `sponsored` (`true`), `compensated` (`true`), `sponsor`, `disclosure` (`{ en: "Sponsored", de: "Gesponsert" }`), `terms`, `websiteUrl`, `startsAt`, `endsAt`, `revision`, `approval` (`{ role: "partnership-reviewer", revision }`).
- Invariants: unique `(locale, slug)`, `endsAt > startsAt` on sponsored entries, rights-verified media only.
