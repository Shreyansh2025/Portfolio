import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROFILE } from './profile.ts';
import { WORK_EXPERIENCE } from './experience.ts';
import { PROJECTS } from './projects.ts';
import { SYSTEM_ARCHITECTURES } from './architecture.ts';
import { EXPERTISE_AREAS } from './expertise.ts';
import { ACHIEVEMENTS, LEADERSHIP_ROLES, TECHNICAL_SKILLS } from './credentials.ts';
import { PURSUITS } from './pursuits.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

test('Portfolio data matches approved Phase 2 content selections', () => {
  assert.equal(PROFILE.links.twitter.url, 'https://x.com/Shreyansh_1_0');
  assert.equal(
    PROFILE.nowStatus,
    'Final-year B.Tech CSE (2027) · Seeking Backend & Software Engineering Roles · 300+ DSA in C++'
  );

  // Experience verification
  assert.equal(WORK_EXPERIENCE.length, 2);
  assert.equal(WORK_EXPERIENCE[0].period, 'July 2026 – Nov 2026');
  assert.equal(WORK_EXPERIENCE[0].role, 'Software Engineering Intern');

  // Projects verification (2 BONC cards + Second Brain + SafeHer, SIH Logsol excluded)
  assert.deepEqual(
    PROJECTS.map((p) => p.id),
    ['brochureiq', 'bonc-search-platform', 'second-brain', 'safeher']
  );

  const boncSearch = PROJECTS.find((p) => p.id === 'bonc-search-platform')!;
  assert.equal(boncSearch.githubUrl, undefined, 'Private BONC repos must not be linked');
  assert.equal(boncSearch.demoUrl, 'https://boncnetwork.com');

  const secondBrain = PROJECTS.find((p) => p.id === 'second-brain')!;
  assert.equal(secondBrain.githubUrl, 'https://github.com/Shreyansh2025/second-brain');

  const safeher = PROJECTS.find((p) => p.id === 'safeher')!;
  assert.ok(safeher.technologies.includes('MySQL'), 'SafeHer must list MySQL');
  assert.ok(safeher.technologies.includes('Expo'), 'SafeHer must list Expo');
  assert.ok(!safeher.technologies.includes('SQL Server'), 'SafeHer must not list SQL Server');

  // Architecture diagrams for both BONC systems
  assert.equal(SYSTEM_ARCHITECTURES.brochureiq.stages.length, 5);
  assert.equal(SYSTEM_ARCHITECTURES['bonc-search'].stages.length, 5);

  // Pursuits & Credentials verification
  assert.equal(PURSUITS.length, 4);
  assert.equal(ACHIEVEMENTS.length, 3);
  assert.equal(LEADERSHIP_ROLES.length, 2);
  assert.ok(TECHNICAL_SKILLS.some((cat) => cat.items.includes('MySQL')));
  assert.ok(TECHNICAL_SKILLS.some((cat) => cat.items.includes('Nginx')));
});

test('Public data and HTML contain no phone numbers, private metadata, or unverified claims', () => {
  const serialized = JSON.stringify({
    PROFILE,
    WORK_EXPERIENCE,
    PROJECTS,
    SYSTEM_ARCHITECTURES,
    EXPERTISE_AREAS,
    TECHNICAL_SKILLS,
    LEADERSHIP_ROLES,
    ACHIEVEMENTS,
    PURSUITS,
  });

  const indexHtml = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf-8');
  const combined = `${serialized}\n${indexHtml}`;

  const forbiddenPatterns: [string, RegExp][] = [
    ['phone number', /8871296211/],
    ['internal VPS IP 1', /77\.216\.146\.113/],
    ['internal VPS IP 2', /169\.58\.222\.81/],
    ['internal DB name', /RN_BoncNetwork_Prod/i],
    ['internal searchai schema', /searchai\./i],
    ['internal auth endpoint', /getUserDetail/i],
    ['private repo bonc-brochureiq', /github\.com\/Shreyansh2025\/bonc-brochureiq/i],
    ['private repo bonc_search_ai', /github\.com\/Shreyansh2025\/bonc_search_ai/i],
    ['private repo bonc_search_admin', /github\.com\/Shreyansh2025\/bonc_search_admin/i],
    ['GATE AIR rank', /\b9,?106\b/],
    ['GATE scorecard reg no', /CS26S43002045/i],
    ['unverified Sub-50ms claim', /sub-50ms/i],
    ['unverified Sub-second claim', /sub-second/i],
    ['unverified OpenCV claim', /\bOpenCV\b/i],
    ['unverified Redis claim', /\bRedis\b/i],
    ['unverified PostgreSQL claim', /\bPostgreSQL\b/i],
    ['unverified Prisma claim', /\bPrisma\b/i],
    ['inaccurate Wi-Fi/GSM claim', /Wi-Fi\/GSM/i],
    ['excluded SIH Logsol', /\bLogsol\b/i],
    ['excluded Hack2skill cert', /Hack2skill/i],
    ['excluded Hacktoberfest', /Hacktoberfest/i],
    ['unverified Cloud badge counts', /116 skill badges|400\+ hands-on/i],
  ];

  for (const [label, regex] of forbiddenPatterns) {
    assert.equal(regex.test(combined), false, `Forbidden content detected (${label})`);
  }
});

test('Public resume PDF asset exists in public/', () => {
  const pdfPath = path.join(repoRoot, 'public', PROFILE.resumePdfFilename);
  assert.equal(fs.existsSync(pdfPath), true, 'Expected resume PDF in public/');
  assert.ok(fs.statSync(pdfPath).size > 10_000, 'Resume PDF should be non-empty');
});
