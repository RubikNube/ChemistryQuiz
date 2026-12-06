# ChemistryQuiz

Eine deutschsprachige Lernanwendung für Chemie: alle 118 Elemente entdecken,
Namen, Symbole und Ordnungszahlen üben und Moleküle im Alltag verstehen.
Technik und Gestaltung orientieren sich an WorldQuiz: HTML, CSS und JavaScript,
keine npm-Abhängigkeiten, kein Backend und kein Konto.

## Lokal starten

Node.js **24 oder neuer** und Python 3 werden benötigt.

```sh
npm test
npm run build
npm run serve:dist
```

Anschließend [localhost:8000](http://localhost:8000/) öffnen. Die App über HTTP
aufrufen, damit JavaScript-Module und Offline-Unterstützung funktionieren.
Nach Quelländerungen erneut bauen. `dist/` ist generiert und wird nicht eingecheckt.

## Lernen und spielen

**Elemente entdecken** startet ohne Wertung mit dem vollständigen Periodensystem. Ein Klick
zeigt Name, Symbol, Ordnungszahl, Periode, Gruppe, einen kurzen Lerntext und einen
Wikipedia-Link. Die Farben markieren Elementfamilien. Kleine, lokal gespeicherte
Fotos ergänzen den Steckbrief. Für die Elemente 1–99 sind Fotos enthalten; die
Elemente 100–118 zeigen einen ausdrücklichen Platzhalter. Die Bilder zeigen meist
Proben des Elements. Verbindungen, Mineralien, gekühlte Gase und Gasentladungen
sind ausdrücklich beschriftet. Bildunterschrift und aufklappbarer Bildnachweis nennen
Motiv, Urheber, Quelle und Lizenz. Auch die Fotos sind offline verfügbar.
Auf kleinen Bildschirmen
bleibt die Anordnung erhalten und lässt sich vertikal und horizontal scrollen. Alle Elemente
sind per Tab erreichbar und mit Enter oder Leertaste auswählbar. Pfeiltasten
wechseln zwischen Elementen in der jeweiligen Richtung.
Über **Element suchen** findest du Elemente nach deutschem Namen, Symbol oder
exakter Ordnungszahl. Die Suche ignoriert Groß-/Kleinschreibung und Akzente und
zeigt auch Teiltreffer; exakte Namen und Symbole stehen zuerst. Ein Klick auf einen
Treffer oder Enter im Suchfeld öffnet den Steckbrief und zeigt das Element in der
Tabelle. Escape oder **Suche löschen** leert die Suche. Während einer Quizrunde
ist die Suche ausgeblendet und wird geleert.

- **Elemente finden**: Ein deutscher Elementname wird genannt. Wähle die passende
  Tabellenzelle. Namen sind bis zur Antwort auch in den zugänglichen Beschriftungen
  ausgeblendet; Symbole und Ordnungszahlen bleiben sichtbar.
- **Elementsymbole**: Wähle aus vier Symbolen das passende zum genannten Element.
- **Ordnungszahlen**: Wähle aus vier Zahlen die Protonenzahl des genannten Elements.

Bei beiden Auswahlquizzen bleiben Tabelle und Steckbrief bis zur Antwort verborgen.
Die Ablenkantworten stammen aus derselben Elementauswahl. Standard: erste 20
Elemente, zehn Fragen. Außerdem sind die ersten 36, alle 118 und sechs
Familienfilter verfügbar. Wasserstoff gehört nicht zum Alkalimetallfilter.
Fragenanzahl: 5, 10, 15, 20 oder alle, soweit der Pool dies erlaubt.
Ein Element wiederholt sich innerhalb einer normalen Runde nicht. Auf dem Desktop
bleibt die Frage in einer angehefteten linken Spalte sichtbar, während du durch
das Periodensystem scrollst. Die Tabelle lässt sich unabhängig von der Infobox
vertikal und horizontal scrollen; ihr Scrollbereich ist auf 65 % der Fensterhöhe
begrenzt, auch auf kleinen Bildschirmen. Auf Bildschirmen bis 760 Pixel Breite
sind Tabelle und Infobox untereinander angeordnet. Sobald ein Element ausgewählt
ist, erhält die Tabelle 50 % der aktuellen Fensterhöhe. Die kompakte Infobox mit
Foto neben der Überschrift scrollt darunter unabhängig; auch ausgeklappte
Bildnachweise bleiben innerhalb der verfügbaren Höhe. Die Auswahl hält die Tabelle im Blick und
setzt den Scrollstand der Infobox bei einem anderen Element zurück.
Ein Klick auf das Foto öffnet eine größere Ansicht mit Bildunterschrift und
Bildnachweis. Die vorhandenen Bilder werden ohne Beschnitt bis zu ihrer natürlichen
Größe angezeigt. Schließen geht über ×, Escape oder einen Klick außerhalb des
Dialogs; anschließend liegt der Tastaturfokus wieder auf dem Foto.
Bei wenig Fensterhöhe lässt sich die linke Spalte
unabhängig scrollen.

Nur die erste gültige Antwort zählt. Rückmeldung nennt Name, Symbol und Ordnungszahl;
anschließend kann die Tabelle erkundet werden. **Weiter** zeigt die nächste Frage,
**Ergebnis ansehen** beendet die Runde. Die standardmäßig aktive Automatik geht
nach 1,6 Sekunden weiter und lässt sich abschalten. Öffnen eines Fotos oder des Lernfortschritts,
Verlassen des Tabs oder Abschalten der Automatik stoppt den aktuellen Timer;
anschließend geht es manuell weiter. Neue Antworten nutzen wieder die eingestellte
Automatik. **Neu starten** startet eine frische normale Runde; bei Fehlerübungen
bleibt deren vollständiger Fragensatz erhalten. Im Modus **Fehler & Wiederholen**
wird beim Neustart aus den aktuell verfügbaren Fragen gewählt.

Modus-, Pool- und Fragenzahlwechsel beenden eine laufende Runde. Die erneute Auswahl
des bereits aktiven Modus verändert die Runde nicht. Neuladen verwirft die Runde,
behält aber bereits gespeicherte Antworten. Die Einstellungen starten nach dem
Neuladen wieder mit ihren Standardwerten.

## Chemie verstehen

**Chemie verstehen** bietet sechs frei zugängliche Lektionen für erwachsene
Einsteiger: Atome/Elemente/Moleküle, Bindungen, Formeln, Wasser, Luft und
Kohlenstoff im Alltag. Die vorgeschlagene Reihenfolge ist optional. Jede Lektion
enthält Lernziele, drei kurze Abschnitte, Alltagserklärungen, beschriftete
2D-Molekülmodelle, aufklappbare Vertiefung und Quellenlinks. Die Modelle sind
vereinfachte eigene SVG-Zeichnungen; Atomgrößen und Bindungslängen sind nicht
maßstäblich. Texte beschreiben die Modelle zusätzlich ohne Farbabhängigkeit.

**Wissen prüfen** stellt drei Fragen mit je vier gemischten Antwortmöglichkeiten.
Nur die erste Antwort zählt. Jede Auswahl erhält eine Erklärung; **Weiter**
geht manuell zur nächsten Frage. Während der Checks bleiben die Lektion und
das Periodensystem verborgen. Im Ergebnis lassen sich Fehler erneut üben,
zugehörige Erklärungen nachlesen und weitere Lektionen öffnen.

**Abgeschlossen** bedeutet, dass alle drei Fragen beantwortet wurden, unabhängig
von der Punktzahl. Die zuletzt erreichte Punktzahl wird getrennt angezeigt;
Fehler bleiben im gemeinsamen Wiederholungssystem. Wiederholungen verändern
nicht die Teilnahmeanzeige. Lektionen vergeben keine persönlichen Rekorde.
Nach dem ersten Öffnen einer Lektion startet die App beim Neuladen in der
Lektionsübersicht mit **Weiterlernen**. Angefangene Checks starten erneut;
bereits gezählte Antworten bleiben erhalten. Alle Lektionen und Diagramme
funktionieren offline; nur externe Quellenlinks brauchen Internet.

## Fortschritt und Wiederholungen

Alles bleibt in diesem Browser. Themen werden getrennt gespeichert: Symbol und
Ordnungszahl desselben Elements sowie jede Lektionsfrage sind verschiedene Lernfragen. Antworten zählen
sofort, auch wenn eine Runde später abgebrochen wird. **Lernfortschritt** zeigt
Gesamtgenauigkeit, passende Antworten aus den letzten 100 Antworten, Abdeckung,
normale und Übungsantworten, Fehler, Termine und bis zu 20 passende Runden aus den
letzten 100 abgeschlossenen Runden. Abdeckung zählt ausprobierte Fragen, keine
nachgewiesene Beherrschung. Der Inhaltsfilter zeigt alle Inhalte, nur Elemente, alle Lektionen oder eine einzelne
Lektion. Themen- und Elementpoolfilter stehen in der Elementansicht zur Verfügung
und sind unabhängig von der Runde. Die Teilnahme an Lektionen wird separat angezeigt.

Falsche Antworten werden als Fehler gespeichert. Zwei aufeinanderfolgende richtige
Antworten korrigieren einen Fehler. Danach folgen Wiederholungen nach **1, 3, 7,
14, 30, 30 und 30 Tagen**. Nach sieben erfolgreichen fälligen Wiederholungen
verschwindet die Frage aus der Wiederholungsliste; ihre Statistik bleibt erhalten.
Eine falsche Antwort startet die gesamte Folge neu. Frühe richtige Antworten
ändern den Termin nicht. Termine werden ab der tatsächlichen Antwort berechnet;
ein Tag entspricht 24 Stunden. Maßgeblich ist die Geräteuhr; es gibt keine
Benachrichtigungen.

**Fehler & Wiederholen** mischt bis zu zehn Fragen aus allen Elementthemen und Lektionsfragen:
zuerst Fehler ohne richtige Antwort, dann Fehler mit einer richtigen Antwort,
dann die ältesten fälligen Wiederholungen. Gleiche Prioritäten werden gemischt.
Der Fragensatz steht beim Start fest. Die Verfügbarkeit aktualisiert sich bei
Tab-Rückkehr und jede Minute im sichtbaren Tab. Ohne verfügbare Fragen zeigt die
App gegebenenfalls den nächsten Termin. **Fehler wiederholen** im Ergebnis übt
nur die Fehler dieser Runde, auch wenn es nur einer ist. Auch normale Runden
können Fehler korrigieren und fällige Wiederholungen erfüllen.

Persönliche Rekorde zählen nur richtige Antworten abgeschlossener normaler Runden,
getrennt nach Thema, Elementauswahl und Fragenanzahl. Fehlerübungen und abgebrochene
Runden erhalten keine Rekordwertung. Rekorde lassen sich nach Bestätigung für die
aktuelle Auswahl oder insgesamt zurücksetzen; Lernstatistik und Fehler bleiben.
Während einer Runde ist dies deaktiviert.

localStorage verwendet versionierte Schlüssel `chemistryQuiz:progress`,
`chemistryQuiz:mistakes` (je Version 2), `chemistryQuiz:records` und
`chemistryQuiz:lessons` (je Version 1). Bestehende Version-1-Fortschritts- und
Fehlerdaten werden beim Laden einzeln migriert; Zähler, Runden, Korrekturserien
und Wiederholungstermine bleiben erhalten. Element-Rekordschlüssel bleiben gleich. Ungültige gespeicherte Einträge
werden ignoriert. Falls Speicherung scheitert, arbeitet die App für die Sitzung
weiter und zeigt einen Hinweis. Browserdaten löschen entfernt den Lernstand.
WorldQuiz-Daten bleiben unverändert; es gibt keine Übernahme oder Synchronisierung.

## Offline und Installation

Nach dem ersten vollständigen Laden über HTTPS oder localhost speichert ein
Service Worker alle App-Dateien inklusive Elementdaten. Externe Wikipedia- und
Quellenlinks benötigen Internet. Unterstützende Browser bieten **App installieren**;
andere können eine eigene Installation über ihr Menü anbieten. In einer bereits
als App geöffneten Ansicht bleibt der Installationsknopf verborgen.
Auf iOS im Teilen-Menü **Zum Home-Bildschirm** wählen.
Direktes Öffnen per `file://` oder Ausliefern von `src/` unterstützt die
Offlineinstallation nicht; immer den gebauten Inhalt von `dist/` verwenden.

Jeder Build erhält einen Inhalts-Hash. Eine neue Version wartet, bis alle
App-Fenster und Browser-Tabs der App geschlossen sind. Beim nächsten Öffnen wird
sie aktiv; laufende Runden werden nicht durch Updates unterbrochen.
Alte Caches dieser App und dieses Pfades werden erst bei Aktivierung der neuen
Version gelöscht. Andere Anwendungen bleiben erhalten. Offline funktionieren
Quiz, Fortschritt, Fehler und Wiederholungen weiterhin.

## GitHub Pages

Der Workflow `.github/workflows/pages.yml` testet und baut bei Push auf `main`
oder manuellem Start. Im Repository unter **Settings → Pages → Source**
**GitHub Actions** auswählen. Anschließend den Code pushen oder den Workflow
starten. Diese Einrichtung veröffentlicht noch nichts von allein aus der lokalen
Arbeitskopie. Alle App-URLs sind relativ und funktionieren unter einem
Repository-Unterpfad wie `/ChemistryQuiz/`.

## Prüfung und Datenpflege

`npm test` prüft Daten, Pools, Quizabläufe, Lernspeicherung und Offline-Build.
Für Browserprüfungen zusätzlich einen lokalen Server und einen separaten
Chromium-Prozess starten:

```sh
chromium --headless --remote-debugging-port=9224 --user-data-dir=/tmp/chemistryquiz-browser about:blank
npm run test:browser -- http://localhost:8000/ http://127.0.0.1:9224
```

Der Browser-Smoke-Test verwendet das Chrome DevTools Protocol über die in Node
enthaltene WebSocket-API; es sind keine Test-Abhängigkeiten erforderlich.
Er prüft die drei Quizmodi, Antworten ohne verratende Beschriftungen, Ergebnisse,
Fehlerübungen, alle sechs Lektionen, gemischte Wiederholungen, Tastatur, mobile
Darstellung, gespeicherten Fortschritt und Offline-Reload.
Screenshots werden im System-Temporärverzeichnis gespeichert.

`npm run test:pwa -- http://127.0.0.1:9224` startet zusätzlich einen temporären
lokalen Server für `dist/` und prüft Manifest, vollständigen Offline-Cache,
Offline-Start und gespeicherte Antworten unter `/` und `/ChemistryQuiz/`.
Der Test simuliert außerdem ein Update während einer Runde und prüft die
Aktivierung nach Schließen aller App-Fenster sowie die Trennung der Caches.
Dafür denselben separaten Chromium-Prozess verwenden; ein zusätzlicher Server
ist für diesen Test nicht nötig.

Elemente und eigene Lerntexte stehen in `src/elements.js`; Lektionen mit stabilen
Lektions-/Frage-IDs und fachlichen Quellen in `src/lessons.js`. Eigene Diagramme
liegen in `src/diagrams/`; Bildbeschreibungen stehen in `src/lesson-view.js`.
Fragen werden über `src/questions.js` gemeinsam aufgelöst. Die Speicherung
unterscheidet `{ kind: 'element', topic, number }` und
`{ kind: 'lesson', questionId }`. Veröffentlichte IDs bei Textkorrekturen beibehalten,
damit Lernstand und Wiederholungen weiterhin zugeordnet werden können.
Element- und Lektionsdaten werden nicht zur Laufzeit aus dem Internet abgerufen.
Änderungen gegen die verlinkten fachlichen Quellen prüfen und danach Datenprüfungen,
Build und Browsercheck ausführen.

Siehe [ATTRIBUTION.md](ATTRIBUTION.md) für Quellen und Darstellungskonventionen.
Lizenz: [GPL-3.0-or-later](LICENSE).
