import test from 'node:test';
import assert from 'node:assert/strict';
import { ELEMENTS, BY_NUMBER, CATEGORIES, POOLS, elementsInPool } from '../src/elements.js';

test('all 118 elements have unique identities, valid content and nonoverlapping positions', () => {
  assert.equal(ELEMENTS.length, 118);
  assert.equal(new Set(ELEMENTS.map(e => e.symbol)).size, 118);
  assert.equal(new Set(ELEMENTS.map(e => e.name)).size, 118);
  assert.equal(new Set(ELEMENTS.map(e => `${e.row}:${e.column}`)).size, 118);
  for (const [index, e] of ELEMENTS.entries()) {
    assert.equal(e.number, index + 1);
    assert.match(e.symbol, /^[A-Z][a-z]?$/);
    assert.ok(e.name && e.fact.length > 30 && e.source.startsWith('https://'));
    assert.equal(new URL(e.wikipedia).hostname, 'de.wikipedia.org');
    assert.ok(Object.hasOwn(CATEGORIES, e.category));
    assert.ok(e.period >= 1 && e.period <= 7 && e.column >= 2 && e.column <= 19);
    if (e.group === null) assert.ok(e.row === 10 || e.row === 11);
    else { assert.ok(e.group >= 1 && e.group <= 18); assert.equal(e.row, e.period + 1); }
  }
});
test('period lengths and representative groups are correct including detached rows', () => {
  assert.deepEqual(Array.from({ length: 7 }, (_, i) => ELEMENTS.filter(e => e.period === i + 1).length), [2, 8, 8, 18, 18, 32, 32]);
  for (const [number, group] of [[1, 1], [2, 18], [5, 13], [11, 1], [18, 18], [21, 3], [36, 18], [39, 3], [56, 2], [72, 4], [86, 18], [104, 4], [118, 18]]) assert.equal(BY_NUMBER.get(number).group, group);
  for (const e of ELEMENTS.filter(e => (e.number >= 57 && e.number <= 71) || (e.number >= 89 && e.number <= 103))) assert.equal(e.group, null);
  assert.equal(BY_NUMBER.get(8).name, 'Sauerstoff');
  assert.equal(BY_NUMBER.get(11).symbol, 'Na');
  assert.equal(BY_NUMBER.get(117).name, 'Tenness');
});
test('beginner and family pools are distinct selectable sets with enough distractors', () => {
  assert.equal(elementsInPool('first20').length, 20);
  assert.equal(elementsInPool('first36').length, 36);
  assert.equal(elementsInPool('all').length, 118);
  assert.deepEqual(elementsInPool('alkali').map(e => e.number), [3, 11, 19, 37, 55, 87]);
  assert.deepEqual(elementsInPool('alkaline').map(e => e.number), [4, 12, 20, 38, 56, 88]);
  assert.deepEqual(elementsInPool('halogen').map(e => e.number), [9, 17, 35, 53, 85, 117]);
  assert.deepEqual(elementsInPool('noble').map(e => e.number), [2, 10, 18, 36, 54, 86, 118]);
  assert.equal(elementsInPool('lanthanide').length, 15);
  assert.equal(elementsInPool('actinide').length, 15);
  for (const pool of POOLS) assert.ok(elementsInPool(pool.id).length >= 4);
  assert.throws(() => elementsInPool('missing'), RangeError);
});
