import { readFixtures } from './audit/content.mjs';

const now = Date.now();
const soonMs = 30 * 24 * 60 * 60 * 1000;
const entries = readFixtures()
  .map(({ file, record }) => ({ file, record }))
  .filter(({ record }) => record.reviewDueAt);

if (!entries.length) {
  console.log('No entries with reviewDueAt found.');
  process.exit(0);
}

for (const { file, record } of entries) {
  const dueMs = Date.parse(record.reviewDueAt);
  const status = Number.isNaN(dueMs)
    ? 'INVALID'
    : dueMs <= now
      ? 'OVERDUE'
      : dueMs - now <= soonMs
        ? 'DUE_SOON'
        : 'CURRENT';
  console.log(`${status}\t${record.slug}\tverified=${record.lastVerifiedAt}\tdue=${record.reviewDueAt}\t(${file})`);
}
