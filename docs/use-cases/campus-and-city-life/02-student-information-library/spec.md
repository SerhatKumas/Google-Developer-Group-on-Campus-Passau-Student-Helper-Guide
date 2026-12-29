# Technical specification

## Workflow

1. A contributor picks a topic from the [task list](tasks.md) and creates a scoped branch.
2. The contributor reads the primary source, drafts the entry in original wording, and records the date of the check.
3. The PR lists sources, checked facts, and open questions.
4. The category reviewer compares the exact revision with its sources, then approves it or requests changes.
5. After merging, the entry is available to the future website. Website publication remains a separate approval.

## Proposed structure

```text
content/library/
  README.md
  _templates/
    guide.md
    contact.md
    place.md
  university/
  bureaucracy/
  food-and-cafes/
  living-in-passau/
  life-in-germany/
```

Files are named `<slug>.<locale>.md`, for example `bureaucracy/address-registration.en.md`. `README.md` is the library index.

## Source rules

| Information | Accepted source |
| --- | --- |
| University and departments | University of Passau pages and official program or examination documents |
| City and government procedures | City of Passau, responsible Bavarian or federal authority |
| Health insurance, broadcasting fee, transit, student services | The responsible institution or operator |
| Restaurants, cafés, shops | The venue's own website for facts, and a contributor's first-hand note for a recommendation |
| Existing student guides | Topic discovery only, never the sole source of an official fact |

## Trust and storage boundaries

Git holds only information that is suitable for the public. Unreviewed student tips, contributor contact details, and moderation notes stay in restricted storage. Review happens on the PR, so an entry must never state that it has been approved.

Merging does not publish an entry. The future website reads the library through a server-side service that returns explicit public fields and applies approval and freshness checks.

## Tooling

The current content audit and freshness checker read JSON fixtures only, and the lint script does not check links under `content/`. Library validation is added after this specification is approved. Until it exists, reviewers check metadata by hand.

The website framework, hosting, and search are outside this use case.
