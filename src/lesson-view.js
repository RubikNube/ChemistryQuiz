import { LESSONS, LESSON_BY_ID } from './lessons.js';

export const DIAGRAMS = {
  hydrogen: 'H₂: Zwei Wasserstoffatome mit einer Einfachbindung.',
  oxygen: 'O₂: Zwei Sauerstoffatome mit einer Doppelbindung.',
  nitrogen: 'N₂: Zwei Stickstoffatome mit einer Dreifachbindung.',
  water: 'H₂O: Ein Sauerstoffatom mit zwei Wasserstoffatomen in gewinkelter Anordnung.',
  'carbon-dioxide': 'CO₂: O=C=O, ein Kohlenstoffatom zwischen zwei Sauerstoffatomen, linear mit zwei Doppelbindungen.',
  methane: 'CH₄: Ein Kohlenstoffatom mit vier Einfachbindungen zu Wasserstoff. Räumlich ist das Molekül tetraedrisch, nicht flach.',
  ethanol: 'C₂H₆O: CH₃–CH₂–OH. Zwei verbundene Kohlenstoffatome und eine endständige OH-Gruppe.'
};
function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}
function button(text, action, className = 'secondary') {
  const element = node('button', text, className); element.type = 'button'; element.addEventListener('click', action); return element;
}
export function renderLessonView(host, lessonId, state, { openLesson, startChecks, overview }) {
  host.replaceChildren();
  if (!state.persistent) {
    const notice = node('p', 'Speichern ist nicht verfügbar. Dein Fortschritt bleibt nur für diese Sitzung erhalten.', 'notice');
    notice.setAttribute('role', 'status'); host.append(notice);
  }
  const lesson = LESSON_BY_ID.get(lessonId);
  if (!lesson) {
    const title = node('h2', 'Chemie verstehen'); title.id = 'lessonHeading'; title.tabIndex = -1;
    host.append(node('span', 'CHEMIE IM ALLTAG', 'eyebrow'), title,
      node('p', 'Von den kleinsten Bausteinen zu vertrauten Stoffen. Kurze Lektionen mit Modellen, Beispielen und jeweils drei Fragen. Starte vorn oder wähle frei.'));
    if (state.lastLessonId) {
      const resume = button(`Weiterlernen: ${LESSON_BY_ID.get(state.lastLessonId).title}`, () => openLesson(state.lastLessonId), '');
      resume.id = 'resumeLesson'; host.append(resume);
    }
    const grid = node('div', null, 'lessonGrid');
    for (const [index, item] of LESSONS.entries()) {
      const card = node('article', null, 'lessonCard');
      const result = state.entries[item.id];
      card.append(node('span', `LEKTION ${index + 1} · CA. 5–8 MINUTEN`, 'eyebrow'), node('h3', item.title), node('p', item.subtitle));
      const status = node('p', result ? `Abgeschlossen · zuletzt ${result.correct}/${result.total} richtig` : 'Noch nicht abgeschlossen', 'muted');
      card.append(status);
      const open = button('Lektion öffnen', () => openLesson(item.id)); open.dataset.lesson = item.id;
      open.setAttribute('aria-label', `${item.title}: Lektion öffnen`); card.append(open); grid.append(card);
    }
    host.append(grid, node('p', 'Abgeschlossen bedeutet: alle drei Fragen beantwortet. Offene Fehler und Wiederholungen findest du im Lernfortschritt.', 'muted'));
    return;
  }
  host.append(button('← Alle Lektionen', overview));
  const title = node('h2', lesson.title); title.id = 'lessonHeading'; title.tabIndex = -1;
  host.append(title, node('p', lesson.subtitle, 'lessonLead'), node('h3', 'Das lernst du'));
  const goals = node('ul'); for (const goal of lesson.goals) goals.append(node('li', goal)); host.append(goals);
  for (const [index, section] of lesson.sections.entries()) {
    const article = node('section', null, 'lessonSection'); article.id = `lesson-section-${index}`;
    const heading = node('h3', section.title); heading.tabIndex = -1; article.append(heading);
    for (const paragraph of section.paragraphs) article.append(node('p', paragraph));
    if (section.diagram) {
      const figure = node('figure', null, 'moleculeDiagram'), img = node('img');
      img.src = `diagrams/${section.diagram}.svg`; img.alt = DIAGRAMS[section.diagram]; img.width = 420; img.height = 180;
      figure.append(img, node('figcaption', `${DIAGRAMS[section.diagram]} Vereinfachtes Modell; Größen und Abstände sind nicht maßstäblich.`)); article.append(figure);
    }
    host.append(article);
  }
  const more = node('details', null, 'lessonMore'); more.append(node('summary', 'Mehr erfahren'), node('p', lesson.more)); host.append(more);
  const sources = node('details', null, 'lessonSources'); sources.append(node('summary', 'Quellen zum Weiterlesen (Internet erforderlich)'));
  const list = node('ul');
  for (const source of lesson.sources) {
    const li = node('li'), a = node('a', source.title); a.href = source.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.append(a); list.append(li);
  }
  sources.append(list); host.append(sources);
  const start = button('Wissen prüfen · 3 Fragen', startChecks, ''); start.id = 'startLessonChecks'; host.append(start);
}
