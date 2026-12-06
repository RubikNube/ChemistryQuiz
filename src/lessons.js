// Original German learning texts; factual references are attached to each lesson.
const chemistry = page => `https://openstax.org/books/chemistry-2e/pages/${page}`;
const source = (title, url) => ({ title, url });
const basics = source('OpenStax: Ionic and Molecular Compounds', chemistry('2-6-ionic-and-molecular-compounds'));
const bonds = source('OpenStax: Covalent Bonding', chemistry('7-2-covalent-bonding'));
const geometry = source('OpenStax: Molecular Structure and Polarity', chemistry('7-6-molecular-structure-and-polarity'));
const forces = source('OpenStax: Intermolecular Forces', chemistry('10-1-intermolecular-forces'));
// Each option has its own explanation, including the correct answer.
function check(id, prompt, options, sectionIndex) {
  return { id, prompt, sectionIndex, options: options.map(([text, explanation], index) => ({ id: String(index), text, explanation })), correct: '0' };
}
export const LESSONS = [
  {
    id: 'bausteine', title: 'Atome, Elemente und Moleküle', subtitle: 'Was steckt in einem Glas Wasser?',
    goals: ['Atom, Element und Molekül unterscheiden', 'Moleküle und Verbindungen auseinanderhalten'],
    sections: [
      { title: 'Ein Element ist eine Atomsorte', paragraphs: [
        'Alles um uns herum besteht aus Teilchen. Für den Einstieg betrachten wir Atome: Sie haben einen Kern und eine Elektronenhülle. Die Protonenzahl im Kern bestimmt, zu welchem Element ein Atom gehört. Ein Atom mit acht Protonen ist immer ein Sauerstoffatom. Im Periodensystem ist diese Zahl die Ordnungszahl.',
        'Ein Element bezeichnet eine Atomsorte und auch einen Reinstoff aus dieser Atomsorte. Das Symbol O steht für Sauerstoff, H für Wasserstoff. Diese Symbole sind keine Abkürzungen beliebiger Stoffnamen: Wasser hat kein eigenes Elementsymbol, denn es ist kein Element.'
      ] },
      { title: 'Atome können sich verbinden', diagram: 'oxygen', paragraphs: [
        'Ein Molekül ist eine abgegrenzte Gruppe von mindestens zwei Atomen, die durch kovalente Bindungen zusammengehalten werden. Ein Sauerstoffmolekül besteht aus zwei Sauerstoffatomen: O₂. Im Modell stehen die Kreise für Atome und die Striche für Bindungen. Die Atome sind in Wirklichkeit keine starren, farbigen Kugeln.',
        'Ein Wassermolekül besteht dagegen aus zwei Wasserstoffatomen und einem Sauerstoffatom. Seine Formel lautet H₂O. Ein Glas Wasser enthält sehr viele solcher Moleküle; ein einzelnes Molekül ist mit bloßem Auge nicht sichtbar.'
      ] },
      { title: 'Verbindung oder Gemisch?', paragraphs: [
        'Eine chemische Verbindung enthält mindestens zwei verschiedene Elemente in einem bestimmten Verhältnis. Wasser ist deshalb eine Verbindung. Sauerstoff O₂ ist zwar ein Molekül, aber keine Verbindung verschiedener Elemente. Nicht jedes Molekül ist also eine chemische Verbindung.',
        'In einem Gemisch liegen mehrere Stoffe nebeneinander vor. Luft ist ein Gemisch, unter anderem aus Stickstoff und Sauerstoff. Ihre Moleküle bilden zusammen kein einziges großes Luftmolekül. Beim Mischen entstehen nicht automatisch neue chemische Bindungen. Frage dich im Alltag: Geht es um eine Atomsorte, einen bestimmten Stoff oder mehrere vermischte Stoffe?'
      ] }
    ],
    more: 'Nicht alle Stoffe bestehen aus einzelnen Molekülen. Metalle bilden ausgedehnte Strukturen; Kochsalz bildet ein Gitter aus geladenen Teilchen, den Ionen. Auch Atome desselben Elements können unterschiedliche Neutronenzahlen besitzen. Solche Varianten heißen Isotope, gehören aber weiterhin zum selben Element.',
    sources: [basics, source('OpenStax: Atomic Structure and Symbolism', chemistry('2-3-atomic-structure-and-symbolism'))],
    questions: [
      check('bausteine-element', 'Was legt fest, zu welchem Element ein Atom gehört?', [
        ['Die Zahl seiner Protonen', 'Die Protonenzahl ist die Ordnungszahl und bestimmt das Element.'],
        ['Die Zahl benachbarter Moleküle', 'Die Nachbarschaft verändert nicht die Protonenzahl und damit nicht das Element.'],
        ['Sein Aggregatzustand', 'Ein Element bleibt dasselbe Element, ob fest, flüssig oder gasförmig.'],
        ['Die Farbe des Modells', 'Modellfarben helfen beim Lesen, sind aber keine Eigenschaft, die das Element festlegt.']
      ]),
      check('bausteine-oxygen', 'Welche Beschreibung passt zu O₂?', [
        ['Ein Molekül aus zwei Atomen desselben Elements', 'O₂ besteht aus zwei gebundenen Sauerstoffatomen und ist keine Verbindung verschiedener Elemente.'],
        ['Ein einzelnes Sauerstoffatom', 'Das tiefgestellte 2 zeigt zwei Sauerstoffatome pro Molekül an.'],
        ['Eine Verbindung aus zwei verschiedenen Elementen', 'Beide Atome sind Sauerstoff; für eine Verbindung wären verschiedene Elemente nötig.'],
        ['Ein Gemisch aus Wasserstoff und Sauerstoff', 'Das Symbol O steht nur für Sauerstoff. Wasserstoff hätte das Symbol H.']
      ]),
      check('bausteine-mixture', 'Warum ist Luft ein Gemisch?', [
        ['Sie enthält mehrere unterschiedliche Stoffe', 'Stickstoff, Sauerstoff und weitere Gase liegen als verschiedene Stoffe nebeneinander vor.'],
        ['Jedes Luftmolekül enthält alle Elemente', 'Es gibt kein einheitliches Luftmolekül; Luft enthält unterschiedliche Teilchen.'],
        ['Alle Luftteilchen haben dieselbe Protonenzahl', 'Luft enthält verschiedene Elemente und damit unterschiedliche Protonenzahlen.'],
        ['Gemische müssen gasförmig sein', 'Auch feste und flüssige Stoffe können Gemische bilden, etwa Granit oder Salzwasser.']
      ])
    ]
  },
  {
    id: 'bindungen', title: 'Chemische Bindungen', subtitle: 'Was hält die Teilchen zusammen?',
    goals: ['Gemeinsame Elektronenpaare als Bindungsmodell verstehen', 'Moleküle von einem Ionengitter unterscheiden'],
    sections: [
      { title: 'Elektronen verbinden Atome', diagram: 'hydrogen', paragraphs: [
        'Die Elektronenhülle entscheidet wesentlich darüber, wie Atome Bindungen eingehen. Bei einer kovalenten Bindung teilen sich zwei Atome Elektronen. Ein gemeinsames Elektronenpaar bildet eine Einfachbindung. Im Wasserstoffmolekül H₂ teilen zwei Wasserstoffatome ein solches Paar; im Strukturmodell schreiben wir H–H.',
        'Das Teilen bedeutet nicht, dass die Elektronen still zwischen den Kernen liegen. Es ist ein vereinfachtes Modell für ihre Verteilung. Die Anziehung zwischen Kernen und Elektronen kann eine energetisch günstigere Anordnung ermöglichen als bei den getrennten Atomen. Atome haben dabei keine Absichten und wollen nichts erreichen.'
      ] },
      { title: 'Ein, zwei oder drei Paare', diagram: 'nitrogen', paragraphs: [
        'Atome können auch zwei oder drei Elektronenpaare teilen. Zwei Striche kennzeichnen eine Doppelbindung, drei eine Dreifachbindung. Im Sauerstoffmolekül wird eine Doppelbindung gezeichnet, im Stickstoffmolekül N₂ eine Dreifachbindung. Die Strichzahl zählt gemeinsame Paare und nicht die Zahl der Atome.',
        'Die Bindungen innerhalb eines Moleküls bestimmen mit, wie seine Atome angeordnet sind und wie es reagieren kann. Ein Strich auf Papier ist allerdings keine maßstäbliche Zeichnung: Moleküle haben räumliche Formen, und Elektronen lassen sich damit nur vereinfacht beschreiben.'
      ] },
      { title: 'Kochsalz ist kein einzelnes Molekül', paragraphs: [
        'Atome können Elektronen abgeben oder aufnehmen. Dadurch entstehen elektrisch geladene Teilchen, die Ionen heißen. Ein Natriumion Na⁺ ist positiv geladen, ein Chloridion Cl⁻ negativ. Entgegengesetzte Ladungen ziehen sich an. Im festen Kochsalz bilden sehr viele solcher Ionen ein ausgedehntes Gitter.',
        'Die Formel NaCl beschreibt das Zahlenverhältnis eins zu eins im Gitter. Sie bezeichnet kein abgegrenztes NaCl-Molekül. Das ist ein wichtiger Unterschied zu H₂O: Bei Wasser zählt die Formel Atome in einem Molekül, bei Kochsalz das Verhältnis der Ionen. Ein Kristall ist deshalb nicht einfach ein sehr großes Wassermolekül mit anderen Atomen.'
      ] }
    ],
    more: 'Auch zwischen ganzen Molekülen wirken Anziehungskräfte. Diese sind von den kovalenten Bindungen innerhalb der Moleküle zu unterscheiden. Beim Verdampfen von Wasser werden vor allem Anziehungen zwischen Wassermolekülen überwunden; die H–O-Bindungen bleiben dabei normalerweise erhalten.',
    sources: [bonds, basics, source('OpenStax: Ionic Bonding', chemistry('7-1-ionic-bonding')), forces],
    questions: [
      check('bindungen-pair', 'Wofür steht ein Strich in H–H?', [
        ['Für ein gemeinsames Elektronenpaar', 'Eine Einfachbindung wird durch einen Strich dargestellt und entspricht einem gemeinsamen Elektronenpaar.'],
        ['Für ein zusätzliches Wasserstoffatom', 'Atome werden durch Elementsymbole dargestellt, nicht durch Bindungsstriche.'],
        ['Für einen Protonenaustausch', 'Kovalente Bindungen betreffen Elektronen; die Atomkerne tauschen dabei keine Protonen aus.'],
        ['Für ein ganzes Ionengitter', 'H–H zeigt ein einzelnes Molekül aus zwei Atomen, kein Gitter.']
      ]),
      check('bindungen-triple', 'Wie viele Elektronenpaare teilen die Atome in einer Dreifachbindung?', [
        ['Drei', 'Eine Dreifachbindung entspricht drei gemeinsamen Elektronenpaaren.'],
        ['Eins', 'Ein gemeinsames Paar wäre eine Einfachbindung.'],
        ['Zwei', 'Zwei gemeinsame Paare wären eine Doppelbindung.'],
        ['Sechs', 'Drei Paare enthalten sechs Elektronen, aber nur drei Paare.']
      ]),
      check('bindungen-salt', 'Was beschreibt NaCl im festen Kochsalz?', [
        ['Das Verhältnis von Natrium- zu Chloridionen im Gitter', 'NaCl gibt das Ionenverhältnis eins zu eins an; der Kristall besteht nicht aus einzelnen NaCl-Molekülen.'],
        ['Ein Molekül aus zwei neutralen Atomen', 'Im festen Kochsalz liegen geladene Ionen in einem Gitter vor.'],
        ['Ein Gemisch ohne Anziehung zwischen Teilchen', 'Kochsalz ist eine Verbindung; entgegengesetzt geladene Ionen ziehen sich an.'],
        ['Zwei gleiche Atomsorten', 'Na und Cl stehen für verschiedene Elemente.']
      ])
    ]
  },
  {
    id: 'formeln', title: 'Formeln verstehen', subtitle: 'Eine kleine Zahl mit großer Bedeutung',
    goals: ['Elementsymbole und tiefgestellte Zahlen lesen', 'Atomzahl und Molekülzahl unterscheiden'],
    sections: [
      { title: 'Die Formel als Stückliste', diagram: 'water', paragraphs: [
        'Eine Molekülformel zeigt, welche Atomsorten in einem Molekül vorkommen und wie viele Atome jeweils dazugehören. H₂O enthält H für Wasserstoff und O für Sauerstoff. Die tiefgestellte 2 gehört nur zum unmittelbar davorstehenden H. Ohne tiefgestellte Zahl ist eine 1 gemeint: zwei H-Atome und ein O-Atom.',
        'Beim Zählen addierst du die Anzahlen: Ein Wassermolekül enthält insgesamt drei Atome. Die Formel sagt dagegen nicht, dass Wasser zwei Teile Wasserstoffgas mit einem Teil Sauerstoffgas vermischt enthält. Die Atome sind chemisch gebunden und bilden einen Stoff mit eigenen Eigenschaften.'
      ] },
      { title: 'Vorne zählen, unten zusammensetzen', paragraphs: [
        'In 2 H₂O steht die große 2 vor der Formel für zwei Wassermoleküle. Zusammen enthalten sie vier Wasserstoffatome und zwei Sauerstoffatome, also sechs Atome. Die Zusammensetzung jedes einzelnen Moleküls bleibt unverändert. Eine Zahl vor der Formel vervielfacht die ganze Formel.',
        'Änderst du dagegen eine tiefgestellte Zahl, beschreibst du eine andere Zusammensetzung. H₂O₂ ist Wasserstoffperoxid und nicht einfach eine größere Portion Wasser. Lies deshalb immer zuerst die Elementsymbole und ihre kleinen Zahlen; beachte danach eine mögliche Zahl vor der Formel.'
      ] },
      { title: 'Die Reihenfolge der Buchstaben zählt', diagram: 'carbon-dioxide', paragraphs: [
        'Ein Elementsymbol beginnt mit einem Großbuchstaben und kann einen Kleinbuchstaben enthalten. Co steht für Cobalt, während CO für Kohlenstoffmonoxid mit Kohlenstoff und Sauerstoff steht. CO₂ beschreibt ein Molekül mit einem Kohlenstoffatom und zwei Sauerstoffatomen: insgesamt drei Atome.',
        'Eine Summenformel ist noch kein vollständiger Bauplan. Sie zeigt die Stückliste, aber nicht alle Bindungen und räumlichen Anordnungen. Verschiedene Stoffe können dieselbe Summenformel haben. Strukturformeln ergänzen deshalb, welche Atome miteinander verbunden sind. Unsere Diagramme machen einige dieser Bindungen sichtbar.'
      ] }
    ],
    more: 'Bei komplizierteren Formeln können Klammern ganze Gruppen zusammenfassen. Das ist hier noch nicht nötig. Für Moleküle reichen zunächst zwei Fragen: Welche Symbole sind vorhanden, und wie viele Atome gehören zu jedem Symbol? Eine Summenformel allein verrät weder Farbe noch Geruch oder Gefährlichkeit eines Stoffes.',
    sources: [source('OpenStax: Chemical Formulas', chemistry('2-4-chemical-formulas')), basics],
    questions: [
      check('formeln-water', 'Wie viele Atome enthält ein einzelnes H₂O-Molekül insgesamt?', [
        ['Drei', 'Zwei Wasserstoffatome plus ein Sauerstoffatom ergeben drei Atome.'],
        ['Zwei', 'Die 2 zählt nur die Wasserstoffatome; das Sauerstoffatom kommt hinzu.'],
        ['Vier', 'Ohne tiefgestellte Zahl steht O für genau ein Sauerstoffatom, nicht für zwei.'],
        ['Ein Atom', 'Ein Molekül ist eine Einheit, kann aber mehrere Atome enthalten.']
      ]),
      check('formeln-coefficient', 'Wie viele Wasserstoffatome stecken zusammen in 2 H₂O?', [
        ['Vier', 'Zwei Moleküle mit je zwei H-Atomen enthalten zusammen vier Wasserstoffatome.'],
        ['Zwei', 'Das wäre die H-Atomzahl in nur einem Wassermolekül.'],
        ['Drei', 'Die Zahl vor der Formel wird multipliziert, nicht zur kleinen Zahl addiert.'],
        ['Sechs', 'Sechs ist die Gesamtzahl aller Atome einschließlich Sauerstoff; gefragt sind nur H-Atome.']
      ]),
      check('formeln-co2', 'Welche Zusammensetzung hat ein CO₂-Molekül?', [
        ['Ein Kohlenstoffatom und zwei Sauerstoffatome', 'Die kleine 2 bezieht sich auf O; bei C ist eine 1 gemeint.'],
        ['Zwei Kohlenstoffatome und ein Sauerstoffatom', 'Die kleine 2 steht hinter O und zählt deshalb Sauerstoffatome.'],
        ['Ein Cobaltatom und zwei Sauerstoffatome', 'Cobalt heißt Co mit kleinem o. Hier stehen die zwei Symbole C und O.'],
        ['Zwei Moleküle Kohlenstoffmonoxid', 'Zwei CO-Moleküle schreibt man 2 CO. CO₂ ist ein Molekül mit anderer Zusammensetzung.']
      ])
    ]
  },
  {
    id: 'wasser', title: 'Wasser', subtitle: 'Warum Form und Anziehung wichtig sind',
    goals: ['Die gewinkelte Form von Wasser erkennen', 'Verdampfen von einer chemischen Zerlegung unterscheiden'],
    sections: [
      { title: 'Drei Atome, eine gewinkelte Form', diagram: 'water', paragraphs: [
        'H₂O kennst du jetzt als Stückliste: zwei Wasserstoffatome und ein Sauerstoffatom. Die Atome liegen jedoch nicht auf einer geraden Linie. Die beiden H–O-Bindungen schließen einen Winkel von ungefähr 104,5 Grad ein. Das Molekül ist gewinkelt. Eine flache Zeichnung kann diese Form andeuten, ist aber kein vollständiges Modell der Elektronenhülle.',
        'Die Bindungselektronen sind ungleich verteilt: Sauerstoff zieht sie stärker an als Wasserstoff. Dadurch trägt die Sauerstoffseite eine negative Teilladung, die Wasserstoffseiten positive Teilladungen. Das gesamte Molekül bleibt elektrisch neutral. Teilladungen sind keine vollständigen Ionenladungen.'
      ] },
      { title: 'Moleküle ziehen einander an', paragraphs: [
        'Weil Wasser gewinkelt ist, gleichen sich die Ladungsverteilungen nicht gegenseitig aus. Es ist ein polares Molekül. Benachbarte Wassermoleküle können sich anziehen und Wasserstoffbrücken bilden. Diese Anziehung zwischen Molekülen ist von den kovalenten H–O-Bindungen innerhalb eines Moleküls zu unterscheiden.',
        'Beim Erhitzen bewegen sich die Teilchen stärker. Für das Verdampfen muss Energie aufgebracht werden, um Anziehungen zwischen ihnen zu überwinden. Im Wasserdampf liegen weiterhin H₂O-Moleküle vor. Kochen zerlegt Wasser unter gewöhnlichen Bedingungen nicht in Wasserstoff und Sauerstoff.'
      ] },
      { title: 'Vom Eiswürfel zum Lösungsmittel', paragraphs: [
        'Im Eis bilden die Wassermoleküle ein relativ offenes Netzwerk. Deshalb ist gewöhnliches Eis weniger dicht als flüssiges Wasser und schwimmt darauf. Beim Schmelzen verändert sich die Anordnung der Moleküle; die Moleküle selbst behalten ihre chemische Zusammensetzung.',
        'Wasser kann viele Ionen und polare Stoffe gut umgeben und lösen, beispielsweise Kochsalz. Es ist trotzdem kein Lösungsmittel für alles: Öl mischt sich schlecht mit Wasser. Eine Stoffeigenschaft wie Löslichkeit entsteht aus dem Zusammenspiel vieler Teilchen, nicht allein aus dem Zählen der Atome in einer Formel.'
      ] }
    ],
    more: 'CO₂ besitzt ebenfalls polare Bindungen, ist aber linear und symmetrisch. Dort heben sich die Bindungsdipole auf. Für die Polarität eines ganzen Moleküls sind deshalb sowohl die Bindungen als auch die räumliche Form entscheidend. Eine chemische Zerlegung von Wasser ist möglich, benötigt aber einen anderen Vorgang als bloßes Verdampfen.',
    sources: [geometry, forces, source('OpenStax: The Solid State of Matter', chemistry('10-5-the-solid-state-of-matter'))],
    questions: [
      check('wasser-shape', 'Welche Form hat ein Wassermolekül?', [
        ['Gewinkelt', 'Die H–O-Bindungen schließen ungefähr 104,5 Grad ein; Wasser ist nicht linear.'],
        ['Eine gerade Linie', 'Eine lineare Form passt etwa zu CO₂, aber nicht zu Wasser.'],
        ['Ein Ionengitter', 'Ein einzelnes Wassermolekül besteht aus drei kovalent gebundenen Atomen.'],
        ['Eine Kette aus vielen Sauerstoffatomen', 'H₂O enthält nur ein Sauerstoffatom und zwei Wasserstoffatome.']
      ]),
      check('wasser-boiling', 'Was geschieht beim gewöhnlichen Verdampfen von Wasser?', [
        ['H₂O-Moleküle gehen in die Gasphase über', 'Vor allem Anziehungen zwischen Molekülen werden überwunden; ihre H–O-Bindungen bleiben erhalten.'],
        ['Die Moleküle zerfallen in H₂ und O₂', 'Eine solche chemische Zerlegung ist etwas anderes als Verdampfen.'],
        ['Sauerstoffatome werden zu Wasserstoffatomen', 'Ein Zustandswechsel verändert weder Protonenzahlen noch Elemente.'],
        ['Es entsteht grundsätzlich Wasserstoffperoxid', 'Verdampfen verändert die Zusammensetzung nicht zu H₂O₂.']
      ]),
      check('wasser-ice', 'Warum schwimmt gewöhnliches Eis auf flüssigem Wasser?', [
        ['Sein offenes Netzwerk macht es weniger dicht', 'Die Moleküle sind im Eis so angeordnet, dass bei gleicher Masse mehr Volumen benötigt wird.'],
        ['Jedes Molekül verliert ein Sauerstoffatom', 'Beim Gefrieren bleibt die Zusammensetzung H₂O erhalten.'],
        ['Eis besteht hauptsächlich aus eingeschlossener Luft', 'Die geringere Dichte entsteht schon durch die Anordnung der Wassermoleküle.'],
        ['Gefrorene Atome haben keine Masse mehr', 'Auch im festen Zustand behalten die Teilchen ihre Masse.']
      ])
    ]
  },
  {
    id: 'luft', title: 'Unsere Luft', subtitle: 'Ein unsichtbares Gemisch entdecken',
    goals: ['Stickstoff, Sauerstoff und CO₂ unterscheiden', 'Molekülformeln mit dem Alltag verbinden'],
    sections: [
      { title: 'Meistens atmen wir Stickstoff ein', diagram: 'nitrogen', paragraphs: [
        'Trockene Luft besteht ungefähr zu 78 Prozent aus Stickstoff und zu 21 Prozent aus Sauerstoff, jeweils nach Volumen. Der Rest enthält unter anderem Argon und Kohlenstoffdioxid. Wasserdampf kommt in wechselnden Anteilen hinzu. Luft hat also keine einzelne chemische Formel.',
        'Stickstoff liegt überwiegend als N₂ vor: Zwei Stickstoffatome sind durch eine Dreifachbindung verbunden. Dieses Molekül ist unter Alltagsbedingungen vergleichsweise reaktionsträge. Stickstoffatome sind zwar wichtige Bausteine von Lebewesen, Menschen können den eingeatmeten molekularen Stickstoff aber nicht einfach als Nährstoff nutzen.'
      ] },
      { title: 'Sauerstoff als Molekül', diagram: 'oxygen', paragraphs: [
        'Der Sauerstoff in der Luft liegt überwiegend als O₂ vor. Im einfachen Bindungsmodell zeichnen wir eine Doppelbindung zwischen den beiden Atomen. N₂ und O₂ sind Moleküle eines jeweiligen Elements, keine Verbindungen aus verschiedenen Elementen.',
        'Bei der Zellatmung wird Sauerstoff für Reaktionen genutzt, die dem Körper nutzbare Energie bereitstellen. Auch viele Verbrennungen benötigen ihn. Sauerstoff selbst ist dabei nicht der Brennstoff. Die tiefgestellte 2 bleibt wichtig: Ein O-Atom und ein O₂-Molekül sind unterschiedliche Teilchen.'
      ] },
      { title: 'Ein kleines Molekül mit Kohlenstoff', diagram: 'carbon-dioxide', paragraphs: [
        'Kohlenstoffdioxid, kurz CO₂, besteht aus einem Kohlenstoffatom zwischen zwei Sauerstoffatomen. Das Molekül ist linear; im Modell stehen zwei Doppelbindungen. Anders als O₂ enthält CO₂ verschiedene Elemente und ist damit eine chemische Verbindung.',
        'CO₂ entsteht unter anderem bei der Zellatmung und bei vollständiger Verbrennung kohlenstoffhaltiger Stoffe. Pflanzen nutzen es bei der Fotosynthese als Kohlenstoffquelle. Sein Anteil an der Luft ist viel kleiner als der von Stickstoff und Sauerstoff. Das macht seine Wirkung als Treibhausgas jedoch nicht bedeutungslos: Mengenanteil und Wirkung sind unterschiedliche Fragen.'
      ] }
    ],
    more: 'Argon liegt in der Luft überwiegend als einzelne Atome vor, nicht als zweiatomiges Molekül. Es gehört zu den Edelgasen. Die vertraute Faustregel „Gase bestehen aus zweiatomigen Molekülen“ ist deshalb falsch. Auch die Zahl der Atome verrät den Stoff nicht: Sowohl N₂ als auch O₂ haben zwei Atome, unterscheiden sich aber in der Atomsorte und ihren Eigenschaften.',
    sources: [source('NOAA: The Atmosphere', 'https://www.noaa.gov/jetstream/atmosphere'), bonds, geometry, source('OpenStax: Cellular Respiration', 'https://openstax.org/books/biology-2e/pages/7-introduction')],
    questions: [
      check('luft-main', 'Welcher Stoff macht den größten Anteil trockener Luft aus?', [
        ['Stickstoff', 'Stickstoff macht ungefähr 78 Prozent trockener Luft aus.'],
        ['Sauerstoff', 'Sauerstoff ist lebenswichtig, macht aber nur ungefähr 21 Prozent trockener Luft aus.'],
        ['Kohlenstoffdioxid', 'CO₂ kommt in deutlich kleineren Anteilen vor als Stickstoff oder Sauerstoff.'],
        ['Wasserdampf', 'Trockene Luft wird ohne Wasserdampf betrachtet; in feuchter Luft schwankt sein Anteil.']
      ]),
      check('luft-compound', 'Welches dieser Teilchen ist ein Molekül aus verschiedenen Elementen?', [
        ['CO₂', 'CO₂ enthält Kohlenstoff und Sauerstoff und gehört zu den chemischen Verbindungen.'],
        ['N₂', 'N₂ besteht nur aus Stickstoffatomen, also aus einem Element.'],
        ['O₂', 'O₂ besteht nur aus Sauerstoffatomen, also aus einem Element.'],
        ['Ar', 'Ar steht hier für ein einzelnes Argonatom, nicht für ein Molekül aus verschiedenen Elementen.']
      ], 2),
      check('luft-nitrogen', 'Welche Bindung zeigt das einfache Strukturmodell von N₂?', [
        ['Eine Dreifachbindung', 'Die beiden Stickstoffatome teilen drei Elektronenpaare.'],
        ['Eine Einfachbindung', 'Eine Einfachbindung hätte nur ein gemeinsames Elektronenpaar.'],
        ['Ein Gitter aus Natriumionen', 'N ist Stickstoff; Natrium hat das Symbol Na. N₂ ist ein Molekül.'],
        ['Keine Bindung zwischen den Atomen', 'Die beiden Stickstoffatome sind im Molekül miteinander verbunden.']
      ], 0)
    ]
  },
  {
    id: 'kohlenstoff', title: 'Kohlenstoff im Alltag', subtitle: 'Von Erdgas bis Traubenzucker',
    goals: ['Methan, Ethanol und Glucose wiedererkennen', 'Zusammensetzung und Struktur unterscheiden'],
    sections: [
      { title: 'Methan: ein einfacher Anfang', diagram: 'methane', paragraphs: [
        'Kohlenstoff kann in vielen neutralen organischen Molekülen vier Bindungen eingehen. Kohlenstoffatome können sich zudem miteinander verbinden. So entstehen Ketten, Ringe und eine große Vielfalt von Stoffen. Organische Chemie beschäftigt sich vor allem mit solchen Kohlenstoffverbindungen.',
        'Methan CH₄ enthält ein Kohlenstoffatom und vier Wasserstoffatome. Es ist ein Hauptbestandteil von Erdgas. Im räumlichen Molekül zeigen die vier Bindungen zu den Ecken eines Tetraeders. Unsere flache Skizze zeigt nur, welche Atome verbunden sind; sie bedeutet nicht, dass Methan ein flaches Kreuz ist.'
      ] },
      { title: 'Ethanol: eine zusätzliche Atomgruppe', diagram: 'ethanol', paragraphs: [
        'Ethanol hat die Summenformel C₂H₆O. Die Schreibweise CH₃–CH₂–OH macht einen Teil der Struktur sichtbar: Zwei Kohlenstoffatome sind verbunden; am Ende sitzt eine OH-Gruppe. Diese Gruppe heißt Hydroxygruppe. Ethanol gehört deshalb zur Stoffklasse der Alkohole.',
        'Ein Molekül enthält zwei C-, sechs H- und ein O-Atom, also neun Atome. Ethanol wird beispielsweise als Lösungsmittel eingesetzt. Das zusätzliche Sauerstoffatom und die Anordnung der Atome verändern die Eigenschaften gegenüber Kohlenwasserstoffen. Die Summenformel allein legt diese Anordnung noch nicht eindeutig fest.'
      ] },
      { title: 'Glucose: mehr Atome, andere Aufgaben', paragraphs: [
        'Glucose heißt auch Traubenzucker und hat die Formel C₆H₁₂O₆. Ein Molekül enthält sechs Kohlenstoff-, zwölf Wasserstoff- und sechs Sauerstoffatome. Insgesamt sind das 24 Atome. Glucose ist ein Einfachzucker und spielt als Energieträger im Stoffwechsel eine wichtige Rolle.',
        'Auch Fructose hat die Summenformel C₆H₁₂O₆. Trotzdem sind Glucose und Fructose verschiedene Stoffe: Ihre Atome sind unterschiedlich angeordnet. Solche Stoffe mit gleicher Summenformel und unterschiedlicher Struktur heißen Isomere. Zum Erkennen eines Stoffes braucht man also manchmal mehr als eine Stückliste.'
      ] }
    ],
    more: 'Glucose liegt in wässriger Lösung überwiegend in Ringformen vor. Eine Kettenzeichnung allein würde dieses Verhalten nicht vollständig zeigen. Die Molekülmodelle dieser Lektionen sind bewusst ausgewählt: Bindungsstriche erklären die Verknüpfung, während eine räumliche Beschreibung ergänzt, was die flache Zeichnung nicht zeigt.',
    sources: [source('OpenStax: Hydrocarbons', chemistry('20-1-hydrocarbons')), source('OpenStax: Alcohols and Ethers', chemistry('20-2-alcohols-and-ethers')), source('OpenStax: Carbohydrates', 'https://openstax.org/books/biology-2e/pages/3-2-carbohydrates')],
    questions: [
      check('kohlenstoff-methane', 'Welche Formel hat Methan?', [
        ['CH₄', 'Methan besteht aus einem Kohlenstoffatom und vier Wasserstoffatomen.'],
        ['CO₂', 'CO₂ ist Kohlenstoffdioxid und enthält Sauerstoff statt Wasserstoff.'],
        ['C₂H₆O', 'C₂H₆O ist die Summenformel von Ethanol, nicht von Methan.'],
        ['H₂O', 'H₂O ist Wasser und enthält kein Kohlenstoffatom.']
      ]),
      check('kohlenstoff-ethanol', 'Welche Atomgruppe kennzeichnet Ethanol als Alkohol?', [
        ['Die OH-Gruppe', 'Die Hydroxygruppe –OH ist die charakteristische Gruppe der Alkohole.'],
        ['Ein einzelnes Stickstoffatom', 'Ethanol enthält laut C₂H₆O überhaupt keinen Stickstoff.'],
        ['Eine Na⁺-Gruppe', 'Natriumionen gehören nicht zum Ethanolmolekül.'],
        ['Ein O₂-Molekül am Kettenende', 'Die OH-Gruppe enthält Sauerstoff und Wasserstoff, kein angehängtes Sauerstoffmolekül.']
      ]),
      check('kohlenstoff-isomers', 'Warum können Glucose und Fructose trotz gleicher Summenformel verschiedene Stoffe sein?', [
        ['Ihre Atome sind unterschiedlich angeordnet', 'Gleiche Atomanzahlen können zu verschiedenen Strukturen gehören; solche Stoffe heißen Isomere.'],
        ['Eine Summenformel zählt keine Atome', 'Die Summenformel zählt Atome, zeigt aber nicht ihre vollständige Verknüpfung.'],
        ['Fructose enthält kein Kohlenstoffatom', 'Beide Formeln enthalten sechs Kohlenstoffatome.'],
        ['Gleiche Summenformeln bedeuten immer denselben Stoff', 'Eine gleiche Summenformel reicht zur eindeutigen Stoffbestimmung nicht immer aus.']
      ])
    ]
  }
];
export const LESSON_BY_ID = new Map(LESSONS.map(lesson => [lesson.id, lesson]));
export const LESSON_QUESTIONS = new Map(LESSONS.flatMap(lesson => lesson.questions.map((question, index) => [question.id, { ...question, sectionIndex: question.sectionIndex ?? index, lessonId: lesson.id }])));
