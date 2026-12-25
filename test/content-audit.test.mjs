import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { auditContent, inspectFixture, readFixtures, visibleAt } from '../scripts/audit/content.mjs';
import { auditSkills } from '../scripts/audit/skills.mjs';

const fixtures = readFixtures();
const fixture = (kind) => fixtures.find(({ record }) => record.kind === kind).record;

test('validates all four synthetic Student Helper Guide fixtures', () => {
  assert.deepEqual(auditContent(fixtures), []);
});

test('validates project skills frontmatter and content', () => {
  assert.deepEqual(auditSkills(), []);
});

test('official guide denies missing disclaimer, invalid dates, or stale approval', () => {
  const guide = fixture('guide');
  assert.match(inspectFixture({ ...guide, officialDisclaimer: false }).join(), /officialDisclaimer/);
  assert.match(inspectFixture({ ...guide, reviewDueAt: guide.lastVerifiedAt }).join(), /ordered UTC/);
  assert.match(
    inspectFixture({ ...guide, approval: { role: 'partnership-reviewer', revision: guide.revision - 1 } }).join(),
    /correct reviewer role and exact approved revision/,
  );
});

test('private fields and unreviewed media are rejected from public fixtures', () => {
  const guide = fixture('guide');
  const problems = inspectFixture({
    ...guide,
    privateNotes: 'Synthetic private note',
    media: { ...guide.media, rightsVerified: false },
  }).join();
  assert.match(problems, /private fields/);
  assert.match(problems, /reviewed rights/);
});

test('sponsored venue requires partnership-reviewer, bilingual disclosure, and valid window', () => {
  const sponsored = fixture('sponsored-place');
  assert.match(inspectFixture({ ...sponsored, disclosure: { en: 'Pick', de: 'Tipp' } }).join(), /bilingual/);
  assert.match(inspectFixture({ ...sponsored, endsAt: sponsored.startsAt }).join(), /visibility window/);
  assert.match(inspectFixture({ ...sponsored, websiteUrl: 'https://real.example.com' }).join(), /\.invalid/);
});

test('sponsored preview opens at the start and closes at the end in UTC', () => {
  const venue = fixture('sponsored-place');
  const start = Date.parse(venue.startsAt);
  const end = Date.parse(venue.endsAt);
  assert.equal(visibleAt(venue, start - 1), false);
  assert.equal(visibleAt(venue, start), true);
  assert.equal(visibleAt(venue, end - 1), true);
  assert.equal(visibleAt(venue, end), false);
  assert.equal(visibleAt(fixture('place'), end), true);
});

test('duplicate locale and slug are reported', () => {
  assert.match(auditContent([...fixtures, { ...fixtures[0], file: 'fixtures/copy.json' }]).join(), /duplicate locale and slug/);
});

test('local push guard blocks main and accepts scoped branches', () => {
  const hook = fileURLToPath(new URL('../.githooks/pre-push', import.meta.url));
  for (const [remote, expected] of [['refs/heads/main', 1], ['refs/heads/feat/example', 0]]) {
    const run = spawnSync(hook, { input: `refs/heads/feat/example local ${remote} remote\n`, encoding: 'utf8' });
    assert.equal(run.status, expected);
  }
});
