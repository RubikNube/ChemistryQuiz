import { BY_NUMBER, elementsInPool, POOLS } from './elements.js';

import { TOPICS, isLesson, validQuestion, questionRef, questionKey, correctOption } from './questions.js';
import { LESSON_BY_ID, LESSON_QUESTIONS } from './lessons.js';
export { TOPICS, questionText } from './questions.js';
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
  return { kind: 'element', topic, number, options };
}
export function createGame(mode, poolId, count, random = Math.random) {
  const pool = elementsInPool(poolId);
  if (!Object.hasOwn(TOPICS, mode) || !allowedCounts(pool.length).includes(count)) throw new RangeError('Ungültige Runde');
  return { mode, pool: poolId, practice: false, index: 0, answers: [], finished: false,
    questions: shuffle(pool, random).slice(0, count).map(e => questionFor(mode, e.number, pool, random)) };
}
export function createPractice(references, poolId = 'all', random = Math.random) {
  if (!references.length || references.some(q => !validQuestion(q)) || new Set(references.map(questionKey)).size !== references.length) {
    throw new RangeError('Ungültige Übung');
  }
  const pool = elementsInPool(poolId);
  return { mode: 'correction', pool: poolId, practice: true, index: 0, answers: [], finished: false,
    questions: shuffle(references, random).map(q => isLesson(q) ? lessonQuestion(q.questionId, random) : questionFor(q.topic, q.number, pool, random)) };
}
export function lessonQuestion(questionId, random = Math.random) {
  const data = LESSON_QUESTIONS.get(questionId);
  if (!data) throw new RangeError('Ungültige Lernfrage');
  return { kind: 'lesson', questionId, options: shuffle(data.options.map(o => o.id), random) };
}
export function createLessonGame(lessonId, random = Math.random) {
  const lesson = LESSON_BY_ID.get(lessonId);
  if (!lesson) throw new RangeError('Ungültige Lektion');
  return { mode: 'chemistry', lessonId, pool: 'all', practice: false, index: 0, answers: [], finished: false,
    questions: lesson.questions.map(q => lessonQuestion(q.id, random)) };
}
export function currentQuestion(game) {
  return game && !game.finished ? game.questions[game.index] : null;
}
export function answerGame(game, number) {
  const question = currentQuestion(game);
  if (!question || game.answers[game.index] || (!isLesson(question) && !BY_NUMBER.has(number))
    || (question.topic === 'find' ? !elementsInPool(game.pool).some(e => e.number === number)
      : !question.options.includes(number))) return null;
  const answer = { ...questionRef(question), selected: number, correct: number === correctOption(question) };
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
