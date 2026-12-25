import { filesUnder, isObject, readJson } from './files.mjs';

const kinds = ['guide', 'contact', 'place', 'sponsored-place'];
const common = ['synthetic', 'kind', 'slug', 'locale', 'category', 'title', 'revision', 'approval', 'media'];
const verifiedFields = ['officialSourceUrl', 'officialDisclaimer', 'lastVerifiedAt', 'reviewDueAt'];
const placeFields = ['priceTier', 'websiteUrl', 'sponsored'];
const sponsoredFields = ['compensated', 'sponsor', 'disclosure', 'terms', 'startsAt', 'endsAt'];
const present = (value) => typeof value === 'string' && value.trim() !== '';

function onlyKeys(record, keys) {
  return isObject(record) && Object.keys(record).every((key) => keys.includes(key));
}

function timestamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value)) return NaN;
  const milliseconds = Date.parse(value);
  return Number.isFinite(milliseconds) && new Date(milliseconds).toISOString() === value.replace(/Z$/, '.000Z')
    ? milliseconds : NaN;
}

function syntheticUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname.endsWith('.invalid') && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function inspectFixture(record) {
  if (!isObject(record) || !kinds.includes(record.kind)) return ['Unknown guide fixture kind'];
  const problems = [];
  const isOfficial = record.kind === 'guide' || record.kind === 'contact';
  const isSponsored = record.kind === 'sponsored-place';

  const allowed = [
    ...common,
    ...(record.kind === 'guide' ? verifiedFields : []),
    ...(record.kind === 'contact' ? [...verifiedFields, 'officeName', 'publicDeskNote'] : []),
    ...(record.kind === 'place' ? placeFields : []),
    ...(isSponsored ? [...placeFields, ...sponsoredFields] : []),
  ];
  if (!onlyKeys(record, allowed)) problems.push('Unexpected or private fields in the public fixture');
  if (record.synthetic !== true || typeof record.slug !== 'string' || !/^example-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) {
    problems.push('Public fixtures must be synthetic with an example slug');
  }
  if (!['en', 'de'].includes(record.locale) || !present(record.title) || !present(record.category)) {
    problems.push('A supported locale, category, and title are required');
  }
  const role = isSponsored ? 'partnership-reviewer' : 'guide-reviewer';
  if (!Number.isSafeInteger(record.revision) || record.revision < 1 ||
      !onlyKeys(record.approval, ['role', 'revision']) || record.approval.revision !== record.revision || record.approval.role !== role) {
    problems.push('Fixture requires the correct reviewer role and exact approved revision');
  }
  if (record.media !== undefined && (!onlyKeys(record.media, ['credit', 'alt', 'rightsVerified']) ||
      !present(record.media.credit) || !present(record.media.alt) || record.media.rightsVerified !== true)) {
    problems.push('Illustrative media requires a credit, alt text, and reviewed rights');
  }

  if (isOfficial) {
    if (!syntheticUrl(record.officialSourceUrl)) problems.push('Official entry requires an HTTPS .invalid source URL without credentials');
    if (record.officialDisclaimer !== true) problems.push('Official entry requires officialDisclaimer: true');
    if (!(timestamp(record.reviewDueAt) > timestamp(record.lastVerifiedAt))) {
      problems.push('Official entry requires ordered UTC lastVerifiedAt and reviewDueAt timestamps');
    }
    if (record.kind === 'contact' && (!present(record.officeName) || !present(record.publicDeskNote))) {
      problems.push('Contact fixture requires an institutional officeName and publicDeskNote');
    }
    return problems;
  }

  if (!['budget', 'moderate', 'higher'].includes(record.priceTier)) {
    problems.push('Place fixture requires a supported priceTier');
  }
  if (!syntheticUrl(record.websiteUrl)) {
    problems.push('Place fixture requires an HTTPS .invalid websiteUrl without credentials');
  }
  if (record.kind === 'place') {
    if (record.sponsored !== false) problems.push('Organic place fixture must set sponsored: false');
    return problems;
  }

  if (record.sponsored !== true || record.compensated !== true) {
    problems.push('Sponsored venue fixture must set sponsored: true and compensated: true');
  }
  if (!onlyKeys(record.disclosure, ['en', 'de']) || record.disclosure.en !== 'Sponsored' || record.disclosure.de !== 'Gesponsert') {
    problems.push('Sponsored venue fixture requires bilingual Sponsored / Gesponsert disclosure');
  }
  if (!present(record.sponsor) || !present(record.terms)) {
    problems.push('Sponsored venue fixture requires a sponsor and terms');
  }
  if (!(timestamp(record.endsAt) > timestamp(record.startsAt))) {
    problems.push('Sponsored venue fixture requires an ordered UTC visibility window');
  }
  return problems;
}

export function visibleAt(record, now) {
  return record.kind !== 'sponsored-place' ||
    (timestamp(record.startsAt) <= now && now < timestamp(record.endsAt));
}

export function readFixtures() {
  return filesUnder('fixtures').filter((file) => file.endsWith('.json')).sort().map((file) => ({ file, record: readJson(file) }));
}

export function auditContent(fixtures = readFixtures()) {
  const problems = [];
  const slugs = new Set();
  const found = new Set();
  for (const { file, record } of fixtures) {
    problems.push(...inspectFixture(record).map((problem) => `${file}: ${problem}`));
    const key = `${record?.locale}/${record?.slug}`;
    if (slugs.has(key)) problems.push(`${file}: duplicate locale and slug`);
    slugs.add(key);
    found.add(record?.kind);
  }
  for (const kind of kinds) if (!found.has(kind)) problems.push(`Missing synthetic ${kind} fixture`);
  return problems;
}
