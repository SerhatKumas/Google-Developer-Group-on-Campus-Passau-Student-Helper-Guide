import { mkdirSync, writeFileSync } from 'node:fs';
import { auditContent, readFixtures, visibleAt } from './audit/content.mjs';

const fixtures = readFixtures();
const problems = auditContent(fixtures);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const now = Date.now();
const entries = fixtures.filter(({ record }) => visibleAt(record, now)).map(({ record }) => {
  const { kind, slug, locale, category, title, lastVerifiedAt, reviewDueAt, officialDisclaimer, officialSourceUrl,
    sponsor, disclosure, terms, startsAt, endsAt } = record;
  return { kind, slug, locale, category, title, lastVerifiedAt, reviewDueAt, officialDisclaimer, officialSourceUrl,
    sponsor, disclosure, terms, startsAt, endsAt };
});
mkdirSync('dist', { recursive: true });
writeFileSync('dist/demo-preview-index.json', `${JSON.stringify({ synthetic: true, entries }, null, 2)}\n`);
console.log(`Built synthetic preview index (${entries.length} entries)`);
