---
name: guide-verification
description: Verify factual accuracy, official source links, freshness timestamps, and disclaimers for Passau bureaucracy guides and official contacts.
---

# Bureaucracy and contact verification workflow

1. Confirm every bureaucracy step, deadline, fee, opening-hour note, and office contact cites an official primary source (university, city of Passau, government agency, or public insurer).
2. Record UTC timestamps for `lastVerifiedAt` and `reviewDueAt` (with `reviewDueAt > lastVerifiedAt`). For volatile topics (visas, fees, semester deadlines), keep review windows short (e.g., 90 days or once per semester).
3. Ensure `officialDisclaimer: true` is present so the UI displays a clear informational (not legal or immigration advice) notice.
4. Preserve official German administrative terms (e.g., *Anmeldung*, *Aufenthaltstitel*, *Immatrikulationsbescheinigung*) alongside plain-English explanations.
5. Never invent personal staff emails or phone numbers; use official institutional desk URLs/contacts only.
6. In Git fixtures, always use reserved `https://*.example.invalid` URLs and synthetic details.
7. Run `npm run audit:content && npm run check:freshness`.
