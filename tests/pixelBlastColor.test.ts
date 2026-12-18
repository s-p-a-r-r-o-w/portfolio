import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp, hexToRgb } from '../src/utils/pixelBlastColor.ts';

test('hexToRgb converts dark and light terminal greens accurately', () => {
  const [rD, gD, bD] = hexToRgb('#00FF88');
  assert.equal(rD, 0);
  assert.equal(gD, 1);
  assert.ok(Math.abs(bD - 136 / 255) < 1e-6);

  const [rL, gL, bL] = hexToRgb('#007A42');
  assert.equal(rL, 0);
  assert.ok(Math.abs(gL - 122 / 255) < 1e-6);
  assert.ok(Math.abs(bL - 66 / 255) < 1e-6);
});

test('hexToRgb handles 3-digit shorthand and invalid input fallback', () => {
  assert.deepEqual(hexToRgb('#0f8'), [0, 1, 136 / 255]);
  assert.deepEqual(hexToRgb('not-a-hex'), [1, 1, 1]);
});

test('clamp bounds values within min and max', () => {
  assert.equal(clamp(-2, 0, 1), 0);
  assert.equal(clamp(2, 0, 1), 1);
  assert.equal(clamp(0.4, 0, 1), 0.4);
});
