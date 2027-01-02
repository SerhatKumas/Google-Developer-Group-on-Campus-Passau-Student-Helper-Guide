# API and integration contracts

This use case adds no HTTP API. The contract is the file layout and metadata.

| Operation | Actor | Input | Result | Failure |
| --- | --- | --- | --- | --- |
| Add or update an entry | Contributor | Markdown file on a scoped branch | PR ready for review | Invalid metadata or a missing source blocks approval |
| Approve an entry | Category reviewer | Exact PR revision and its sources | Entry may be merged | Self-approval is not accepted, and new commits need another review |
| Validate the library | Contributor or CI | Files under `content/library/` | List of problems by file | Any problem returns a non-zero exit code |
| Check freshness | Maintainer | Verification dates | Current, due-soon, and overdue entries | Invalid dates are reported as errors |
| Withdraw an entry | Maintainer | PR with a reason | Entry and index link are removed | Broken internal links block the PR |

Validation and freshness checks are read-only and can be repeated safely. They do not contact external websites by default, so an outage elsewhere cannot fail CI.

The future website uses the public contracts in the [bureaucracy guide](../../bureaucracy-and-contacts/01-bureaucracy-guide-and-contacts/api.md). It must not expose raw files, PR discussions, or contributor details through those endpoints.
