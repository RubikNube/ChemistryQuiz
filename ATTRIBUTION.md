# Daten, Quellen und Lizenz

## Programm

ChemistryQuiz steht unter **GPL-3.0-or-later**, siehe [LICENSE](LICENSE).
Gestaltung, Quizabläufe und Lernregeln orientieren sich an WorldQuiz von Roland.
Die Palette und Interaktionskonventionen sind daraus adaptiert. Die Dateien
`scripts/build-pwa.mjs` und `scripts/service-worker.js` wurden aus WorldQuiz
übernommen und für ChemistryQuiz angepasst. Die ursprüngliche Lizenz bleibt erhalten.
WorldQuiz verweist für seine Gestaltung auf BayernQuiz (GPL-3.0-or-later).
Das Atomzeichen und die daraus gerenderten App-Icons wurden für ChemistryQuiz erstellt.
Es werden keine externen Schriftarten oder Bilder zur Laufzeit geladen.
Die lokal eingebundenen Elementfotos und ihre Lizenzen sind unten aufgeführt.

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
  Wikipedia-Artikel. Artikeltexte werden nicht eingebettet oder abgerufen.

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

## Chemie verstehen: Lerntexte und Molekülmodelle

Die sechs Lektionen in `src/lessons.js`, ihre Fragen, Antworterklärungen und die
SVG-Diagramme in `src/diagrams/` wurden für ChemistryQuiz erstellt und stehen
unter GPL-3.0-or-later. Es wurden keine Lehrbuchtexte übersetzt oder Grafiken
übernommen. Fachlicher Abgleich: 6. Dezember 2026. Referenzen stehen auch direkt
in jeder Lektion und werden nicht zur Laufzeit abgerufen:

- OpenStax Chemistry 2e: [Atomaufbau](https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism),
  [Formeln](https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas),
  [ionische und molekulare Verbindungen](https://openstax.org/books/chemistry-2e/pages/2-6-ionic-and-molecular-compounds),
  [Ionenbindung](https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding),
  [kovalente Bindung](https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding).
- OpenStax Chemistry 2e: [Molekülform und Polarität](https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity),
  [zwischenmolekulare Kräfte](https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces),
  [Festkörper](https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter),
  [Kohlenwasserstoffe](https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons),
  [Alkohole und Ether](https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers).
- OpenStax Biology 2e: [Kohlenhydrate](https://openstax.org/books/biology-2e/pages/3-2-carbohydrates),
  [Zellatmung](https://openstax.org/books/biology-2e/pages/7-introduction).
- NOAA: [The Atmosphere](https://www.noaa.gov/jetstream/atmosphere), für die
  ungefähren Volumenanteile von Stickstoff und Sauerstoff in trockener Luft.

Modellkonventionen: Kreise mit Elementsymbolen bezeichnen Atome, ein bis drei
Striche Einfach-, Doppel- oder Dreifachbindungen. Farben sind lediglich eine
Lesehilfe; Beschriftungen und Textbeschreibungen tragen dieselbe Information.
Die Zeichnungen zeigen keine maßstäblichen Atomgrößen oder Bindungslängen und
keine vollständigen Elektronenhüllen. Die Wasserzeichnung ist gewinkelt, CO₂
linear. Die flachen Methan- und Ethanolzeichnungen zeigen die Verknüpfungen;
Methans tetraedrische Raumform wird ausdrücklich im Text beschrieben.
Kochsalz wird als Ionengitter erklärt, nicht als abgegrenztes NaCl-Molekül.

## Elementfotos

Für die Elemente 1–99 sind 99 lokal gespeicherte Wikimedia-Commons-Fotos enthalten.
Die Bilder zeigen überwiegend Elementproben; Gasentladungsröhren und gekühlte Gase
sind entsprechend beschriftet. Promethium und Curium zeigen ausdrücklich
Verbindungen beziehungsweise eine Lösung, Francium ein Mineral mit Spuren des
Elements. Das Radonfoto zeigt einen durch Strahlung angeregten Leuchtschirm.
Für die Elemente 100–118 ist ein Platzhalter hinterlegt.

Alle Fotos wurden für ChemistryQuiz verkleinert (maximal 320 Pixel), von
Metadaten bereinigt und in WebP umgewandelt; der Bildausschnitt bleibt erhalten.
Die nachfolgend genannten Originaltitel, Urheber und Datumsangaben stammen von
den jeweiligen Commons-Dateiseiten. Die Fotos behalten ihre jeweilige Lizenz;
die GPL-Lizenz des Programms ersetzt diese Bildlizenzen nicht.

Vollständige Lizenztexte liegen auch offline bei:
[GFDL 1.2](licenses/GFDL-1.2.txt) und
[Free Art License 1.3](licenses/FAL-1.3.txt).
Die FAL-Fotos sind freie Werke: Kopieren, Weitergeben und Bearbeiten sind nach
den Bedingungen der Free Art License gestattet. Für die GFDL-Fotos gilt die
GNU Free Documentation License 1.2 gemäß dem Lizenzhinweis auf der Originalseite.

- **1 – Hydrogen discharge tube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2006-10-04 · [Original](https://commons.wikimedia.org/wiki/File:Hydrogen_discharge_tube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **2 – Helium discharge tube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2006-10-06 · [Original](https://commons.wikimedia.org/wiki/File:Helium_discharge_tube.jpg) · [GFDL 1.2](http://www.gnu.org/licenses/old-licenses/fdl-1.2.html).
- **3 – Purified lithium in an ampoule under argon, dark background.png** · AdvancedTinkering · 2026-08-09 · [Original](https://commons.wikimedia.org/wiki/File:Purified_lithium_in_an_ampoule_under_argon,_dark_background.png) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- **4 – Be-140g.jpg** · Alchemist-hp = Alchemist-hp (pse-mendelejew.de) · 2008-06-27 · [Original](https://commons.wikimedia.org/wiki/File:Be-140g.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **5 – Boron R105.jpg** · James L Marshall · 2013-01-08 16:11:12 · [Original](https://commons.wikimedia.org/wiki/File:Boron_R105.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **6 – Graphite-and-diamond-with-scale.jpg** · Robert M. Lavinsky · 2015-04-04 · [Original](https://commons.wikimedia.org/wiki/File:Graphite-and-diamond-with-scale.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **7 – Fluessiger Stickstoff.jpg** · Robin Müller · 2011-07-29 · [Original](https://commons.wikimedia.org/wiki/File:Fluessiger_Stickstoff.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **8 – Liquid oxygen in a beaker (cropped and retouched).jpg** · Staff Sgt. Nika Glover, U.S. Air Force · 2010-10-10 13:27:58 · [Original](https://commons.wikimedia.org/wiki/File:Liquid_oxygen_in_a_beaker_(cropped_and_retouched).jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:Liquid_oxygen_in_a_beaker_(cropped_and_retouched).jpg).
- **9 – Fluoro liquido a -196°C 1.jpg** · Fulvio314 · 2014-07-09 12:09:29 · [Original](https://commons.wikimedia.org/wiki/File:Fluoro_liquido_a_-196%C2%B0C_1.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **10 – Neon discharge tube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2006-10-06 · [Original](https://commons.wikimedia.org/wiki/File:Neon_discharge_tube.jpg) · [GFDL 1.2](http://www.gnu.org/licenses/old-licenses/fdl-1.2.html).
- **11 – Na (Sodium).jpg** · The original uploader was Dnn87 at English Wikipedia. · 2007-12-12 · [Original](https://commons.wikimedia.org/wiki/File:Na_(Sodium).jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **12 – CSIRO ScienceImage 2893 Crystalised magnesium.jpg** · Mark Fergus, CSIRO · 2005-12-12 · [Original](https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_2893_Crystalised_magnesium.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **13 – Aluminium-4.jpg** · Unbekannt; Quelle: images-of-elements.com · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Aluminium-4.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **14 – A piece of zone refined silicon.JPG** · Rasiel Suarez on behalf of Luciteria LLC · 2016-02-09 11:35:48 · [Original](https://commons.wikimedia.org/wiki/File:A_piece_of_zone_refined_silicon.JPG) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- **15 – Phosphor rot.jpg** · Tomihahndorf · 2006-03 · [Original](https://commons.wikimedia.org/wiki/File:Phosphor_rot.jpg) · [Public domain](https://commons.wikimedia.org/wiki/Template:PD-self).
- **16 – Sulfur - El Desierto mine, San Pablo de Napa, Daniel Campos Province, Potosí, Bolivia.jpg** · Ivar Leidus · 2021-03-16 · [Original](https://commons.wikimedia.org/wiki/File:Sulfur_-_El_Desierto_mine,_San_Pablo_de_Napa,_Daniel_Campos_Province,_Potos%C3%AD,_Bolivia.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- **17 – Chlorine in bottle.jpg** · W. Oelen · 2005-10-27 · [Original](https://commons.wikimedia.org/wiki/File:Chlorine_in_bottle.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **18 – Argon discharge tube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2006-10-06 · [Original](https://commons.wikimedia.org/wiki/File:Argon_discharge_tube.jpg) · [GFDL 1.2](http://www.gnu.org/licenses/old-licenses/fdl-1.2.html).
- **19 – Potassium-2.jpg** · Unknown authorUnknown author · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Potassium-2.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **20 – Calcium crystals in ampoule cropped.jpg** · Original upload by 范皓程 · 2023-12-09 · [Original](https://commons.wikimedia.org/wiki/File:Calcium_crystals_in_ampoule_cropped.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **21 – Scandium sublimed dendritic and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-06-13 · [Original](https://commons.wikimedia.org/wiki/File:Scandium_sublimed_dendritic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **22 – Titan-crystal bar.JPG** · Alchemist-hp (pse-mendelejew.de) · 2009-07-18 · [Original](https://commons.wikimedia.org/wiki/File:Titan-crystal_bar.JPG) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **23 – Vanadium crystal bar and 1cm3 cube.jpg** · Alchemist-hp (pse-mendelejew.de). · 2011-04-08 · [Original](https://commons.wikimedia.org/wiki/File:Vanadium_crystal_bar_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **24 – Chromium crystals and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-04-24 · [Original](https://commons.wikimedia.org/wiki/File:Chromium_crystals_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **25 – Manganese electrolytic and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-10-31 · [Original](https://commons.wikimedia.org/wiki/File:Manganese_electrolytic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **26 – Iron electrolytic and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-04-24 · [Original](https://commons.wikimedia.org/wiki/File:Iron_electrolytic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **27 – Kobalt electrolytic and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-09-19 · [Original](https://commons.wikimedia.org/wiki/File:Kobalt_electrolytic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **28 – Nickel electrolytic and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-09-19 · [Original](https://commons.wikimedia.org/wiki/File:Nickel_electrolytic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **29 – NatCopper.jpg** · Native_Copper_Macro_Digon3.jpg: “Jonathan Zander (Digon3)" derivative work: Materialscientist (talk) · 2009-07-06 11:05 · [Original](https://commons.wikimedia.org/wiki/File:NatCopper.jpg) · [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/).
- **30 – Zinc fragment sublimed and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-10-02 · [Original](https://commons.wikimedia.org/wiki/File:Zinc_fragment_sublimed_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **31 – Gallium bar cracked open to show crystal structure with scale 1.png** · Arònel123 · March 13 2026 · [Original](https://commons.wikimedia.org/wiki/File:Gallium_bar_cracked_open_to_show_crystal_structure_with_scale_1.png) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **32 – Polycrystalline-germanium.jpg** · Jurii · 2009-10-21 · [Original](https://commons.wikimedia.org/wiki/File:Polycrystalline-germanium.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **33 – Arsen 1a.jpg** · Arsen_1.jpg: Original uploader was Tomihahndorf at de.wikipedia derivative work: Materialscientist (talk) · 2009-12-16 03:26 · [Original](https://commons.wikimedia.org/wiki/File:Arsen_1a.jpg) · [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/).
- **34 – SeBlackRed.jpg** · W. Oelen · 2011-06-01 · [Original](https://commons.wikimedia.org/wiki/File:SeBlackRed.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **35 – Bromine vial in acrylic cube.jpg** · Alchemist-hp (pse-mendelejew.de) · 2009-07-10 · [Original](https://commons.wikimedia.org/wiki/File:Bromine_vial_in_acrylic_cube.jpg) · [CC BY-SA 3.0 de](https://creativecommons.org/licenses/by-sa/3.0/de/deed.en).
- **36 – Krypton discharge tube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2006-10-06 · [Original](https://commons.wikimedia.org/wiki/File:Krypton_discharge_tube.jpg) · [GFDL 1.2](http://www.gnu.org/licenses/old-licenses/fdl-1.2.html).
- **37 – Rubidium crystal.jpg** · 范皓程 · 2023-05-17 12:04:52 · [Original](https://commons.wikimedia.org/wiki/File:Rubidium_crystal.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **38 – Strontium dome.jpg** · 范皓程 · 2026-07-14 21:27:02 · [Original](https://commons.wikimedia.org/wiki/File:Strontium_dome.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **39 – Yttrium sublimed dendritic and 1cm3 cube.jpg** · Alchemist-hp (www.pse-mendelejew.de) · 2010-06-13 · [Original](https://commons.wikimedia.org/wiki/File:Yttrium_sublimed_dendritic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **40 – Zirconium crystal bar and 1cm3 cube.jpg** · Alchemist-hp (pse-mendelejew.de). · 2011-04-08 · [Original](https://commons.wikimedia.org/wiki/File:Zirconium_crystal_bar_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **41 – Niobium crystals and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-05-29 · [Original](https://commons.wikimedia.org/wiki/File:Niobium_crystals_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **42 – Molybdenum crystaline fragment and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-05-22 · [Original](https://commons.wikimedia.org/wiki/File:Molybdenum_crystaline_fragment_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **43 – Technetium-sample-cropped.jpg** · Marco Cardin · 2020-03-13, cropped 2021-08-31 · [Original](https://commons.wikimedia.org/wiki/File:Technetium-sample-cropped.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- **44 – Ruthenium a half bar.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-03-30 · [Original](https://commons.wikimedia.org/wiki/File:Ruthenium_a_half_bar.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **45 – Rhodium powder pressed melted.jpg** · Alchemist-hp (talk) www.pse-mendelejew.de derivative work: Purpy Pupple (talk) · 2009-08-23 · [Original](https://commons.wikimedia.org/wiki/File:Rhodium_powder_pressed_melted.jpg) · [CC BY-SA 3.0 de](https://creativecommons.org/licenses/by-sa/3.0/de/deed.en).
- **46 – Palladium (46 Pd).jpg** · Hi-Res Images of Chemical Elements · 2009-09-15 10:52:46 · [Original](https://commons.wikimedia.org/wiki/File:Palladium_(46_Pd).jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **47 – Silver crystal.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2009-07-25 · [Original](https://commons.wikimedia.org/wiki/File:Silver_crystal.jpg) · [CC BY-SA 3.0 de](https://creativecommons.org/licenses/by-sa/3.0/de/deed.en).
- **48 – Cadmium-crystal bar.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-10-31 · [Original](https://commons.wikimedia.org/wiki/File:Cadmium-crystal_bar.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **49 – Indium.jpg** · Nerdtalker · 2009-04-24 · [Original](https://commons.wikimedia.org/wiki/File:Indium.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **50 – Sn-Alpha-Beta.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2005-03-09 · [Original](https://commons.wikimedia.org/wiki/File:Sn-Alpha-Beta.jpg) · [CC BY-SA 3.0 de](https://creativecommons.org/licenses/by-sa/3.0/de/deed.en).
- **51 – Antimony-4.jpg** · Unknown authorUnknown author · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Antimony-4.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **52 – Tellurium2.jpg** · Unknown authorUnknown author · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Tellurium2.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **53 – Sample of iodine.jpg** · LHcheM · 2012-09-14 · [Original](https://commons.wikimedia.org/wiki/File:Sample_of_iodine.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **54 – Xenon discharge tube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2006-10-06 · [Original](https://commons.wikimedia.org/wiki/File:Xenon_discharge_tube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **55 – Cesium.jpg** · Dnn87 Contact email: Dnn87yahoo.dk · 2007-12-12 · [Original](https://commons.wikimedia.org/wiki/File:Cesium.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **56 – Barium dome.jpg** · 范皓程 · 2026-01-12 15:05:32 · [Original](https://commons.wikimedia.org/wiki/File:Barium_dome.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **57 – Lanthanum-2.jpg** · Jurii (Original uploader was Lanthanum-138 at en.wikipedia · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Lanthanum-2.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **58 – Cerium2.jpg** · Jurii · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Cerium2.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **59 – Praseodymium.jpg** · Jurii · 2009-08-11 · [Original](https://commons.wikimedia.org/wiki/File:Praseodymium.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **60 – Ultrapure neodymium under argon, 5 grams.jpg** · Hi-Res Images of Chemical Elements · 2009-11-07 15:02:53 · [Original](https://commons.wikimedia.org/wiki/File:Ultrapure_neodymium_under_argon,_5_grams.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **61 – Promethium(III) nitrate hydrate.jpg** · Darren M. Driscoll, Frankie D. White, Subhamay Pramanik, Jeffrey D. Einkauf, Bruce Ravel, Dmytro Bykov, Santanu Roy, Richard T. Mayes, Lætitia H. Delmau, Samantha K. Cary, Thomas Dyke, April Miller, Matt Silveira, Shelley M. VanCleve, Sandra M. Davern, Santa Jansone-Popova, Ilja Popovs & Alexander S. Ivanov · 2024-05-22 · [Original](https://commons.wikimedia.org/wiki/File:Promethium(III)_nitrate_hydrate.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **62 – Samarium-2.jpg** · Unknown authorUnknown author · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Samarium-2.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **63 – Europium.jpg** · Jurii · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Europium.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **64 – Gadolinium-4.jpg** · Unknown authorUnknown author · 2010-02-02 · [Original](https://commons.wikimedia.org/wiki/File:Gadolinium-4.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **65 – Terbium-2.jpg** · Unknown authorUnknown author · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Terbium-2.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **66 – Dy chips.jpg** · Materialscientist at en.wikipedia · 4 June 2009 (original upload date) · [Original](https://commons.wikimedia.org/wiki/File:Dy_chips.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **67 – Holmium2.jpg** · Unknown authorUnknown author · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Holmium2.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **68 – Erbium (68 Er).jpg** · Hi-Res Images of Chemical Elements · 2010-02-02 15:38:05 · [Original](https://commons.wikimedia.org/wiki/File:Erbium_(68_Er).jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **69 – Thulium sublimed dendritic and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-12-05 · [Original](https://commons.wikimedia.org/wiki/File:Thulium_sublimed_dendritic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **70 – Ytterbium-3.jpg** · Jurii · Unknown date · [Original](https://commons.wikimedia.org/wiki/File:Ytterbium-3.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **71 – Lutetium sublimed dendritic and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-12-04 · [Original](https://commons.wikimedia.org/wiki/File:Lutetium_sublimed_dendritic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **72 – Hf-crystal bar.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2009-04-20 · [Original](https://commons.wikimedia.org/wiki/File:Hf-crystal_bar.jpg) · [CC BY-SA 3.0 de](https://creativecommons.org/licenses/by-sa/3.0/de/deed.en).
- **73 – Tantalum single crystal and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-05-29 · [Original](https://commons.wikimedia.org/wiki/File:Tantalum_single_crystal_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **74 – Wolfram evaporated crystals and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-05-24 · [Original](https://commons.wikimedia.org/wiki/File:Wolfram_evaporated_crystals_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **75 – Rhenium single crystal bar and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-09-25 · [Original](https://commons.wikimedia.org/wiki/File:Rhenium_single_crystal_bar_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **76 – Osmium crystals.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-02-16 · [Original](https://commons.wikimedia.org/wiki/File:Osmium_crystals.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **77 – Iridium (77 Ir) (cropped).jpg** · Hi-Res Images of Chemical Elements · 2010-02-27 23:33:07 · [Original](https://commons.wikimedia.org/wiki/File:Iridium_(77_Ir)_(cropped).jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **78 – Platinum crystals.jpg** · Periodictableru · 2010-03-10 · [Original](https://commons.wikimedia.org/wiki/File:Platinum_crystals.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **79 – Gold-crystals.jpg** · Alchemist-hp (talk) www.pse-mendelejew.de · 2009-08-19 · [Original](https://commons.wikimedia.org/wiki/File:Gold-crystals.jpg) · [CC BY-SA 3.0 de](https://creativecommons.org/licenses/by-sa/3.0/de/deed.en).
- **80 – Pouring liquid mercury bionerd.jpg** · Bionerd · 2008 · [Original](https://commons.wikimedia.org/wiki/File:Pouring_liquid_mercury_bionerd.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **81 – Thallium pieces in ampoule.jpg** · W. Oelen · 2011-06-19 · [Original](https://commons.wikimedia.org/wiki/File:Thallium_pieces_in_ampoule.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **82 – Lead electrolytic and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-12-19 · [Original](https://commons.wikimedia.org/wiki/File:Lead_electrolytic_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **83 – Bismuth crystals and 1cm3 cube.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2010-12-20 · [Original](https://commons.wikimedia.org/wiki/File:Bismuth_crystals_and_1cm3_cube.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **84 – Polonium on brass sheet.jpg** · 范皓程 · 2025-07-28 11:54:59 · [Original](https://commons.wikimedia.org/wiki/File:Polonium_on_brass_sheet.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **85 – Glow from a sample of astatine (cropped).jpg** · NuclearAlex · Taken on 14 January 2026, 14:11:47 · [Original](https://commons.wikimedia.org/wiki/File:Glow_from_a_sample_of_astatine_(cropped).jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **86 – Radon-222 tube cropped.png** · Boborama · 11 January 2026, 22:33:58 · [Original](https://commons.wikimedia.org/wiki/File:Radon-222_tube_cropped.png) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- **87 – Francium (Element - 87) 1.jpg** · James St. John · 2024-09-28 12:43:39 · [Original](https://commons.wikimedia.org/wiki/File:Francium_(Element_-_87)_1.jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0).
- **88 – Radium226.jpg** · grenadier · 2010-09-18 23:23:42 · [Original](https://commons.wikimedia.org/wiki/File:Radium226.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **89 – Actinium sample (31481701837).png** · Oak Ridge National Laboratory · 2015 · [Original](https://commons.wikimedia.org/wiki/File:Actinium_sample_(31481701837).png) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0).
- **90 – Thorium sample 0.1g.jpg** · Alchemist-hp (talk) (www.pse-mendelejew.de) · 2006-11-05 · [Original](https://commons.wikimedia.org/wiki/File:Thorium_sample_0.1g.jpg) · [FAL](http://artlibre.org/licence/lal/en).
- **91 – Protactinium (Element - 91) 2.jpg** · James St. John · 2024-09-28 12:44:10 · [Original](https://commons.wikimedia.org/wiki/File:Protactinium_(Element_-_91)_2.jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0).
- **92 – HEUraniumC.jpg** · Unspecified · 1996-05-20 · [Original](https://commons.wikimedia.org/wiki/File:HEUraniumC.jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:HEUraniumC.jpg).
- **93 – Neptunium (Element - 93) 3.jpg** · Originally by James St. John, edited by Arònel123 · Made 28 September 2024, 12:44:40 unknown time zone, Published May 2, 2026 4:58PM +8:00UTC · [Original](https://commons.wikimedia.org/wiki/File:Neptunium_(Element_-_93)_3.jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0).
- **94 – Plutonium3.jpg** · U.S. Department of Energy · 1945 · [Original](https://commons.wikimedia.org/wiki/File:Plutonium3.jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:Plutonium3.jpg).
- **95 – Americium microscope.jpg** · Bionerd · 2010 · [Original](https://commons.wikimedia.org/wiki/File:Americium_microscope.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0).
- **96 – Curium-248.png** · Martyn Poliakoff · 2019-04-11 · [Original](https://commons.wikimedia.org/wiki/File:Curium-248.png) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- **97 – Berkelium metal.jpg** · Oak Ridge National Laboratory, US Department of Energy · circa 1971date QS:P,+1971-00-00T00:00:00Z/9,P1480,Q5727902 · [Original](https://commons.wikimedia.org/wiki/File:Berkelium_metal.jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:Berkelium_metal.jpg).
- **98 – Californium.jpg** · United States Department of Energy (see File:Einsteinium.jpg) · 2011-05-27 14:46:25 · [Original](https://commons.wikimedia.org/wiki/File:Californium.jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:Californium.jpg).
- **99 – Einsteinium.jpg** · Haire, R. G., US Department of Energy. Touched up by Materialscientist at en.wikipedia. · 2006 · [Original](https://commons.wikimedia.org/wiki/File:Einsteinium.jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:Einsteinium.jpg).
