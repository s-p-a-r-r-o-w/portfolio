import test from 'node:test';
import assert from 'node:assert/strict';
import {
  profile,
  proofStats,
  capabilities,
  skillCategories,
  experience,
  projects,
  certifications,
} from '../src/data.ts';

test('profile and proofStats match Dec 2026 resume positioning', () => {
  assert.equal(profile.name, 'Saravanan Vallimanalan');
  assert.equal(profile.resumeUrl, '/Saravanan_Vallimanalan_Resume.pdf');
  assert.ok(!profile.roles.includes('Frontend Vibe Coder'));
  assert.equal(proofStats.length, 4);
});

test('capabilities and projects enforce completed private-repo constraints', () => {
  assert.equal(capabilities.length, 4);
  assert.equal(projects.length, 4);
  const expectedTitles = ['OmniErrand', 'SiteLedger', 'PileUp Street ACE', 'Kibana MCP Server'];
  for (const name of expectedTitles) {
    assert.ok(projects.some((p) => p.title.includes(name)), `Missing project: ${name}`);
  }
  for (const p of projects) {
    assert.equal(p.githubUrl, undefined, `Private repo must not expose githubUrl: ${p.title}`);
    assert.ok(p.architectureFlow.length >= 3);
    assert.ok(p.engineeringHighlights.length >= 2);
  }
});

test('skills audit excludes unverified tools and includes proven stack', () => {
  const allSkills = skillCategories.flatMap((c) => c.skills.map((s) => s.title));
  for (const forbidden of ['Terraform', 'Rancher', 'Podman', 'Google ADK', 'DeepEval', 'MongoDB']) {
    assert.ok(!allSkills.includes(forbidden), `Forbidden unverified skill present: ${forbidden}`);
  }
  for (const required of ['LangGraph', 'FastMCP', 'FastAPI', 'SQLAlchemy', 'Alembic', 'Capacitor', 'WebSockets', 'Azure Entra ID']) {
    assert.ok(allSkills.includes(required), `Missing verified skill: ${required}`);
  }
});

test('experience matches confirmed employers and periods', () => {
  assert.equal(experience.length, 3);
  assert.equal(experience[0].company, 'PwC India');
  assert.equal(experience[0].period, 'Dec 2025 – Present');
  assert.equal(experience[1].company, 'Pivotree Solutions India Pvt. Ltd.');
  assert.equal(experience[1].period, 'Mar 2022 – Dec 2025');
  assert.equal(experience[2].company, 'Bridge Solutions Group');
  assert.equal(experience[2].period, 'Sep 2021 – Mar 2022');
});

test('certifications include all 7 verified HTTPS credentials', () => {
  assert.equal(certifications.length, 7);
  for (const c of certifications) {
    assert.ok(c.credentialUrl.startsWith('https://'), `Invalid URL for ${c.title}`);
  }
});
