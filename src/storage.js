import { BY_NUMBER, POOLS, elementsInPool } from './elements.js';
import { TOPICS, allowedCounts, score, shuffle } from './game.js';

export const REVIEW_INTERVALS = Object.freeze([1, 3, 7, 14, 30, 30, 30]);
export const DAY = 86400000;
const integer = n => Number.isSafeInteger(n) && n >= 0;
const timestamp = n => integer(n) && n <= 8640000000000000;
const validTopic = topic => Object.hasOwn(TOPICS, topic);
const validPool = pool => POOLS.some(p => p.id === pool);
const validQuestion = q => q && validTopic(q.topic) && BY_NUMBER.has(q.number);
const keyOf = q => `${q.topic}:${q.number}`;
const validKey = key => {
  const [topic, value] = key.split(':');
  return validQuestion({ topic, number: Number(value) }) && key === `${topic}:${Number(value)}`;
};

// Storage is injectable for denied/quota-limited storage, corrupt-data tests and deterministic clocks.
export function createLearningStore(provider = () => globalThis.localStorage, clock = Date.now) {
  let storage;
  let persistent = true;
  try { storage = provider(); } catch { persistent = false; }
  function read(name) {
    try {
      const value = JSON.parse(storage?.getItem(`chemistryQuiz:${name}`) ?? 'null');
      return value?.version === 1 ? value : {};
    } catch (error) {
      if (!(error instanceof SyntaxError)) persistent = false;
      return {};
    }
  }
  function write(name, data) {
    if (!persistent) return false;
    try { storage.setItem(`chemistryQuiz:${name}`, JSON.stringify({ version: 1, ...data })); return true; }
    catch { persistent = false; return false; }
  }
  const savedProgress = read('progress'), savedMistakes = read('mistakes'), savedRecords = read('records');
  const entries = new Map(), mistakes = new Map(), records = new Map();
  const isStats = e => e && integer(e.attempts) && integer(e.correct) && integer(e.practice)
    && e.correct <= e.attempts && e.practice <= e.attempts;
  for (const [key, value] of Object.entries(savedProgress.entries ?? {})) {
    if (validKey(key) && isStats(value)) entries.set(key, { attempts: value.attempts, correct: value.correct, practice: value.practice });
  }
  const validEvent = e => validQuestion(e) && typeof e.correct === 'boolean' && typeof e.practice === 'boolean' && timestamp(e.at);
  let events = Array.isArray(savedProgress.events) ? savedProgress.events.filter(validEvent).slice(-100) : [];
  const validRound = r => r && (validTopic(r.mode) || r.mode === 'correction') && validPool(r.pool)
    && timestamp(r.at) && integer(r.total) && r.total > 0 && integer(r.correct) && r.correct <= r.total
    && typeof r.practice === 'boolean' && Array.isArray(r.questions) && r.questions.length === r.total
    && r.questions.every(validQuestion);
  let rounds = Array.isArray(savedProgress.rounds) ? savedProgress.rounds.filter(validRound).slice(-100) : [];
  for (const e of Array.isArray(savedMistakes.entries) ? savedMistakes.entries : []) {
    if (!validQuestion(e)) continue;
    if (e.status === 'correction' && (e.streak === 0 || e.streak === 1)) {
      mistakes.set(keyOf(e), { topic: e.topic, number: e.number, status: e.status, streak: e.streak });
    } else if (e.status === 'review' && integer(e.stage) && e.stage < REVIEW_INTERVALS.length && timestamp(e.dueAt)) {
      mistakes.set(keyOf(e), { topic: e.topic, number: e.number, status: e.status, stage: e.stage, dueAt: e.dueAt });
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
  function matches(q, filter) {
    return (!filter.topic || q.topic === filter.topic)
      && (!filter.pool || POOLS.find(p => p.id === filter.pool)?.contains(BY_NUMBER.get(q.number)));
  }
  return {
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
        .slice(0, 10).map(e => ({ topic: e.topic, number: e.number }));
    },
    recordAnswer(answer, practice = false) {
      if (!validEvent({ ...answer, practice, at: clock() }) || answered.has(answer)) return null;
      answered.add(answer);
      const key = keyOf(answer), previous = mistakes.get(key);
      const stats = entries.get(key) ?? { attempts: 0, correct: 0, practice: 0 };
      stats.attempts++; stats.correct += Number(answer.correct); stats.practice += Number(practice);
      entries.set(key, stats);
      events.push({ topic: answer.topic, number: answer.number, correct: answer.correct, practice, at: clock() });
      events = events.slice(-100);
      let transition = '';
      if (!answer.correct) {
        mistakes.set(key, { topic: answer.topic, number: answer.number, status: 'correction', streak: 0 });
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
          mistakes.set(key, { topic: answer.topic, number: answer.number, status: 'review', stage, dueAt: clock() + REVIEW_INTERVALS[stage] * DAY });
          transition = `Richtig! Nächste Wiederholung in ${REVIEW_INTERVALS[stage]} ${REVIEW_INTERVALS[stage] === 1 ? 'Tag' : 'Tagen'}.`;
        }
      }
      saveProgress(); saveMistakes();
      return transition;
    },
    recordRound(game) {
      if (!game?.finished || game.answers.length !== game.questions.length || completed.has(game)) return null;
      completed.add(game);
      rounds.push({ mode: game.mode, pool: game.pool, practice: game.practice, at: clock(), total: game.questions.length,
        correct: score(game), questions: game.questions.map(q => ({ topic: q.topic, number: q.number })) });
      rounds = rounds.slice(-100); saveProgress();
      if (game.practice) return null;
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
        const [topic, number] = key.split(':'); return matches({ topic, number: Number(number) }, filter);
      }).map(([, value]) => value);
      const recent = events.filter(e => matches(e, filter));
      const available = Object.keys(TOPICS).flatMap(topic => [...BY_NUMBER.keys()].map(number => ({ topic, number })))
        .filter(q => matches(q, filter)).length;
      return { attempts: selected.reduce((n, e) => n + e.attempts, 0), correct: selected.reduce((n, e) => n + e.correct, 0),
        practice: selected.reduce((n, e) => n + e.practice, 0), covered: selected.length, available,
        recentAttempts: recent.length, recentCorrect: recent.filter(e => e.correct).length,
        rounds: rounds.filter(r => r.questions.some(q => matches(q, filter))).slice(-20).reverse(),
        mistakes: [...mistakes.values()].filter(q => matches(q, filter)).map(e => ({ ...e })) };
    },
  };
}
