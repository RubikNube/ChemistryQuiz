import { ELEMENTS } from './elements.js';

const normalize = value => value.trim().toLocaleLowerCase('de-DE')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function searchElements(query) {
  const term = normalize(query);
  if (!term) return [];
  if (/^\d+$/.test(term)) return ELEMENTS.filter(element => element.number === Number(term));
  const exact = element => normalize(element.symbol) === term || normalize(element.name) === term;
  return ELEMENTS.filter(element => normalize(element.name).includes(term) || normalize(element.symbol).includes(term))
    .sort((a, b) => Number(exact(b)) - Number(exact(a)) || a.number - b.number);
}
