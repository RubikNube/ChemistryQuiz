import { ELEMENTS, BY_NUMBER, CATEGORIES, elementsInPool } from './elements.js';

export function createPeriodicTable(host, legend, onSelect) {
  const cells = new Map();
  function place(node, row, column) { node.style.gridRow = row; node.style.gridColumn = column; host.append(node); }
  for (let group = 1; group <= 18; group++) {
    const label = document.createElement('span'); label.className = 'axis'; label.textContent = group;
    label.setAttribute('aria-label', `Gruppe ${group}`); place(label, 1, group + 1);
  }
  for (let period = 1; period <= 7; period++) {
    const label = document.createElement('span'); label.className = 'axis'; label.textContent = period;
    label.setAttribute('aria-label', `Periode ${period}`); place(label, period + 1, 1);
  }
  const intro = document.createElement('div'); intro.className = 'tableIntro';
  const heading = document.createElement('strong'); heading.textContent = 'Kleinste Bausteine. Große Zusammenhänge.';
  intro.append(heading, 'Von Wasserstoff bis Oganesson – entdecke, was die Welt zusammenhält.'); host.append(intro);
  for (const [row, range, label] of [[7, '57–71', 'Lanthanoide'], [8, '89–103', 'Actinoide']]) {
    const placeholder = document.createElement('span'); placeholder.className = 'placeholder';
    placeholder.textContent = range; placeholder.setAttribute('aria-label', `${label}: separate Reihe unten`); place(placeholder, row, 4);
    const name = document.createElement('span'); name.className = 'tableLabel'; name.textContent = label;
    place(name, row + 3, '1 / 4');
  }
  for (const element of ELEMENTS) {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'element';
    button.dataset.number = element.number; button.dataset.category = element.category;
    const atomic = document.createElement('span'); atomic.className = 'atomic'; atomic.textContent = element.number;
    const symbol = document.createElement('strong'); symbol.className = 'symbol'; symbol.textContent = element.symbol;
    const name = document.createElement('span'); name.className = 'elementLabel'; name.textContent = element.name;
    button.append(atomic, symbol, name);
    button.addEventListener('click', () => onSelect(element.number));
    place(button, element.row, element.column); cells.set(element.number, button);
  }
  // DOM order follows atomic number; arrow keys follow the visible spatial arrangement.
  host.addEventListener('keydown', event => {
    const element = BY_NUMBER.get(Number(event.target.dataset.number));
    const direction = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[event.key];
    if (!element || !direction) return;
    event.preventDefault();
    let row = element.row, column = element.column;
    for (let step = 0; step < 20; step++) {
      row += direction[0]; column += direction[1];
      if (row < 2 || row > 11 || column < 2 || column > 19) break;
      const target = ELEMENTS.find(e => e.row === row && e.column === column);
      if (target && !cells.get(target.number).disabled) { cells.get(target.number).focus(); break; }
    }
  });
  for (const [category, label] of Object.entries(CATEGORIES)) {
    const item = document.createElement('span'); item.className = 'legendItem'; item.dataset.category = category;
    item.textContent = label; legend.append(item);
  }
  return {
    render({ concealed = false, pool = 'all', answering = false, selected, answer } = {}) {
      const eligible = new Set(elementsInPool(pool).map(e => e.number));
      for (const element of ELEMENTS) {
        const cell = cells.get(element.number);
        cell.querySelector('.elementLabel').textContent = concealed ? '' : element.name;
        cell.setAttribute('aria-label', concealed ? `${element.symbol}, Ordnungszahl ${element.number}`
          : `${element.name}, ${element.symbol}, Ordnungszahl ${element.number}`);
        cell.setAttribute('aria-pressed', String(selected === element.number));
        cell.classList.toggle('selected', selected === element.number);
        cell.classList.toggle('outOfPool', answering && !eligible.has(element.number));
        cell.classList.toggle('correct', Boolean(answer && answer.number === element.number));
        cell.classList.toggle('wrong', Boolean(answer && !answer.correct && answer.selected === element.number));
        cell.disabled = answering && !eligible.has(element.number);
      }
    },
    reveal(number) {
      // Reveal within the table without moving the document or sidebar.
      const cell = cells.get(number), scroll = host.parentElement;
      if (!cell) return;
      const rect = cell.getBoundingClientRect(), viewport = scroll.getBoundingClientRect();
      if (rect.left < viewport.left || rect.right > viewport.right) scroll.scrollLeft += rect.left - viewport.left - viewport.width / 2 + rect.width / 2;
      if (matchMedia('(min-width:761px)').matches && (rect.top < viewport.top || rect.bottom > viewport.top + scroll.clientHeight)) {
        scroll.scrollTop += rect.top - viewport.top - scroll.clientHeight / 2 + rect.height / 2;
      }
    },
  };
}
