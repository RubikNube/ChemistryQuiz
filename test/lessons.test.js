import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { LESSONS, LESSON_BY_ID, LESSON_QUESTIONS } from '../src/lessons.js';
import { DIAGRAMS } from '../src/lesson-view.js';
import { createLessonGame, createPractice, currentQuestion, answerGame, advanceGame, score } from '../src/game.js';
import { questionRef, questionKey, refFromKey, validQuestion, correctOption, answerFeedback } from '../src/questions.js';
import { createLearningStore, DAY, REVIEW_INTERVALS } from '../src/storage.js';

const fixed = () => .37;
const memory = (initial = {}) => {
  const data = new Map(Object.entries(initial));
  return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), data };
};
const lessonAnswer = (correct = false) => ({ kind: 'lesson', questionId: 'bausteine-element', correct });
function finish(game, store) {
  while (!game.finished) {
    const answer = answerGame(game, correctOption(currentQuestion(game)));
    store?.recordAnswer(answer, game.practice); advanceGame(game);
  }
  return game;
}

test('lesson content has stable unique references, valid diagrams and explained answer choices', async () => {
  assert.equal(LESSONS.length, 6);
  assert.equal(LESSON_BY_ID.size, 6);
  assert.equal(LESSON_QUESTIONS.size, 18);
  for (const lesson of LESSONS) {
    assert.match(lesson.id, /^[a-z-]+$/);
    assert.equal(lesson.sections.length, 3);
    assert.equal(lesson.questions.length, 3);
    assert.ok(lesson.goals.length >= 2 && lesson.more && lesson.sources.length);
    for (const source of lesson.sources) assert.equal(new URL(source.url).protocol, 'https:');
    for (const section of lesson.sections) {
      assert.ok(section.title && section.paragraphs.length >= 2);
      if (section.diagram) {
        assert.ok(DIAGRAMS[section.diagram]);
        const svg = await readFile(`src/diagrams/${section.diagram}.svg`, 'utf8');
        assert.match(svg, /<title/); assert.match(svg, /<desc/); assert.doesNotMatch(svg, /https?:\/\/(?!www.w3.org)/);
      }
    }
    for (const q of lesson.questions) {
      assert.match(q.id, /^[a-z0-9-]+$/);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options.map(o => o.id)).size, 4);
      assert.equal(new Set(q.options.map(o => o.text)).size, 4);
      assert.equal(q.options.filter(o => o.id === q.correct).length, 1);
      assert.ok(q.options.every(o => o.explanation.length > 20));
      const ref = { kind: 'lesson', questionId: q.id };
      assert.deepEqual(refFromKey(questionKey(ref)), ref);
      assert.equal(LESSON_QUESTIONS.get(q.id).lessonId, lesson.id);
      assert.ok(lesson.sections[LESSON_QUESTIONS.get(q.id).sectionIndex]);
    }
  }
  assert.equal(LESSON_QUESTIONS.get('luft-compound').sectionIndex, 2);
  assert.equal(LESSON_QUESTIONS.get('luft-nitrogen').sectionIndex, 0);
  assert.equal(validQuestion({ kind: 'lesson', questionId: 'deleted' }), false);
  assert.equal(validQuestion({ kind: 'unknown', topic: 'symbol', number: 8 }), false);
  assert.equal(refFromKey('lesson:bausteine-element:extra'), null);
});

test('lesson checks count once, reject invalid choices, explain wrong answers and retry in mixed practice', () => {
  const game = createLessonGame('bausteine', fixed);
  assert.equal(advanceGame(game), false);
  assert.equal(answerGame(game, 'invalid'), null);
  assert.equal(answerGame(game, 0), null, 'lesson option identities are strings');
  const q = currentQuestion(game), wrong = q.options.find(id => id !== correctOption(q));
  const answer = answerGame(game, wrong);
  assert.equal(answer.correct, false);
  assert.match(answerFeedback(q, answer), /Richtig ist:/);
  assert.equal(answerGame(game, correctOption(q)), null);
  advanceGame(game); finish(game);
  assert.equal(score(game), 2);
  assert.equal(advanceGame(game), false);
  const refs = [questionRef(answer), { kind: 'element', topic: 'symbol', number: 8 }];
  const practice = createPractice(refs, 'all', fixed);
  assert.equal(practice.questions.length, 2);
  assert.deepEqual(new Set(practice.questions.map(q => q.kind)), new Set(['element', 'lesson']));
  finish(practice); assert.equal(score(practice), 2);
  assert.equal(createPractice([refs[0]]).questions.length, 1);
  assert.throws(() => createPractice([refs[0], refs[0]]), RangeError);
  assert.throws(() => createLessonGame('unknown'), RangeError);
});

test('unified mistakes share prioritisation and the complete seven-stage repetition schedule', () => {
  let now = 1000000;
  const storage = memory(), store = createLearningStore(() => storage, () => now);
  store.recordAnswer(lessonAnswer(false));
  store.recordAnswer({ topic: 'symbol', number: 8, correct: false });
  assert.equal(store.openCount, 2);
  assert.equal(new Set(store.selectReviews(fixed).map(q => q.kind)).size, 2);
  const first = lessonAnswer(true); store.recordAnswer(first, true); store.recordAnswer(first, true);
  assert.equal(store.summary({ kind: 'lesson' }).attempts, 2, 'same answer object cannot be recorded twice');
  assert.equal(store.selectReviews(fixed)[0].kind, 'element', 'uncorrected mistakes precede partial corrections');
  store.recordAnswer(lessonAnswer(true), true);
  assert.equal(store.mistakes.find(q => q.kind === 'lesson').dueAt, now + DAY);
  store.recordAnswer(lessonAnswer(true));
  assert.equal(store.mistakes.find(q => q.kind === 'lesson').dueAt, now + DAY, 'early answer preserves deadline');
  for (const interval of REVIEW_INTERVALS) {
    const entry = store.mistakes.find(q => q.kind === 'lesson');
    assert.equal(entry.dueAt, now + interval * DAY);
    now = entry.dueAt;
    store.recordAnswer(lessonAnswer(true), true);
  }
  assert.equal(store.mistakes.filter(q => q.kind === 'lesson').length, 0);
  store.recordAnswer(lessonAnswer(false)); store.recordAnswer(lessonAnswer(true)); store.recordAnswer(lessonAnswer(false));
  assert.equal(store.mistakes.find(q => q.kind === 'lesson').streak, 0);
  const reloaded = createLearningStore(() => storage, () => now);
  assert.equal(reloaded.openCount, 2);
  assert.equal(reloaded.summary().attempts, store.summary().attempts);
});

test('v1 migration preserves stats, histories, streaks, deadlines and records and is idempotent', () => {
  const legacy = {
    progress: { entries: { 'symbol:8': { attempts: 7, correct: 5, practice: 2 } },
      events: [{ topic: 'symbol', number: 8, correct: true, practice: true, at: 100 }],
      rounds: [{ mode: 'symbol', pool: 'first20', at: 100, total: 1, correct: 1, practice: true, questions: [{ topic: 'symbol', number: 8 }] }] },
    mistakes: { entries: [
      { topic: 'symbol', number: 8, status: 'correction', streak: 1 },
      { topic: 'number', number: 10, status: 'review', stage: 3, dueAt: 123456789 }
    ] }, records: { records: { 'symbol:first20:5': 4 } }
  };
  const storage = memory(Object.fromEntries(Object.entries(legacy).map(([name, value]) => [`chemistryQuiz:${name}`, JSON.stringify({ version: 1, ...value })])));
  const store = createLearningStore(() => storage);
  assert.equal(store.summary().attempts, 7);
  assert.equal(store.summary().rounds.length, 1);
  assert.equal(store.summary().recentCorrect, 1);
  assert.equal(store.mistakes[0].streak, 1);
  assert.equal(store.mistakes[1].dueAt, 123456789);
  assert.equal(store.mistakes[1].stage, 3);
  assert.equal(store.best('symbol', 'first20', 5), 4);
  assert.equal(JSON.parse(storage.getItem('chemistryQuiz:progress')).version, 2);
  assert.equal(JSON.parse(storage.getItem('chemistryQuiz:mistakes')).entries[0].kind, 'element');
  const before = [...storage.data];
  const reloaded = createLearningStore(() => storage);
  assert.deepEqual(reloaded.summary(), store.summary());
  assert.deepEqual([...storage.data], before);
  // An interrupted migration can leave one key at v1 and the other at v2.
  storage.setItem('chemistryQuiz:mistakes', JSON.stringify({ version: 1, ...legacy.mistakes }));
  assert.deepEqual(createLearningStore(() => storage).summary(), store.summary());
});

test('failed migration preserves original data and keeps the loaded progress usable for the session', () => {
  const original = JSON.stringify({ version: 1, entries: { 'symbol:8': { attempts: 2, correct: 1, practice: 0 } } });
  const storage = memory({ 'chemistryQuiz:progress': original });
  storage.setItem = () => { throw Error('quota'); };
  const store = createLearningStore(() => storage);
  assert.equal(store.persistent, false);
  assert.equal(store.summary().attempts, 2);
  store.recordAnswer(lessonAnswer(false));
  assert.equal(store.summary().attempts, 3);
  assert.equal(storage.getItem('chemistryQuiz:progress'), original);
});

test('lesson completion is participation, resume persists, filters separate contents, and lessons earn no records', () => {
  const storage = memory(), store = createLearningStore(() => storage);
  assert.equal(store.openLesson('missing'), false);
  assert.equal(store.openLesson('bausteine'), true);
  const game = createLessonGame('bausteine');
  assert.equal(store.completeLesson(game), false);
  while (!game.finished) {
    const q = currentQuestion(game);
    store.recordAnswer(answerGame(game, q.options.find(id => id !== correctOption(q)))); advanceGame(game);
  }
  store.completeLesson(game); store.recordRound(game); store.recordRound(game);
  const reloaded = createLearningStore(() => storage);
  assert.equal(reloaded.lessonState.lastLessonId, 'bausteine');
  assert.equal(reloaded.lessonState.entries.bausteine.correct, 0);
  assert.equal(reloaded.openCount, 3);
  assert.equal(reloaded.summary().rounds.length, 1);
  assert.equal(reloaded.best('chemistry', 'all', 3), null);
  reloaded.recordAnswer({ topic: 'symbol', number: 8, correct: true });
  assert.equal(reloaded.summary({ kind: 'element' }).available, 354);
  assert.equal(reloaded.summary({ kind: 'lesson' }).available, 18);
  assert.equal(reloaded.summary({ lessonId: 'bausteine' }).available, 3);
  assert.equal(reloaded.summary({ lessonId: 'bausteine' }).attempts, 3);
  assert.equal(reloaded.summary({ topic: 'symbol' }).attempts, 1);
  assert.equal(reloaded.summary({ kind: 'lesson', pool: 'noble' }).attempts, 3, 'element pools do not filter lesson questions');
  const external = reloaded.lessonState; external.entries.bausteine.correct = 99;
  assert.equal(reloaded.lessonState.entries.bausteine.correct, 0);
});

test('malformed lesson state and removed references are ignored; unavailable storage retains session state', () => {
  const storage = memory({
    'chemistryQuiz:lessons': JSON.stringify({ version: 1, lastLessonId: 'removed', entries: { removed: { completedAt: 1, total: 3, correct: 3 }, bausteine: { completedAt: -1, total: 3, correct: 99 } } }),
    'chemistryQuiz:progress': JSON.stringify({ version: 2, entries: { 'lesson:removed': { attempts: 3, correct: 1, practice: 0 } }, events: [null, { kind: 'lesson', questionId: 'removed', at: 1, correct: false, practice: false }] }),
    'chemistryQuiz:mistakes': JSON.stringify({ version: 2, entries: [{ kind: 'lesson', questionId: 'removed', status: 'correction', streak: 0 }] })
  });
  const store = createLearningStore(() => storage);
  assert.deepEqual(store.lessonState, { lastLessonId: null, entries: {} });
  assert.equal(store.summary().attempts, 0); assert.equal(store.openCount, 0);
  for (const provider of [() => { throw Error('denied'); }, () => ({ getItem: () => null, setItem: () => { throw Error('quota'); } })]) {
    const denied = createLearningStore(provider);
    denied.openLesson('wasser');
    const game = finish(createLessonGame('wasser'), denied); denied.completeLesson(game);
    assert.equal(denied.persistent, false);
    assert.equal(denied.lessonState.entries.wasser.correct, 3);
    assert.equal(denied.summary({ kind: 'lesson' }).attempts, 3);
  }
});
