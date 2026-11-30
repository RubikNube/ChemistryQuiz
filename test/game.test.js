import test from 'node:test';
import assert from 'node:assert/strict';
import { POOLS, elementsInPool } from '../src/elements.js';
import { TOPICS, createGame, createPractice, currentQuestion, answerGame, advanceGame, score, allowedCounts, questionText } from '../src/game.js';

const fixed = () => .37;
test('every pool/topic combination produces distinct targets and valid distractors', () => {
  for (const pool of POOLS) for (const topic of Object.keys(TOPICS)) {
    const eligible = elementsInPool(pool.id), numbers = eligible.map(e => e.number);
    const game = createGame(topic, pool.id, eligible.length, fixed);
    assert.equal(new Set(game.questions.map(q => q.number)).size, eligible.length);
    for (const q of game.questions) {
      assert.ok(numbers.includes(q.number)); assert.ok(questionText(q).includes(eligible.find(e => e.number === q.number).name));
      if (topic === 'find') assert.deepEqual(q.options, []);
      else {
        assert.equal(q.options.length, 4); assert.equal(new Set(q.options).size, 4);
        assert.equal(q.options.filter(n => n === q.number).length, 1);
        assert.ok(q.options.every(n => numbers.includes(n)));
      }
    }
  }
});
test('valid counts, invalid modes and randomised positions', () => {
  assert.deepEqual(allowedCounts(6), [5, 6]); assert.deepEqual(allowedCounts(20), [5, 10, 15, 20]);
  assert.throws(() => createGame('symbol', 'first20', 1), RangeError);
  assert.throws(() => createGame('bad', 'all', 10), RangeError);
  const positions = new Set();
  let seed = 42;
  const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 2 ** 32);
  for (let i = 0; i < 50; i++) { const q = createGame('symbol', 'all', 5, random).questions[0]; positions.add(q.options.indexOf(q.number)); }
  assert.equal(positions.size, 4);
});
test('only the first valid answer counts; advancement requires an answer and finishes once', () => {
  const game = createGame('find', 'first20', 5, fixed);
  assert.equal(advanceGame(game), false);
  assert.equal(answerGame(game, 118), null);
  assert.equal(answerGame(game, -1), null);
  for (let i = 0; i < 5; i++) {
    const q = currentQuestion(game);
    const answer = answerGame(game, q.number); assert.equal(answer.correct, true);
    assert.equal(answerGame(game, q.number), null);
    assert.equal(advanceGame(game), true);
  }
  assert.equal(game.finished, true); assert.equal(score(game), 5); assert.equal(currentQuestion(game), null);
  assert.equal(advanceGame(game), false); assert.equal(answerGame(game, 1), null);
});
test('multiple choice rejects values outside the displayed choices', () => {
  const game = createGame('number', 'first20', 5, fixed);
  const q = currentQuestion(game), invalid = elementsInPool('first20').find(e => !q.options.includes(e.number));
  assert.equal(answerGame(game, invalid.number), null);
  const wrong = q.options.find(n => n !== q.number);
  assert.equal(answerGame(game, wrong).correct, false); assert.equal(score(game), 0);
});
test('practice supports one mistake, mixed topics and the full original retry set', () => {
  const refs = [{ topic: 'symbol', number: 8 }, { topic: 'number', number: 8 }];
  const game = createPractice(refs, 'first20', fixed);
  assert.equal(game.practice, true); assert.equal(game.questions.length, 2);
  const retry = createPractice(game.questions, game.pool, fixed);
  assert.deepEqual(retry.questions.map(q => `${q.topic}:${q.number}`).sort(), ['number:8', 'symbol:8']);
  assert.equal(createPractice(refs.slice(0, 1)).questions.length, 1);
  assert.throws(() => createPractice([]), RangeError);
  assert.throws(() => createPractice([refs[0], refs[0]]), RangeError);
});
