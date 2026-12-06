import { BY_NUMBER, POOLS, elementsInPool } from './elements.js';
import { TOPICS, allowedCounts, score, shuffle } from './game.js';
import { validQuestion, questionRef, questionKey as keyOf, refFromKey, isLesson } from './questions.js';
import { LESSON_BY_ID, LESSON_QUESTIONS } from './lessons.js';

export const REVIEW_INTERVALS = Object.freeze([1, 3, 7, 14, 30, 30, 30]);
export const DAY = 86400000;
const integer = n => Number.isSafeInteger(n) && n >= 0;
const timestamp = n => integer(n) && n <= 8640000000000000;
const validTopic = topic => Object.hasOwn(TOPICS, topic);
const validPool = pool => POOLS.some(p => p.id === pool);
// Storage is injectable for denied/quota-limited storage, corrupt-data tests and deterministic clocks.
export function createLearningStore(provider = () => globalThis.localStorage, clock = Date.now) {
  let storage;
  let persistent = true;
  try { storage = provider(); } catch { persistent = false; }
  function read(name) {
    try {
      const value = JSON.parse(storage?.getItem(`chemistryQuiz:${name}`) ?? 'null');
      return (value?.version === 1 || (['progress', 'mistakes'].includes(name) && value?.version === 2)) ? value : {};
    } catch (error) {
      if (!(error instanceof SyntaxError)) persistent = false;
      return {};
    }
  }
  function write(name, data) {
    if (!persistent) return false;
    try { storage.setItem(`chemistryQuiz:${name}`, JSON.stringify({ version: ['progress', 'mistakes'].includes(name) ? 2 : 1, ...data })); return true; }
    catch { persistent = false; return false; }
  }
  const savedProgress = read('progress'), savedMistakes = read('mistakes'), savedRecords = read('records');
  const entries = new Map(), mistakes = new Map(), records = new Map();
  const isStats = e => e && integer(e.attempts) && integer(e.correct) && integer(e.practice)
    && e.correct <= e.attempts && e.practice <= e.attempts;
  for (const [key, value] of Object.entries(savedProgress.entries ?? {})) {
    if (refFromKey(key) && isStats(value)) entries.set(key, { attempts: value.attempts, correct: value.correct, practice: value.practice });
  }
  const validEvent = e => validQuestion(e) && typeof e.correct === 'boolean' && typeof e.practice === 'boolean' && timestamp(e.at);
  let events = Array.isArray(savedProgress.events) ? savedProgress.events.filter(validEvent).slice(-100).map(e => ({ ...e, ...questionRef(e) })) : [];
  const validRound = r => r && (validTopic(r.mode) || r.mode === 'correction' || (r.mode === 'chemistry' && LESSON_BY_ID.has(r.lessonId))) && validPool(r.pool)
    && timestamp(r.at) && integer(r.total) && r.total > 0 && integer(r.correct) && r.correct <= r.total
    && typeof r.practice === 'boolean' && Array.isArray(r.questions) && r.questions.length === r.total
    && r.questions.every(validQuestion);
  let rounds = Array.isArray(savedProgress.rounds) ? savedProgress.rounds.filter(validRound).slice(-100).map(r => ({ ...r, questions: r.questions.map(questionRef) })) : [];
  for (const e of Array.isArray(savedMistakes.entries) ? savedMistakes.entries : []) {
    if (!validQuestion(e)) continue;
    if (e.status === 'correction' && (e.streak === 0 || e.streak === 1)) {
      mistakes.set(keyOf(e), { ...questionRef(e), status: e.status, streak: e.streak });
    } else if (e.status === 'review' && integer(e.stage) && e.stage < REVIEW_INTERVALS.length && timestamp(e.dueAt)) {
      mistakes.set(keyOf(e), { ...questionRef(e), status: e.status, stage: e.stage, dueAt: e.dueAt });
    }
  }
  function validRecord(key, points) {
    const [mode, pool, value] = key.split(':');
    const count = Number(value);
    return validTopic(mode) && validPool(pool) && key === `${mode}:${pool}:${count}`
      && allowedCounts(elementsInPool(pool).length).includes(count) && integer(points) && points <= count;
  }
  for (const [key, value] of Object.entries(savedRecords.records ?? {})) if (validRecord(key, value)) records.set(key, value);
  const sessionOnly = !persistent;
  const answered = new WeakSet(), completed = new WeakSet();
  function saveProgress() { write('progress', { entries: Object.fromEntries(entries), events, rounds }); }
  function saveMistakes() { write('mistakes', { entries: [...mistakes.values()] }); }
  const savedLessons = read('lessons');
  const lessonEntries = new Map();
  for (const [id, value] of Object.entries(savedLessons.entries ?? {})) {
    const lesson = LESSON_BY_ID.get(id);
    if (lesson && value && timestamp(value.completedAt) && integer(value.correct)
      && value.total === lesson.questions.length && value.correct <= value.total) lessonEntries.set(id, { ...value });
  }
  let lastLessonId = LESSON_BY_ID.has(savedLessons.lastLessonId) ? savedLessons.lastLessonId : null;
  function saveLessons() { write('lessons', { lastLessonId, entries: Object.fromEntries(lessonEntries) }); }
  // Each key is migrated independently; interruption cannot cause duplicate counters.
  if (savedProgress.version === 1) saveProgress();
  if (savedMistakes.version === 1) saveMistakes();
  function matches(q, filter) {
    const lesson = isLesson(q);
    if (filter.kind && filter.kind !== (lesson ? 'lesson' : 'element')) return false;
    if (filter.lessonId && (!lesson || LESSON_QUESTIONS.get(q.questionId).lessonId !== filter.lessonId)) return false;
    if (filter.topic && (lesson || q.topic !== filter.topic)) return false;
    // Element pools do not exclude lessons in an all-content summary.
    return lesson || !filter.pool || POOLS.find(p => p.id === filter.pool)?.contains(BY_NUMBER.get(q.number));
  }
  return {
    get lessonState() { return { lastLessonId, entries: Object.fromEntries([...lessonEntries].map(([id, value]) => [id, { ...value }])) }; },
    openLesson(id) {
      if (!LESSON_BY_ID.has(id)) return false;
      lastLessonId = id; saveLessons(); return true;
    },
    completeLesson(game) {
      if (game?.mode !== 'chemistry' || game.practice || !LESSON_BY_ID.has(game.lessonId)) return false;
      const lesson = LESSON_BY_ID.get(game.lessonId);
      if (game.answers.length !== lesson.questions.length || game.questions.length !== lesson.questions.length
        || !game.questions.every((q, i) => isLesson(q) && q.questionId === lesson.questions[i].id
          && keyOf(game.answers[i]) === keyOf(q) && typeof game.answers[i].correct === 'boolean')) return false;
      lessonEntries.set(game.lessonId, { completedAt: clock(), correct: score(game), total: lesson.questions.length });
      saveLessons(); return true;
    },
    get persistent() { return persistent; },
    get mistakes() { return [...mistakes.values()].map(e => ({ ...e })); },
    get openCount() { return [...mistakes.values()].filter(e => e.status === 'correction').length; },
    get dueCount() { return [...mistakes.values()].filter(e => e.status === 'review' && e.dueAt <= clock()).length; },
    get nextDueAt() {
      const future = [...mistakes.values()].filter(e => e.status === 'review').map(e => e.dueAt);
      return future.length ? Math.min(...future) : null;
    },
    selectReviews(random = Math.random) {
      const values = [...mistakes.values()];
      return [...shuffle(values.filter(e => e.status === 'correction' && e.streak === 0), random),
        ...shuffle(values.filter(e => e.status === 'correction' && e.streak === 1), random),
        ...shuffle(values.filter(e => e.status === 'review' && e.dueAt <= clock()), random).sort((a, b) => a.dueAt - b.dueAt)]
        .slice(0, 10).map(questionRef);
    },
    recordAnswer(answer, practice = false) {
      if (!validEvent({ ...answer, practice, at: clock() }) || answered.has(answer)) return null;
      answered.add(answer);
      const key = keyOf(answer), previous = mistakes.get(key);
      const stats = entries.get(key) ?? { attempts: 0, correct: 0, practice: 0 };
      stats.attempts++; stats.correct += Number(answer.correct); stats.practice += Number(practice);
      entries.set(key, stats);
      events.push({ ...questionRef(answer), correct: answer.correct, practice, at: clock() });
      events = events.slice(-100);
      let transition = '';
      if (!answer.correct) {
        mistakes.set(key, { ...questionRef(answer), status: 'correction', streak: 0 });
        transition = 'Als Fehler gespeichert.';
      } else if (previous?.status === 'correction' && previous.streak === 0) {
        mistakes.set(key, { ...previous, streak: 1 });
        transition = 'Korrektur: 1 von 2 richtig.';
      } else if (previous?.status === 'correction' || (previous?.status === 'review' && previous.dueAt <= clock())) {
        const stage = previous.status === 'correction' ? 0 : previous.stage + 1;
        if (stage === REVIEW_INTERVALS.length) {
          mistakes.delete(key);
          transition = 'Alle sieben Wiederholungen geschafft!';
        } else {
          mistakes.set(key, { ...questionRef(answer), status: 'review', stage, dueAt: clock() + REVIEW_INTERVALS[stage] * DAY });
          transition = `Richtig! Nächste Wiederholung in ${REVIEW_INTERVALS[stage]} ${REVIEW_INTERVALS[stage] === 1 ? 'Tag' : 'Tagen'}.`;
        }
      }
      saveProgress(); saveMistakes();
      return transition;
    },
    recordRound(game) {
      if (!game?.finished || game.answers.length !== game.questions.length || completed.has(game)) return null;
      completed.add(game);
      rounds.push({ mode: game.mode, ...(game.lessonId ? { lessonId: game.lessonId } : {}), pool: game.pool, practice: game.practice, at: clock(), total: game.questions.length,
        correct: score(game), questions: game.questions.map(questionRef) });
      rounds = rounds.slice(-100); saveProgress();
      if (game.practice || game.mode === 'chemistry') return null;
      const key = `${game.mode}:${game.pool}:${game.questions.length}`, points = score(game);
      if (!validRecord(key, points)) return null;
      const previous = records.get(key);
      if (previous === undefined || points > previous) {
        records.set(key, points);
        write('records', { records: Object.fromEntries(records) });
      }
      return previous === undefined ? 'Dein erster Rekord!' : points > previous ? 'Neuer persönlicher Rekord!'
        : points === previous ? 'Persönlichen Rekord eingestellt!' : `Dein Rekord: ${previous} von ${game.questions.length}.`;
    },
    best(mode, pool, count) { return records.get(`${mode}:${pool}:${count}`) ?? null; },
    resetRecords(mode, pool, count, all = false) {
      const next = new Map(records);
      if (all) next.clear(); else next.delete(`${mode}:${pool}:${count}`);
      // A failed persistent deletion leaves the in-memory records intact, too.
      if (!sessionOnly) {
        try { storage.setItem('chemistryQuiz:records', JSON.stringify({ version: 1, records: Object.fromEntries(next) })); }
        catch { persistent = false; return false; }
      }
      records.clear(); for (const [key, value] of next) records.set(key, value);
      return true;
    },
    summary(filter = {}) {
      const selected = [...entries].filter(([key]) => {
        return matches(refFromKey(key), filter);
      }).map(([, value]) => value);
      const recent = events.filter(e => matches(e, filter));
      const available = [...Object.keys(TOPICS).flatMap(topic => [...BY_NUMBER.keys()].map(number => ({ kind: 'element', topic, number }))),
        ...[...LESSON_QUESTIONS.keys()].map(questionId => ({ kind: 'lesson', questionId }))]
        .filter(q => matches(q, filter)).length;
      return { attempts: selected.reduce((n, e) => n + e.attempts, 0), correct: selected.reduce((n, e) => n + e.correct, 0),
        practice: selected.reduce((n, e) => n + e.practice, 0), covered: selected.length, available,
        recentAttempts: recent.length, recentCorrect: recent.filter(e => e.correct).length,
        rounds: rounds.filter(r => r.questions.some(q => matches(q, filter))).slice(-20).reverse(),
        mistakes: [...mistakes.values()].filter(q => matches(q, filter)).map(e => ({ ...e })) };
    },
  };
}
