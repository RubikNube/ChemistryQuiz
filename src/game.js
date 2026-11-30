import { BY_NUMBER, elementsInPool, POOLS } from './elements.js';

export const TOPICS = Object.freeze({ find: 'Elemente finden', symbol: 'Elementsymbole', number: 'Ordnungszahlen' });
export const AUTO_DELAY = 1600;
export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function allowedCounts(total) {
  return [...new Set([5, 10, 15, 20].filter(n => n < total).concat(total))];
}
export function questionFor(topic, number, pool, random = Math.random) {
  if (!Object.hasOwn(TOPICS, topic) || !BY_NUMBER.has(number) || !pool.some(e => e.number === number)) throw new RangeError('Ungültige Frage');
  const options = topic === 'find' ? [] : shuffle([number,
    ...shuffle(pool.filter(e => e.number !== number), random).slice(0, 3).map(e => e.number)], random);
  if (topic !== 'find' && options.length !== 4) throw new RangeError('Zu kleiner Antwortpool');
  return { topic, number, options };
}
export function createGame(mode, poolId, count, random = Math.random) {
  const pool = elementsInPool(poolId);
  if (!Object.hasOwn(TOPICS, mode) || !allowedCounts(pool.length).includes(count)) throw new RangeError('Ungültige Runde');
  return { mode, pool: poolId, practice: false, index: 0, answers: [], finished: false,
    questions: shuffle(pool, random).slice(0, count).map(e => questionFor(mode, e.number, pool, random)) };
}
export function createPractice(references, poolId = 'all', random = Math.random) {
  if (!references.length || new Set(references.map(q => `${q.topic}:${q.number}`)).size !== references.length) {
    throw new RangeError('Ungültige Übung');
  }
  const pool = elementsInPool(poolId);
  return { mode: 'correction', pool: poolId, practice: true, index: 0, answers: [], finished: false,
    questions: shuffle(references, random).map(q => questionFor(q.topic, q.number, pool, random)) };
}
export function currentQuestion(game) {
  return game && !game.finished ? game.questions[game.index] : null;
}
export function answerGame(game, number) {
  const question = currentQuestion(game);
  if (!question || game.answers[game.index] || !BY_NUMBER.has(number)
    || (question.topic === 'find' ? !elementsInPool(game.pool).some(e => e.number === number)
      : !question.options.includes(number))) return null;
  const answer = { topic: question.topic, number: question.number, selected: number, correct: number === question.number };
  game.answers.push(answer);
  return answer;
}
export function advanceGame(game) {
  if (!currentQuestion(game) || !game.answers[game.index]) return false;
  if (game.index + 1 === game.questions.length) game.finished = true;
  else game.index++;
  return true;
}
export function score(game) { return game.answers.filter(a => a.correct).length; }
export function poolLabel(id) { return POOLS.find(p => p.id === id)?.label ?? 'Alle Elemente'; }
export function questionText(question) {
  const element = BY_NUMBER.get(question.number);
  return question.topic === 'find' ? `Wo ist ${element.name}?`
    : question.topic === 'symbol' ? `Welches Symbol hat ${element.name}?` : `Welche Ordnungszahl hat ${element.name}?`;
}
