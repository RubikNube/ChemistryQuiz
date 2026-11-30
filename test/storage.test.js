import test from 'node:test';
import assert from 'node:assert/strict';
import { createLearningStore, REVIEW_INTERVALS, DAY } from '../src/storage.js';
import { createGame, createPractice, answerGame, advanceGame, currentQuestion } from '../src/game.js';

function memory(initial = {}) {
  const data = new Map(Object.entries(initial));
  return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), data };
}
const answer = (correct, topic = 'symbol', number = 8) => ({ topic, number, correct });
function complete(game) {
  while (!game.finished) { answerGame(game, currentQuestion(game).number); advanceGame(game); } return game;
}
test('records answers immediately, deduplicates events, separates topics and survives reload', () => {
  const storage = memory(), store = createLearningStore(() => storage);
  const first = answer(false); store.recordAnswer(first); store.recordAnswer(first);
  store.recordAnswer(answer(true, 'number')); store.recordAnswer(answer(true), true);
  assert.equal(store.summary().attempts, 3); assert.equal(store.summary().correct, 2);
  assert.equal(store.summary().practice, 1); assert.equal(store.summary().covered, 2);
  assert.equal(store.mistakes[0].streak, 1);
  const reloaded = createLearningStore(() => storage);
  assert.equal(reloaded.summary().attempts, 3); assert.equal(reloaded.openCount, 1);
  assert.equal(reloaded.summary({ topic: 'number', pool: 'first20' }).attempts, 1);
  assert.equal(reloaded.summary({ pool: 'noble' }).attempts, 0);
});
test('two correct answers schedule reviews; early answers do not shift dates; all seven reviews graduate', () => {
  let now = 1000000; const store = createLearningStore(() => memory(), () => now);
  store.recordAnswer(answer(false)); store.recordAnswer(answer(true)); store.recordAnswer(answer(true));
  assert.equal(store.openCount, 0); assert.equal(store.mistakes[0].dueAt, now + DAY);
  const due = store.mistakes[0].dueAt;
  store.recordAnswer(answer(true)); assert.equal(store.mistakes[0].dueAt, due);
  for (let i = 0; i < REVIEW_INTERVALS.length; i++) {
    now = store.mistakes[0].dueAt;
    assert.equal(store.dueCount, 1); assert.equal(store.selectReviews().length, 1);
    store.recordAnswer(answer(true));
    if (i < REVIEW_INTERVALS.length - 1) {
      assert.equal(store.mistakes[0].stage, i + 1);
      assert.equal(store.mistakes[0].dueAt, now + REVIEW_INTERVALS[i + 1] * DAY);
    }
  }
  assert.equal(store.mistakes.length, 0); assert.equal(store.nextDueAt, null);
  assert.equal(store.summary().covered, 1);
});
test('wrong answers reset both correction streak and scheduled reviews; late reviews start from actual answer', () => {
  let now = 1000000; const store = createLearningStore(() => memory(), () => now);
  store.recordAnswer(answer(false)); store.recordAnswer(answer(true)); store.recordAnswer(answer(false));
  assert.equal(store.mistakes[0].streak, 0);
  store.recordAnswer(answer(true)); store.recordAnswer(answer(true));
  now += 5 * DAY; store.recordAnswer(answer(true));
  assert.equal(store.mistakes[0].dueAt, now + 3 * DAY);
  store.recordAnswer(answer(false)); assert.equal(store.mistakes[0].status, 'correction');
  assert.equal(store.mistakes[0].streak, 0); assert.equal(store.nextDueAt, null);
});
test('review selection prioritises new mistakes then partial corrections then overdue dates, max ten', () => {
  const entries = [
    { topic: 'find', number: 1, status: 'correction', streak: 1 },
    { topic: 'number', number: 2, status: 'correction', streak: 0 },
    { topic: 'symbol', number: 3, status: 'review', stage: 0, dueAt: 100 },
    { topic: 'symbol', number: 4, status: 'review', stage: 0, dueAt: 50 },
    { topic: 'symbol', number: 5, status: 'review', stage: 0, dueAt: 9000 },
  ];
  const storage = memory({ 'chemistryQuiz:mistakes': JSON.stringify({ version: 1, entries }) });
  const store = createLearningStore(() => storage, () => 1000);
  assert.deepEqual(store.selectReviews(() => .5).map(q => q.number), [2, 1, 4, 3]);
  assert.equal(store.nextDueAt, 50);
  for (let number = 10; number < 30; number++) store.recordAnswer(answer(false, 'find', number));
  assert.equal(store.selectReviews().length, 10);
});
test('only completed normal rounds earn records; resets leave progress and mistakes intact', () => {
  const storage = memory(), store = createLearningStore(() => storage);
  const game = createGame('find', 'first20', 5);
  assert.equal(store.recordRound(game), null); assert.equal(store.best('find', 'first20', 5), null);
  complete(game); assert.match(store.recordRound(game), /erster/);
  assert.equal(store.recordRound(game), null); assert.equal(store.best('find', 'first20', 5), 5);
  assert.equal(store.summary().rounds.length, 1);
  const practice = complete(createPractice([{ topic: 'find', number: 1 }]));
  assert.equal(store.recordRound(practice), null); assert.equal(store.summary().rounds.length, 2);
  store.recordAnswer(answer(false));
  assert.equal(store.resetRecords('find', 'first20', 5), true);
  assert.equal(store.best('find', 'first20', 5), null); assert.equal(store.openCount, 1);
  assert.equal(store.summary().attempts, 1);
  assert.equal(createLearningStore(() => storage).best('find', 'first20', 5), null);
});
test('corrupt JSON, malformed individual entries and unknown versions are ignored', () => {
  const storage = memory({
    'chemistryQuiz:progress': JSON.stringify({ version: 1, entries: { 'symbol:8': { attempts: 2, correct: 1, practice: 0 }, 'symbol:9': { attempts: 1, correct: 8, practice: 0 }, 'bad:8': {} }, events: [null, { topic: 'number', number: 118, correct: true, practice: false, at: 2 }], rounds: [null] }),
    'chemistryQuiz:mistakes': JSON.stringify({ version: 1, entries: [null, { topic: 'bad', number: 8 }, { topic: 'find', number: 2, status: 'review', stage: 8, dueAt: 5 }] }),
    'chemistryQuiz:records': '{broken',
  });
  const store = createLearningStore(() => storage);
  assert.equal(store.summary().attempts, 2); assert.equal(store.mistakes.length, 0);
  assert.equal(store.persistent, true);
  storage.setItem('chemistryQuiz:progress', JSON.stringify({ version: 99, entries: { 'symbol:8': { attempts: 2, correct: 1, practice: 0 } } }));
  assert.equal(createLearningStore(() => storage).summary().attempts, 0);
});
test('denied and quota-limited storage keep the current session usable', () => {
  const denied = createLearningStore(() => { throw Error('denied'); });
  denied.recordAnswer(answer(false)); assert.equal(denied.persistent, false); assert.equal(denied.openCount, 1);
  const quota = createLearningStore(() => ({ getItem: () => null, setItem: () => { throw Error('quota'); } }));
  quota.recordAnswer(answer(false)); assert.equal(quota.persistent, false); assert.equal(quota.summary().attempts, 1);
});
test('failed persistent record reset preserves the record', () => {
  const storage = memory(); const store = createLearningStore(() => storage);
  store.recordRound(complete(createGame('symbol', 'first20', 5)));
  storage.setItem = () => { throw Error('denied'); };
  assert.equal(store.resetRecords('symbol', 'first20', 5), false);
  assert.equal(store.best('symbol', 'first20', 5), 5);
  assert.equal(store.resetRecords('symbol', 'first20', 5), false, 'retrying a failed reset must not silently erase the in-memory record');
  assert.equal(store.best('symbol', 'first20', 5), 5);
});
test('history is bounded at 100 answers and rounds; coverage and totals remain', () => {
  const store = createLearningStore(() => memory());
  for (let i = 0; i < 110; i++) store.recordAnswer(answer(i >= 10));
  const summary = store.summary();
  assert.equal(summary.attempts, 110); assert.equal(summary.recentAttempts, 100); assert.equal(summary.recentCorrect, 100);
  for (let i = 0; i < 110; i++) store.recordRound(complete(createGame('find', 'first20', 5)));
  assert.equal(store.summary().rounds.length, 20);
});
