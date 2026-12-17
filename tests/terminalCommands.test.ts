import test from 'node:test';
import assert from 'node:assert/strict';
import { QUICK_PROMPTS, resolveTerminalCommand } from '../src/utils/terminalCommands.ts';

test('QUICK_PROMPTS exposes 4 deterministic hero chips', () => {
  assert.equal(QUICK_PROMPTS.length, 4);
  for (const prompt of QUICK_PROMPTS) {
    const out = resolveTerminalCommand(prompt);
    assert.ok(out.lines.length >= 2, `Expected rich answer for ${prompt}`);
  }
});

test('supports help, whoami, systems, experience, skills, certs, contact, and clear', () => {
  assert.ok(resolveTerminalCommand('help').lines.some((l) => l.includes('systems')));
  assert.ok(resolveTerminalCommand('whoami').lines.some((l) => l.includes('Saravanan')));
  assert.ok(resolveTerminalCommand('systems').lines.some((l) => l.includes('SiteLedger')));
  assert.ok(resolveTerminalCommand('experience').lines.some((l) => l.includes('PwC India')));
  assert.ok(resolveTerminalCommand('skills').lines.some((l) => l.includes('LangGraph')));
  assert.ok(resolveTerminalCommand('certs').lines.some((l) => l.includes('Claude Certified Architect')));
  assert.ok(resolveTerminalCommand('contact').lines.some((l) => l.includes('outlook.com')));
  assert.equal(resolveTerminalCommand('clear').isClear, true);
});

test('matches individual project names and returns projectId for drawer opening', () => {
  const siteledger = resolveTerminalCommand('how is SiteLedger built?');
  assert.equal(siteledger.projectId, 'siteledger');
  assert.ok(siteledger.lines.some((l) => l.includes('Append-Only')));

  const omni = resolveTerminalCommand('tell me about omnierrand');
  assert.equal(omni.projectId, 'omnierrand');

  const mcp = resolveTerminalCommand('mcp');
  assert.equal(mcp.projectId, 'kibana-mcp-server');
  assert.ok(mcp.lines.some((l) => l.includes('Kibana')));
});

test('supports multi-agent architecture and bridge queries', () => {
  const multiAgent = resolveTerminalCommand('show multi-agent architecture');
  assert.ok(multiAgent.lines.some((l) => l.includes('Multi-Agent Orchestration')));

  const bridge = resolveTerminalCommand('bridge');
  assert.ok(bridge.lines.some((l) => l.includes('Bridge Solutions Group')));
});

test('handles empty or unknown commands gracefully with help hint', () => {
  const unknown = resolveTerminalCommand('foobar-unknown');
  assert.ok(unknown.lines.some((l) => l.includes('help')));
});
