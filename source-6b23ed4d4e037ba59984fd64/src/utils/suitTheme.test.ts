import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextSuitMode, getSuitTheme, TOP_TELEMETRY_METRICS } from './suitTheme';

test('Iron Spider theme uses the warm crimson, ember and solar palette', () => {
  const theme = getSuitTheme('iron-spider');
  assert.equal(theme.primary, '#EF4444');
  assert.equal(theme.secondary, '#F97316');
  assert.equal(theme.accent, '#FACC15');
  assert.equal(theme.coreReactorHex, 0xfacc15);
});

test('Mark LXXXV theme keeps the same three warm colors in an alternate order', () => {
  const theme = getSuitTheme('mark-lxxxv');
  assert.equal(theme.primary, '#F97316');
  assert.equal(theme.secondary, '#FACC15');
  assert.equal(theme.accent, '#EF4444');
});

test('getNextSuitMode toggles cleanly between Iron Spider and Mark LXXXV', () => {
  assert.equal(getNextSuitMode('iron-spider'), 'mark-lxxxv');
  assert.equal(getNextSuitMode('mark-lxxxv'), 'iron-spider');
});

test('Top telemetry metrics include both Web-Fluid and Arc Reactor telemetry', () => {
  const labels = TOP_TELEMETRY_METRICS.map((m) => `${m.label}: ${m.value}`);
  assert.ok(labels.includes('J.A.R.V.I.S. OS: ONLINE'));
  assert.ok(labels.includes('WEB-FLUID: 98%'));
  assert.ok(labels.includes('ARC REACTOR: 98%'));
  assert.ok(labels.includes('TRACKING EVENTS: 300+'));
  assert.ok(labels.includes('REACT COMPONENTS: 50+'));
  assert.ok(labels.includes('POWER BI DASHBOARDS: 15+'));
  assert.ok(labels.includes('ADOBE ANALYTICS: LEARNING'));
});
