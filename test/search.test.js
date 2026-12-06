import test from 'node:test';
import assert from 'node:assert/strict';
import { searchElements } from '../src/search.js';

test('search finds names, partial names and symbols regardless of case or whitespace', () => {
  assert.equal(searchElements('  eISEN  ')[0].number, 26);
  assert.equal(searchElements(' fE ')[0].number, 26);
  assert.deepEqual(searchElements('stoff').map(e => e.name), ['Wasserstoff', 'Kohlenstoff', 'Stickstoff', 'Sauerstoff']);
  assert.equal(searchElements('molybdan')[0].number, 42);
});

test('exact symbols rank above partial name matches', () => {
  assert.equal(searchElements('s')[0].name, 'Schwefel');
  assert.equal(searchElements('n')[0].name, 'Stickstoff');
});

test('atomic numbers match exactly throughout the periodic table', () => {
  for (const number of [1, 26, 118]) assert.deepEqual(searchElements(String(number)).map(e => e.number), [number]);
  for (const query of ['0', '119', '-1', '26.5', 'unknown', '', '   ']) assert.deepEqual(searchElements(query), []);
});
