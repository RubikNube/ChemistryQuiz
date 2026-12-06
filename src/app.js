import { ELEMENTS, BY_NUMBER, POOLS, CATEGORIES, elementsInPool } from './elements.js';
import { TOPICS, AUTO_DELAY, allowedCounts, createGame, createLessonGame, createPractice, currentQuestion, questionText, answerGame, advanceGame, score, poolLabel } from './game.js';
import { createLearningStore } from './storage.js';
import { createPeriodicTable } from './table.js';
import { ELEMENT_IMAGES } from './element-images.js';
import { searchElements } from './search.js';
import { LESSONS, LESSON_BY_ID, LESSON_QUESTIONS } from './lessons.js';
import { isLesson, questionRef, questionLabel, questionTopic, correctOption, optionText, answerFeedback } from './questions.js';
import { renderLessonView } from './lesson-view.js';

const $ = id => document.getElementById(id);
const store = createLearningStore();
let lessonId = null;
let mode = store.lessonState.lastLessonId ? 'chemistry' : 'learn', game = null, selected = null, timer = null, transition = '', recordMessage = '';
const date = value => new Date(value).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
function option(value, label) { const node = document.createElement('option'); node.value = value; node.textContent = label; return node; }
for (const pool of POOLS) {
  $('pool').append(option(pool.id, pool.label));
  if (pool.id !== 'all') $('progressPool').append(option(pool.id, pool.label));
}
for (const [topic, label] of Object.entries(TOPICS)) $('progressTopic').append(option(topic, label));
for (const lesson of LESSONS) $('progressScope').append(option(`lesson:${lesson.id}`, lesson.title));
const table = createPeriodicTable($('periodicTable'), $('legend'), selectElement);
function renderSearch() {
  const query = $('searchInput').value;
  const results = searchElements(query);
  const searching = Boolean(query.trim());
  $('clearSearch').hidden = !query;
  $('searchResults').hidden = !results.length;
  $('searchStatus').textContent = searching ? results.length
    ? `${results.length} ${results.length === 1 ? 'Element gefunden' : 'Elemente gefunden'}. Wähle einen Treffer oder drücke Enter für den ersten.`
    : 'Keine Elemente gefunden. Suche nach Name, Symbol oder Ordnungszahl.' : '';
  $('searchResults').replaceChildren(...results.map(element => {
    const item = document.createElement('li'), button = document.createElement('button');
    button.type = 'button'; button.className = 'secondary';
    button.textContent = `${element.number} · ${element.symbol} · ${element.name}`;
    button.addEventListener('click', () => openSearchResult(element.number));
    item.append(button); return item;
  }));
}
function openSearchResult(number) {
  if (active()) return;
  selectElement(number);
  document.querySelector(`.element[data-number="${number}"]`).focus({ preventScroll: true });
}
$('searchInput').addEventListener('input', renderSearch);
$('searchInput').addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    const [first] = searchElements($('searchInput').value);
    if (first) openSearchResult(first.number);
  }
  if (event.key === 'Escape') {
    event.preventDefault(); $('searchInput').value = ''; renderSearch();
  }
});
$('clearSearch').addEventListener('click', () => {
  $('searchInput').value = ''; renderSearch(); $('searchInput').focus();
});
function stopTimer() { if (timer !== null) clearTimeout(timer); timer = null; }
function selectedPool() { return $('pool').value; }
function active() { return game && !game.finished; }
function refillCounts() {
  const previous = Number($('count').value) || 10;
  const total = elementsInPool(selectedPool()).length;
  const counts = allowedCounts(total);
  $('count').replaceChildren(...counts.map(count => option(count, count === total ? `Alle (${total})` : `${count} Fragen`)));
  $('count').value = counts.includes(previous) ? String(previous) : String(total);
}
refillCounts();
let profileNumber = null;
function showProfile(number) {
  const element = BY_NUMBER.get(number);
  $('elementInfo').hidden = !element;
  document.body.classList.toggle('profileVisible', Boolean(element));
  if (!element) return;
  $('elementTile').dataset.category = element.category;
  $('elementNumber').textContent = element.number;
  $('elementSymbol').textContent = element.symbol;
  $('elementCategory').textContent = CATEGORIES[element.category];
  $('elementName').textContent = element.name;
  $('detailNumber').textContent = element.number;
  $('detailPeriod').textContent = element.period;
  $('detailGroup').textContent = element.group ?? 'Separate Reihe';
  $('elementFact').textContent = element.fact;
  $('wikipedia').href = element.wikipedia;
  if (profileNumber !== number) {
    profileNumber = number;
    $('elementInfo').scrollTop = 0;
    const photo = ELEMENT_IMAGES[number];
    const image = document.createElement('img');
    image.id = 'elementImage';
    image.width = 160; image.height = 110; image.decoding = 'async';
    image.hidden = true;
    $('elementImage').replaceWith(image);
    $('openElementImage').disabled = true;
    $('openElementImage').setAttribute('aria-label', `Foto von ${element.name} vergrößern`);
    $('elementImageHint').hidden = true;
    $('elementImagePlaceholder').hidden = false;
    $('elementImageCaption').textContent = photo.caption;
    $('elementImageCredits').hidden = photo.kind === 'placeholder';
    $('elementImageCredits').open = false;
    if (photo.src) {
      image.alt = photo.alt;
      $('elementImageAuthor').textContent = photo.author;
      $('elementImageSource').href = photo.source;
      $('elementImageLicense').textContent = photo.license;
      $('elementImageLicense').href = photo.licenseFile ?? photo.licenseUrl;
      image.addEventListener('load', () => {
        if ($('elementImage') !== image) return;
        image.hidden = false;
        $('elementImagePlaceholder').hidden = true;
        $('openElementImage').disabled = false;
        $('elementImageHint').hidden = false;
      });
      image.addEventListener('error', () => {
        if ($('elementImage') !== image) return;
        image.hidden = true;
        $('elementImagePlaceholder').hidden = false;
        $('openElementImage').disabled = true;
        $('elementImageHint').hidden = true;
        $('elementImageCaption').textContent = 'Das Probenfoto konnte nicht geladen werden.';
      });
      image.src = photo.src;
    }
  }
}
function refreshLearning() {
  $('reviewCount').textContent = `${store.openCount} offene Fehler · ${store.dueCount} fällig`;
  for (const card of document.querySelectorAll('[data-best]')) {
    const best = store.best(card.dataset.best, selectedPool(), Number($('count').value));
    card.textContent = best === null ? 'Dein Rekord: noch keiner' : `Dein Rekord: ${best} / ${$('count').value}`;
  }
  $('storageStatus').textContent = store.persistent ? '' : 'Speichern ist nicht verfügbar. Dein Fortschritt bleibt nur für diese Sitzung erhalten.';
  if (mode === 'correction' && !active()) {
    $('start').disabled = store.openCount + store.dueCount === 0;
    $('poolSummary').textContent = store.openCount + store.dueCount
      ? `${store.openCount} offene Fehler · ${store.dueCount} fällige Wiederholungen. Bis zu 10 Fragen aus Elementen und Lektionen.`
      : store.nextDueAt ? `Alles erledigt! Nächste Wiederholung: ${date(store.nextDueAt)}.` : 'Noch keine Fehler gespeichert. Starte ein Quiz oder eine Lektion.';
  }
  const best = store.best(mode, selectedPool(), Number($('count').value));
  $('best').textContent = best === null ? 'Dein Rekord: noch keiner' : `Dein Rekord: ${best} von ${$('count').value}`;
  if (mode === 'correction' && game?.finished) $('newRound').textContent = store.openCount + store.dueCount ? 'Neue Übungsrunde' : 'Zur Übungsübersicht';
  if ($('progressDialog').open) renderProgress();
}
function render() {
  const question = currentQuestion(game), answer = question && game.answers[game.index];
  const playing = Boolean(active()), pending = playing && !answer;
  const normal = Object.hasOwn(TOPICS, mode);
  const reading = mode === 'chemistry' && !game;
  document.body.classList.toggle('lessonReading', reading);
  document.body.classList.toggle('lessonCheck', Boolean(isLesson(question) || (mode === 'chemistry' && game)));
  $('workspace').querySelector('.sidebar').hidden = reading;
  $('lessonArea').hidden = !reading;
  if (reading) renderLessonView($('lessonArea'), lessonId, { ...store.lessonState, persistent: store.persistent }, { openLesson, startChecks, overview: showLessonOverview });
  $('nextLesson').hidden = mode !== 'chemistry' || !game?.finished || LESSONS.at(-1).id === lessonId;
  $('lessonOverview').hidden = mode !== 'chemistry' || !game?.finished;
  $('elementSearch').hidden = playing;
  if (playing && $('searchInput').value) { $('searchInput').value = ''; renderSearch(); }
  document.body.classList.toggle('quizActive', playing);
  document.body.classList.toggle('pendingFind', Boolean(pending && question.topic === 'find'));
  for (const card of document.querySelectorAll('[data-mode]')) {
    const chosen = card.dataset.mode === mode;
    card.classList.toggle('selected', chosen); card.setAttribute('aria-pressed', String(chosen));
  }
  $('settingsTitle').textContent = TOPICS[mode] ?? (mode === 'learn' ? 'Elemente entdecken' : mode === 'chemistry' ? 'Chemie verstehen' : 'Fehler & Wiederholen');
  $('poolField').hidden = !normal;
  $('countField').hidden = !normal;
  $('autoField').hidden = mode === 'learn' || mode === 'chemistry' || isLesson(question);
  $('reviewHelp').hidden = mode !== 'correction';
  $('best').hidden = !normal;
  $('resetRecords').hidden = !normal;
  $('resetRecords').disabled = playing;
  $('start').hidden = mode === 'learn' || mode === 'chemistry' || playing || Boolean(game?.finished);
  $('start').disabled = false;
  $('start').textContent = mode === 'correction' ? 'Übung starten' : 'Runde starten';
  $('restart').hidden = !playing;
  $('poolSummary').textContent = mode === 'chemistry' ? `${LESSON_BY_ID.get(lessonId)?.title ?? 'Chemie verstehen'} · ${game?.questions.length ?? 3} Fragen` : mode === 'learn' ? 'Alle 118 Elemente zum Entdecken.' : `${elementsInPool(selectedPool()).length} Elemente · ${$('count').value} Fragen`;
  $('quizStats').hidden = !playing;
  $('results').hidden = !game?.finished;
  $('questionBar').hidden = Boolean(game?.finished);
  $('next').hidden = !answer;
  $('next').textContent = game && game.index === game.questions.length - 1 ? 'Ergebnis ansehen' : 'Weiter';
  $('choices').hidden = !question || question.topic === 'find';
  $('choices').replaceChildren();
  $('feedback').textContent = '';
  $('feedback').className = '';
  $('correctionFeedback').textContent = '';
  $('questionCount').textContent = question ? `Frage ${game.index + 1} / ${game.questions.length}` : '';
  $('questionBar').dataset.questionId = question?.questionId ?? '';
  $('questionTopic').textContent = question ? questionTopic(question) : mode === 'learn' ? 'NEUGIER IST DER ANFANG' : $('settingsTitle').textContent;
  $('question').textContent = question ? questionText(question) : mode === 'learn' ? 'Welches Element interessiert dich?'
    : mode === 'correction' ? 'Aus Fehlern wird Wissen.' : 'Bereit für eine neue Entdeckung?';
  $('instructions').textContent = question ? question.topic === 'find'
    ? 'Wähle das Element im Periodensystem. Die Namen sind während der Frage ausgeblendet.' : isLesson(question) ? 'Wähle eine Antwort. Lies anschließend die Erklärung und gehe mit Weiter zur nächsten Frage.' : 'Wähle eine der vier Antworten. Das Periodensystem erscheint nach deiner Antwort.'
    : mode === 'learn' ? 'Wähle ein Element und lerne es näher kennen. Die Farben zeigen die Elementfamilien.'
      : mode === 'correction' ? 'Übe gespeicherte Fehler und fällige Wiederholungen aus Elementen und Lektionen.' : 'Wähle deine Elementauswahl und starte die Runde. Vorher kannst du die Elemente erkunden.';
  $('tableSection').hidden = mode === 'chemistry' || isLesson(question) || Boolean(pending && question.topic !== 'find');
  document.querySelector('.tableHelp').hidden = mode === 'chemistry' || isLesson(question);
  if (question) {
    $('points').textContent = `${score(game)} richtig`;
    $('progressText').textContent = `${game.answers.length} von ${game.questions.length} beantwortet`;
    $('progress').value = game.answers.length; $('progress').max = game.questions.length;
    for (const number of question.options) {
      const button = document.createElement('button');
      button.className = 'choice'; button.dataset.answer = number;
      button.textContent = optionText(question, number);
      button.disabled = Boolean(answer);
      if (answer && number === correctOption(question)) button.classList.add('correct');
      if (answer && !answer.correct && number === answer.selected) button.classList.add('wrong');
      button.addEventListener('click', () => submit(number)); $('choices').append(button);
    }
  }
  if (answer) {
    $('feedback').className = answer.correct ? 'good' : 'bad';
    $('feedback').textContent = answerFeedback(question, answer);
    $('correctionFeedback').textContent = transition;
  }
  const visibleProfile = mode !== 'chemistry' && !isLesson(question) && (mode === 'learn' || !pending);
  showProfile(visibleProfile ? selected : null);
  table.render({ concealed: Boolean(pending && question.topic === 'find'), pool: game?.pool ?? selectedPool(),
    answering: Boolean(pending && question.topic === 'find'), selected: visibleProfile ? selected : null, answer: isLesson(answer) ? null : answer });
  if (game?.finished) renderResults();
  refreshLearning();
}
function focusQuestion() {
  $('question').focus({ preventScroll: true });
  if (matchMedia('(max-width:760px)').matches) $('questionBar').scrollIntoView({ block: 'start' });
  else $('questionBar').scrollIntoView({ block: 'nearest' });
}
function setMode(nextMode) {
  if (mode === nextMode) return;
  stopTimer(); if (nextMode === 'chemistry') lessonId = null; mode = nextMode; game = null; selected = null; transition = ''; render();
  if (matchMedia('(max-width:760px)').matches) $('workspace').scrollIntoView({ block: 'start' });
}
function showLessonOverview() {
  stopTimer(); game = null; selected = null; lessonId = null; render();
  $('lessonHeading').focus();
}
function openLesson(id, sectionIndex = null) {
  if (!LESSON_BY_ID.has(id)) return;
  stopTimer(); game = null; selected = null; lessonId = id; store.openLesson(id); render();
  const target = sectionIndex === null ? $('lessonHeading') : $(`lesson-section-${sectionIndex}`).querySelector('h3');
  target.focus();
}
function startChecks() {
  stopTimer(); selected = null; transition = ''; recordMessage = '';
  game = createLessonGame(lessonId); render(); focusQuestion();
}
function startRound() {
  stopTimer(); selected = null; transition = ''; recordMessage = '';
  if (mode === 'correction') {
    const refs = store.selectReviews(); if (!refs.length) return;
    game = createPractice(refs);
  } else game = createGame(mode, selectedPool(), Number($('count').value));
  render(); focusQuestion();
}
function selectElement(number) {
  const question = currentQuestion(game);
  if (question && !game.answers[game.index]) {
    if (question.topic === 'find') submit(number);
    return;
  }
  selected = number; render(); table.reveal(number);
  if (matchMedia('(max-width:760px)').matches) $('tableScroll').scrollIntoView({ block: 'start' });
}
function submit(number) {
  const answer = answerGame(game, number);
  if (!answer) return;
  transition = store.recordAnswer(answer, game.practice) ?? '';
  selected = answer.number;
  if (mode === 'chemistry' && !game.practice && game.answers.length === game.questions.length) store.completeLesson(game);
  render(); if (!isLesson(answer)) table.reveal(selected);
  // The chosen button may have been replaced during render; keep keyboard focus on a useful control.
  $('next').focus({ preventScroll: true });
  if (matchMedia('(max-width:760px)').matches) $('questionBar').scrollIntoView({ block: 'start' });
  else $('questionBar').scrollIntoView({ block: 'nearest' });
  if (!isLesson(answer) && mode !== 'chemistry' && $('autoNext').checked && !document.hidden && !$('progressDialog').open && !$('elementImageDialog').open) timer = setTimeout(advance, AUTO_DELAY);
}
function advance() {
  stopTimer();
  if (!advanceGame(game)) return;
  selected = null; transition = '';
  if (game.finished) recordMessage = store.recordRound(game) ?? '';
  render();
  if (game.finished) {
    $('resultTitle').focus({ preventScroll: true });
    if (matchMedia('(max-width:760px)').matches) $('results').scrollIntoView({ block: 'start' });
  } else focusQuestion();
}
function renderResults() {
  $('resultTitle').textContent = `${score(game)} von ${game.questions.length} richtig`;
  $('recordMessage').textContent = recordMessage;
  $('resultSummary').textContent = game.practice
    ? `${store.openCount} offene Fehler · ${store.dueCount} Wiederholungen fällig. Künftige Termine findest du im Lernfortschritt.`
    : game.mode === 'chemistry' ? `${LESSON_BY_ID.get(game.lessonId).title} · Abgeschlossen. Offene Fehler bleiben zum Üben gespeichert.`
      : `${TOPICS[game.mode]} · ${poolLabel(game.pool)}. Jede Antwort ist ein Schritt weiter.`;
  const mistakes = game.answers.filter(a => !a.correct);
  $('mistakeList').replaceChildren(...mistakes.map(answer => {
    const item = document.createElement('li');
    item.textContent = `${questionLabel(answer)}: ${answerFeedback(answer, answer)}`;
    if (isLesson(answer)) {
      const data = LESSON_QUESTIONS.get(answer.questionId), lesson = LESSON_BY_ID.get(data.lessonId);
      const link = document.createElement('button'); link.className = 'secondary small'; link.textContent = 'Erklärung nachlesen';
      link.addEventListener('click', () => { mode = 'chemistry'; openLesson(lesson.id, data.sectionIndex); });
      item.append(document.createElement('br'), link);
    }
    return item;
  }));
  $('perfect').hidden = mistakes.length > 0;
  $('retry').hidden = !mistakes.length;
  $('newRound').textContent = mode === 'correction' ? 'Neue Übungsrunde' : mode === 'chemistry' ? 'Lektion erneut lesen' : 'Neue Runde';
}
function metric(label, value) {
  const item = document.createElement('div'), title = document.createElement('dt'), content = document.createElement('dd');
  title.textContent = label; content.textContent = value; item.append(title, content); return item;
}
function listSection(title, items, empty) {
  const section = document.createElement('section'), heading = document.createElement('h3'); heading.textContent = title; section.append(heading);
  if (!items.length) { const p = document.createElement('p'); p.className = 'muted'; p.textContent = empty; section.append(p); }
  else {
    const list = document.createElement('ul'); list.className = 'progressList';
    for (const text of items) { const li = document.createElement('li'); li.textContent = text; list.append(li); } section.append(list);
  }
  return section;
}
function renderProgress() {
  const scope = $('progressScope').value;
  const elements = scope === 'element';
  $('progressTopic').closest('label').hidden = !elements;
  $('progressPool').closest('label').hidden = !elements;
  const summary = store.summary({ kind: elements ? 'element' : scope ? 'lesson' : '',
    lessonId: scope.startsWith('lesson:') ? scope.slice(7) : '',
    topic: elements ? $('progressTopic').value : '', pool: elements ? $('progressPool').value : '' });
  const percent = (correct, total) => total ? `${Math.round(correct / total * 100)} % (${correct}/${total})` : 'Noch keine Antworten';
  const metrics = document.createElement('dl'); metrics.className = 'progressMetrics';
  metrics.append(metric('Richtige Antworten insgesamt', percent(summary.correct, summary.attempts)),
    metric('Letzte 100 Antworten · gewählter Filter', percent(summary.recentCorrect, summary.recentAttempts)),
    metric('Ausprobierte Fragen', `${summary.covered} von ${summary.available}`),
    metric('Normale Antworten / Übungsantworten', `${summary.attempts - summary.practice} / ${summary.practice}`));
  const label = questionLabel;
  const corrections = summary.mistakes.filter(e => e.status === 'correction');
  const reviews = summary.mistakes.filter(e => e.status === 'review').sort((a, b) => a.dueAt - b.dueAt);
  const completion = listSection('Lektionen · Teilnahme', LESSONS.filter(l => !scope.startsWith('lesson:') || l.id === scope.slice(7)).map(l => {
    const result = store.lessonState.entries[l.id];
    return `${l.title}: ${result ? `Abgeschlossen · zuletzt ${result.correct}/${result.total} richtig` : 'Noch nicht abgeschlossen'}`;
  }), 'Noch keine Lektionen.');
  completion.hidden = elements;
  $('progressContent').replaceChildren(metrics, completion,
    listSection('Offene Fehler', corrections.map(e => `${label(e)} – ${e.streak} von 2 richtig`), 'Keine offenen Fehler in dieser Auswahl.'),
    listSection('Geplante Wiederholungen', reviews.map(e => `${label(e)} – ${date(e.dueAt)}${e.dueAt <= Date.now() ? ' · jetzt fällig' : ''} · ${e.stage} von 7 Wiederholungen geschafft`), 'Keine geplanten Wiederholungen in dieser Auswahl.'),
    listSection('Letzte abgeschlossene Runden', summary.rounds.map(r => `${date(r.at)} · ${r.practice ? 'Übung' : r.mode === 'chemistry' ? LESSON_BY_ID.get(r.lessonId).title : TOPICS[r.mode]} · ${r.mode === 'chemistry' ? 'Lektion' : r.questions.some(isLesson) ? 'Gemischte Inhalte' : poolLabel(r.pool)} · ${r.correct}/${r.total} richtig`), 'Noch keine abgeschlossenen Runden.'));
  $('progressStorage').textContent = store.persistent ? 'Nur in diesem Browser gespeichert. Abdeckung zählt ausprobierte Fragen, nicht beherrschte Inhalte.' : 'Speichern ist nicht verfügbar. Diese Daten bleiben nur für die Sitzung erhalten.';
  $('practiceFromProgress').disabled = Boolean(active());
}
$('modeCards').addEventListener('click', event => {
  const card = event.target.closest('[data-mode]'); if (card) setMode(card.dataset.mode);
});
$('pool').addEventListener('change', () => { stopTimer(); game = null; selected = null; refillCounts(); render(); });
$('count').addEventListener('change', () => { stopTimer(); game = null; selected = null; render(); });
$('autoNext').addEventListener('change', () => { if (!$('autoNext').checked) stopTimer(); });
$('start').addEventListener('click', startRound);
$('next').addEventListener('click', advance);
$('restart').addEventListener('click', () => {
  stopTimer(); selected = null; transition = '';
  if (mode === 'correction') { startRound(); return; }
  if (game.practice) game = createPractice(game.questions, game.pool);
  else game = mode === 'chemistry' ? createLessonGame(lessonId) : createGame(mode, selectedPool(), Number($('count').value));
  render(); focusQuestion();
});
$('retry').addEventListener('click', () => {
  stopTimer();
  const refs = game.answers.filter(a => !a.correct).map(questionRef);
  game = createPractice(refs, game.pool); selected = null; transition = ''; recordMessage = '';
  render(); focusQuestion();
});
$('nextLesson').addEventListener('click', () => openLesson(LESSONS[LESSONS.findIndex(l => l.id === lessonId) + 1].id));
$('lessonOverview').addEventListener('click', showLessonOverview);
$('newRound').addEventListener('click', () => {
  if (mode === 'chemistry') { openLesson(lessonId); return; }
  if (mode === 'correction' && !store.selectReviews().length) { game = null; selected = null; render(); return; }
  startRound();
});
$('openElementImage').addEventListener('click', () => {
  const image = $('elementImage');
  if (image.hidden || !image.naturalWidth || $('openElementImage').disabled) return;
  stopTimer();
  const photo = ELEMENT_IMAGES[profileNumber];
  $('elementImageTitle').textContent = BY_NUMBER.get(profileNumber).name;
  $('enlargedElementImage').src = photo.src;
  $('enlargedElementImage').alt = photo.alt;
  $('enlargedElementCaption').textContent = photo.caption;
  $('enlargedElementAuthor').textContent = photo.author;
  $('enlargedElementSource').href = photo.source;
  $('enlargedElementLicense').textContent = photo.license;
  $('enlargedElementLicense').href = photo.licenseFile ?? photo.licenseUrl;
  $('elementImageDialog').querySelector('details').open = false;
  $('elementImageDialog').showModal();
  $('closeElementImage').focus({ preventScroll: true });
});
$('closeElementImage').addEventListener('click', () => $('elementImageDialog').close());
let imageBackdropPress = false;
function outsideImageDialog(event) {
  const rect = $('elementImageDialog').getBoundingClientRect();
  return event.target === $('elementImageDialog') && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom);
}
$('elementImageDialog').addEventListener('pointerdown', event => { imageBackdropPress = outsideImageDialog(event); });
$('elementImageDialog').addEventListener('click', event => {
  if (imageBackdropPress && outsideImageDialog(event)) $('elementImageDialog').close();
  imageBackdropPress = false;
});
$('elementImageDialog').addEventListener('close', () => {
  imageBackdropPress = false;
  if (!$('openElementImage').disabled && !$('elementInfo').hidden) $('openElementImage').focus({ preventScroll: true });
});
$('openProgress').addEventListener('click', () => { stopTimer(); renderProgress(); $('progressDialog').showModal(); });
$('closeProgress').addEventListener('click', () => $('progressDialog').close());
$('progressScope').addEventListener('change', renderProgress);
$('progressTopic').addEventListener('change', renderProgress);
$('progressPool').addEventListener('change', renderProgress);
$('practiceFromProgress').addEventListener('click', () => {
  if (active()) return; $('progressDialog').close(); setMode('correction'); $('start').focus({ preventScroll: true });
});
$('resetRecords').addEventListener('click', () => {
  if (active()) return; $('resetStatus').textContent = ''; $('resetDialog').showModal();
});
$('cancelReset').addEventListener('click', () => $('resetDialog').close());
for (const id of ['resetCurrent', 'resetAll']) $(id).addEventListener('click', () => {
  const okay = store.resetRecords(mode, selectedPool(), Number($('count').value), id === 'resetAll');
  if (okay) {
    $('resetDialog').close();
    if (game?.finished) { recordMessage = 'Rekorde zurückgesetzt.'; $('recordMessage').textContent = recordMessage; }
    refreshLearning();
  }
  else { $('resetStatus').textContent = 'Die Rekorde konnten nicht gelöscht werden. Sie bleiben erhalten.'; refreshLearning(); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) stopTimer(); else refreshLearning(); });
window.addEventListener('focus', refreshLearning);
setInterval(() => { if (!document.hidden) refreshLearning(); }, 60000);
render();
