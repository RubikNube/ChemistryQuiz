# Daten, Quellen und Lizenz

## Programm

ChemistryQuiz steht unter **GPL-3.0-or-later**, siehe [LICENSE](LICENSE).
Gestaltung, Quizabläufe und Lernregeln orientieren sich an WorldQuiz von Roland.
Die Palette und Interaktionskonventionen sind daraus adaptiert. Die Dateien
`scripts/build-pwa.mjs` und `scripts/service-worker.js` wurden aus WorldQuiz
übernommen und für ChemistryQuiz angepasst. Die ursprüngliche Lizenz bleibt erhalten.
WorldQuiz verweist für seine Gestaltung auf BayernQuiz (GPL-3.0-or-later).
Das Atomzeichen und die daraus gerenderten App-Icons wurden für ChemistryQuiz erstellt.
Es werden keine externen Schriftarten, Fotos oder Elementillustrationen geladen.

## Elementdaten

Die Namen, Symbole, Ordnungszahlen und Anordnung sind als lokaler,
manuell gepflegter Datensatz in `src/elements.js` enthalten. Referenzen:

- [IUPAC: Periodic Table of Elements](https://iupac.org/what-we-do/periodic-table-of-elements/)
  für Symbole, Ordnungszahlen, Perioden und Gruppen.
- [Gesellschaft Deutscher Chemiker: Chemie der Elemente](https://www.gdch.de/fileadmin/downloads/Service_und_Informationen/Presse_OEffentlichkeitsarbeit/Bilder/PSE-Jahr/Chemie_der_ElementeWeb.pdf)
  für deutsche Elementnamen und fachlichen Hintergrund.
- [Royal Society of Chemistry: Periodic Table](https://periodic-table.rsc.org/)
  als weiterführende fachliche Referenz zu Anwendungen und Eigenschaften.
- Jeder Elementsteckbrief verlinkt zusätzlich zum passenden deutschsprachigen
  Wikipedia-Artikel. Wikipedia-Inhalte werden nicht eingebettet oder abgerufen.

Die kurzen Lerntexte sind eigene Formulierungen; es wurden keine Beschreibungen,
Tabellenbilder oder Grafiken aus diesen Quellen übernommen. Der lokale Datensatz
und die Lerntexte werden mit dem Programm unter GPL-3.0-or-later bereitgestellt.
Stand der Zusammenstellung: 30. November 2026. Aktualisierungen erfolgen manuell;
es gibt keinen Live-Abgleich. Atomgewichte sind bewusst nicht enthalten.

## Darstellungs- und Lernkonventionen

Die Tabelle verwendet 18 Spalten mit Gruppen 1–18. Die Elemente 57–71 und 89–103
stehen jeweils vollständig in einer separaten Reihe. Ihre Gruppenwerte bleiben
unbesetzt; diese Darstellung entscheidet nicht über die wissenschaftliche
Diskussion zur Besetzung der Gruppe 3.

Die Farbkategorien dienen der Orientierung. Sie sind keine vollständige
Beschreibung chemischer Eigenschaften. Bor, Silicium, Germanium, Arsen, Antimon
und Tellur sind hier als Halbmetalle eingefärbt; Polonium als weiteres Metall.
Zink, Cadmium und Quecksilber sind für die Darstellung dem d-Block zugeordnet
und zusammen mit den Übergangsmetallen eingefärbt. Bei superschweren Elementen
folgen Farben und Familienfilter der Gruppenposition; viele Eigenschaften sind
nicht experimentell bestimmt. Insbesondere wird Oganesson nicht als bei
Raumtemperatur nachgewiesenes Gas dargestellt.

Die Familienfilter umfassen die Gruppen 1 (ohne Wasserstoff), 2, 17 und 18
sowie die vollständigen ausgelagerten Lanthanoid- und Actinoidreihen.
Die Begriffe Lanthanoide/Actinoide werden für die häufig auch als
Lanthanide/Actinide bezeichneten Reihen verwendet.
