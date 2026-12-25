import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const skillsDir = '.agents/skills';

export function auditSkills() {
  if (!existsSync(skillsDir)) return [`${skillsDir} is missing`];
  const problems = [];
  const entries = readdirSync(skillsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory());
  if (!entries.length) return [`${skillsDir} contains no skills`];
  for (const entry of entries) {
    const skillPath = join(skillsDir, entry.name, 'SKILL.md');
    if (!existsSync(skillPath)) {
      problems.push(`${skillPath} is missing`);
      continue;
    }
    const content = readFileSync(skillPath, 'utf8');
    const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) {
      problems.push(`${skillPath} needs YAML frontmatter with name and description`);
      continue;
    }
    const [, frontmatter, body] = match;
    if (!/^name:\s*\S+/m.test(frontmatter)) problems.push(`${skillPath} frontmatter missing name`);
    if (!/^description:\s*\S+/m.test(frontmatter)) problems.push(`${skillPath} frontmatter missing description`);
    if (!body.trim()) problems.push(`${skillPath} body is empty`);
  }
  return problems;
}
