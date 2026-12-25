# Technical specification

Maintainer or contributor drafts update → `guide-reviewer` verifies against official primary source → approved exact revision is published through an explicit public projection. Drafts, submitter contacts, and reviewer notes remain behind server-side authorization.

Public reads expose only approved revisions with `officialSourceUrl`, `lastVerifiedAt`, `reviewDueAt`, `officialDisclaimer`, and institutional contact fields. Freshness status (`current`, `due-soon`, `overdue`) is computed consistently on list, detail, and search reads. On correction or withdrawal, caches and search indexes are invalidated.

Framework, authentication provider, durable store, and notification channel for upcoming `reviewDueAt` reminders are open decisions prior to implementation.
