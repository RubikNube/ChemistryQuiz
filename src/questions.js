import { BY_NUMBER } from './elements.js';
import { LESSON_BY_ID, LESSON_QUESTIONS } from './lessons.js';

export const TOPICS = Object.freeze({ find: 'Elemente finden', symbol: 'Elementsymbole', number: 'Ordnungszahlen' });
export const isLesson = q => q?.kind === 'lesson';
export function validQuestion(q) {
  return Boolean(q && (isLesson(q) ? LESSON_QUESTIONS.has(q.questionId)
    : (q.kind === undefined || q.kind === 'element') && Object.hasOwn(TOPICS, q.topic) && BY_NUMBER.has(q.number)));
}
export function questionRef(q) {
  return isLesson(q) ? { kind: 'lesson', questionId: q.questionId } : { kind: 'element', topic: q.topic, number: q.number };
}
// Retain element keys so existing statistics have the same identity after migration.
export const questionKey = q => isLesson(q) ? `lesson:${q.questionId}` : `${q.topic}:${q.number}`;
export function refFromKey(key) {
  const [topic, value] = key.split(':');
  const q = topic === 'lesson' ? { kind: 'lesson', questionId: value } : { kind: 'element', topic, number: Number(value) };
  return validQuestion(q) && questionKey(q) === key ? q : null;
}
export const correctOption = q => isLesson(q) ? LESSON_QUESTIONS.get(q.questionId).correct : q.number;
export function questionText(q) {
  if (isLesson(q)) return LESSON_QUESTIONS.get(q.questionId).prompt;
  const element = BY_NUMBER.get(q.number);
  return q.topic === 'find' ? `Wo ist ${element.name}?`
    : q.topic === 'symbol' ? `Welches Symbol hat ${element.name}?` : `Welche Ordnungszahl hat ${element.name}?`;
}
export function questionTopic(q) {
  return isLesson(q) ? LESSON_BY_ID.get(LESSON_QUESTIONS.get(q.questionId).lessonId).title : TOPICS[q.topic];
}
export function questionLabel(q) {
  return isLesson(q) ? `${questionTopic(q)} · ${questionText(q)}` : `${TOPICS[q.topic]} · ${BY_NUMBER.get(q.number).name}`;
}
export function optionText(q, value) {
  if (isLesson(q)) return LESSON_QUESTIONS.get(q.questionId).options.find(o => o.id === value)?.text ?? '';
  return q.topic === 'symbol' ? BY_NUMBER.get(value).symbol : q.topic === 'find' ? BY_NUMBER.get(value).name : String(value);
}
export function answerFeedback(q, answer) {
  const prefix = answer.correct ? 'Richtig!' : 'Noch nicht richtig.';
  if (isLesson(q)) {
    const data = LESSON_QUESTIONS.get(q.questionId);
    const chosen = data.options.find(o => o.id === answer.selected);
    const correct = data.options.find(o => o.id === data.correct);
    return `${prefix} ${chosen.explanation}${answer.correct ? '' : ` Richtig ist: ${correct.text}. ${correct.explanation}`}`;
  }
  const target = BY_NUMBER.get(q.number);
  return `${prefix} ${target.name} hat das Symbol ${target.symbol} und die Ordnungszahl ${target.number}.`
    + (answer.correct ? '' : ` Deine Auswahl: ${optionText(q, answer.selected)}.`);
}
