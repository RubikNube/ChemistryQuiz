// Factual reference: IUPAC periodic table. German names: GDCh (see ATTRIBUTION.md).
// Descriptions are original learning notes, not quotations.
const rows = `H|Wasserstoff|Wasser enthält Wasserstoff und Sauerstoff. Wasserstoff hat nur ein Proton im Kern.
He|Helium|Helium wird als Füllgas für Ballons verwendet und gehört zu den Edelgasen.
Li|Lithium|Lithiumverbindungen werden in vielen wiederaufladbaren Akkus verwendet.
Be|Beryllium|Beryllium ist ein leichtes Metall. Seine Stäube sind giftig.
B|Bor|Borverbindungen stecken zum Beispiel in hitzebeständigem Borosilikatglas.
C|Kohlenstoff|Diamant und Graphit bestehen beide aus Kohlenstoff, haben aber unterschiedliche Strukturen.
N|Stickstoff|Der größte Teil der Luft besteht aus Stickstoff. Das Symbol N kommt von Nitrogenium.
O|Sauerstoff|Sauerstoff ist für unsere Atmung wichtig und unterstützt viele Verbrennungen.
F|Fluor|Fluor ist ein sehr reaktives Halogen. Fluoride werden in Zahnpasta eingesetzt.
Ne|Neon|Neon kann in Gasentladungsröhren rötlich-orange leuchten.
Na|Natrium|Kochsalz enthält Natriumionen und Chloridionen. Metallisches Natrium reagiert heftig mit Wasser.
Mg|Magnesium|Magnesium ist ein Leichtmetall und brennt mit sehr hellem Licht.
Al|Aluminium|Aluminium wird für Folien, Getränkedosen und leichte Bauteile verwendet.
Si|Silicium|Silicium ist ein wichtiger Halbleiter für Computerchips und Solarzellen.
P|Phosphor|Phosphate sind Bestandteile der DNA und werden als Pflanzennährstoffe benötigt.
S|Schwefel|Elementarer Schwefel ist gelb. Schwefelverbindungen kommen auch in Proteinen vor.
Cl|Chlor|Chlor gehört zu den Halogenen. Chlorid ist ein Bestandteil von Kochsalz.
Ar|Argon|Argon ist ein Edelgas und wird beim Schweißen als Schutzgas verwendet.
K|Kalium|Kaliumionen helfen bei der Funktion von Nerven und Muskeln.
Ca|Calcium|Calciumverbindungen sind wichtige Bestandteile von Knochen, Zähnen und Kalkstein.
Sc|Scandium|Scandium kann Aluminiumlegierungen besondere Festigkeit verleihen.
Ti|Titan|Titan ist leicht und korrosionsbeständig. Es wird unter anderem für Implantate verwendet.
V|Vanadium|Vanadium wird als Legierungsbestandteil verwendet, um Eigenschaften von Stahl zu verändern.
Cr|Chrom|Chrom verleiht vielen rostfreien Stählen ihre Korrosionsbeständigkeit.
Mn|Mangan|Mangan ist für die Stahlherstellung wichtig und kommt in Batteriematerialien vor.
Fe|Eisen|Eisen ist der Hauptbestandteil von Stahl. Das Symbol Fe stammt von Ferrum.
Co|Cobalt|Cobaltverbindungen können Glas und Keramik blau färben.
Ni|Nickel|Nickel wird in Legierungen und Batterien verwendet und kann Kontaktallergien auslösen.
Cu|Kupfer|Kupfer leitet Strom sehr gut und wird häufig für elektrische Leitungen verwendet.
Zn|Zink|Eine Zinkschicht schützt Eisen vor Korrosion. Dieses Verfahren heißt Verzinken.
Ga|Gallium|Gallium schmilzt schon knapp oberhalb der üblichen Raumtemperatur.
Ge|Germanium|Germanium ist ein Halbleiter und wird auch in der Infrarotoptik verwendet.
As|Arsen|Arsen gehört zu den Halbmetallen. Viele seiner Verbindungen sind stark giftig.
Se|Selen|Selen ist in kleinen Mengen ein lebenswichtiges Spurenelement, in größeren Mengen jedoch giftig.
Br|Brom|Brom ist bei Raumtemperatur flüssig und gehört zu den Halogenen.
Kr|Krypton|Krypton ist ein Edelgas und wird in speziellen Lampen eingesetzt.
Rb|Rubidium|Rubidium ist ein sehr reaktives Alkalimetall.
Sr|Strontium|Strontiumsalze können Feuerwerk rot färben.
Y|Yttrium|Yttriumverbindungen werden unter anderem in Leuchtstoffen und speziellen Keramiken eingesetzt.
Zr|Zirconium|Zirconium ist korrosionsbeständig und wird in speziellen technischen Werkstoffen verwendet.
Nb|Niob|Niob wird in Stahllegierungen und supraleitenden Materialien eingesetzt.
Mo|Molybdän|Molybdän wird als Legierungsbestandteil für hoch belastbare Stähle verwendet.
Tc|Technetium|Technetium hat keine stabilen Isotope. Ein Isotop wird in der medizinischen Bildgebung verwendet.
Ru|Ruthenium|Ruthenium gehört zu den Platinmetallen und kann als Katalysator dienen.
Rh|Rhodium|Rhodium wird unter anderem in Fahrzeugkatalysatoren eingesetzt.
Pd|Palladium|Palladium gehört zu den Platinmetallen und wird häufig als Katalysator verwendet.
Ag|Silber|Silber leitet elektrischen Strom sehr gut. Sein Symbol Ag kommt von Argentum.
Cd|Cadmium|Cadmium wurde in bestimmten Akkus und Pigmenten eingesetzt. Es ist giftig.
In|Indium|Indiumverbindungen werden für transparente, elektrisch leitfähige Beschichtungen verwendet.
Sn|Zinn|Zinn wird in Loten und als schützende Beschichtung von Weißblech verwendet.
Sb|Antimon|Antimon gehört zu den Halbmetallen. Sein Symbol Sb stammt von Stibium.
Te|Tellur|Tellur wird in bestimmten Halbleitern und Solarzellen verwendet.
I|Iod|Iod wird für Schilddrüsenhormone benötigt. Iodiertes Speisesalz hilft bei der Versorgung.
Xe|Xenon|Xenon ist ein Edelgas und wird unter anderem in besonders hellen Lampen eingesetzt.
Cs|Cäsium|Die Definition der Sekunde beruht auf einer bestimmten Übergangsfrequenz von Cäsium-133.
Ba|Barium|Bariumsulfat kann als Röntgenkontrastmittel dienen, weil es sich kaum in Wasser löst.
La|Lanthan|Lanthan gehört zur hier ausgelagerten Reihe der Lanthanoide.
Ce|Cer|Ceroxid wird unter anderem zum Polieren von Glas eingesetzt.
Pr|Praseodym|Praseodym gehört zu den Lanthanoiden und wird in speziellen Legierungen verwendet.
Nd|Neodym|Neodym wird für besonders starke Permanentmagnete eingesetzt.
Pm|Promethium|Promethium gehört zu den Lanthanoiden und hat keine stabilen Isotope.
Sm|Samarium|Samarium wird zusammen mit Cobalt für temperaturbeständige Magnete verwendet.
Eu|Europium|Europiumverbindungen werden als Leuchtstoffe eingesetzt.
Gd|Gadolinium|Bestimmte Gadoliniumverbindungen werden als Kontrastmittel in der Magnetresonanztomografie verwendet.
Tb|Terbium|Terbiumverbindungen werden unter anderem für grüne Leuchtstoffe eingesetzt.
Dy|Dysprosium|Dysprosium kann die Eigenschaften bestimmter Permanentmagnete verbessern.
Ho|Holmium|Holmium gehört zu den Lanthanoiden und wird in bestimmten Lasermaterialien verwendet.
Er|Erbium|Erbium wird zur Verstärkung von Lichtsignalen in Glasfasern verwendet.
Tm|Thulium|Thulium ist ein seltenes Lanthanoid und wird in speziellen Lasern eingesetzt.
Yb|Ytterbium|Ytterbium wird unter anderem in Lasern und in der Forschung an Atomuhren verwendet.
Lu|Lutetium|Lutetium ist das letzte Element der hier dargestellten Lanthanoidreihe.
Hf|Hafnium|Hafniumverbindungen werden unter anderem in der Mikroelektronik verwendet.
Ta|Tantal|Tantal ist korrosionsbeständig und wird für bestimmte Kondensatoren verwendet.
W|Wolfram|Wolfram besitzt einen besonders hohen Schmelzpunkt und wird für hitzefeste Bauteile verwendet.
Re|Rhenium|Rhenium wird in hitzebeständigen Legierungen für Turbinen eingesetzt.
Os|Osmium|Osmium ist ein sehr dichtes Metall und gehört zu den Platinmetallen.
Ir|Iridium|Iridium ist ein sehr korrosionsbeständiges Platinmetall.
Pt|Platin|Platin wird für Schmuck und als Katalysator verwendet.
Au|Gold|Gold ist ein Edelmetall. Sein Symbol Au stammt von Aurum.
Hg|Quecksilber|Quecksilber ist bei Raumtemperatur flüssig und giftig.
Tl|Thallium|Thallium ist ein Metall. Viele seiner Verbindungen sind hochgiftig.
Pb|Blei|Blei ist ein dichtes, giftiges Metall und wird unter anderem in Bleiakkus verwendet.
Bi|Bismut|Bismut wird unter anderem in Legierungen mit niedrigem Schmelzpunkt verwendet.
Po|Polonium|Polonium ist radioaktiv und wurde nach Polen benannt.
At|Astat|Astat ist ein sehr seltenes radioaktives Element der Halogengruppe.
Rn|Radon|Radon ist ein radioaktives Edelgas und kann sich in Gebäuden ansammeln.
Fr|Francium|Francium ist ein sehr seltenes radioaktives Alkalimetall.
Ra|Radium|Radium ist ein radioaktives Erdalkalimetall.
Ac|Actinium|Actinium ist radioaktiv und beginnt die hier ausgelagerte Actinoidreihe.
Th|Thorium|Thorium ist ein radioaktives Metall der Actinoidreihe.
Pa|Protactinium|Protactinium ist ein seltenes radioaktives Actinoid.
U|Uran|Uran ist ein radioaktives Metall. Bestimmte Uranisotope dienen als Kernbrennstoff.
Np|Neptunium|Neptunium ist nach dem Planeten Neptun benannt und steht direkt hinter Uran.
Pu|Plutonium|Plutonium ist ein radioaktives Actinoid und wird hauptsächlich künstlich erzeugt.
Am|Americium|Americium ist ein künstlich erzeugtes radioaktives Element.
Cm|Curium|Curium wurde nach Marie und Pierre Curie benannt.
Bk|Berkelium|Berkelium wurde nach der Stadt Berkeley benannt.
Cf|Californium|Californium ist ein künstlich erzeugtes radioaktives Actinoid.
Es|Einsteinium|Einsteinium wurde nach Albert Einstein benannt.
Fm|Fermium|Fermium wurde nach dem Physiker Enrico Fermi benannt.
Md|Mendelevium|Mendelevium wurde nach Dmitri Mendelejew benannt, einem Begründer des Periodensystems.
No|Nobelium|Nobelium wurde nach Alfred Nobel benannt.
Lr|Lawrencium|Lawrencium ist das letzte Element der hier dargestellten Actinoidreihe.
Rf|Rutherfordium|Rutherfordium ist künstlich erzeugt und wurde nach Ernest Rutherford benannt.
Db|Dubnium|Dubnium ist künstlich erzeugt und wurde nach der Forschungsstadt Dubna benannt.
Sg|Seaborgium|Seaborgium ist künstlich erzeugt und wurde nach Glenn Seaborg benannt.
Bh|Bohrium|Bohrium ist künstlich erzeugt und wurde nach Niels Bohr benannt.
Hs|Hassium|Hassium ist künstlich erzeugt und wurde nach dem Bundesland Hessen benannt.
Mt|Meitnerium|Meitnerium ist künstlich erzeugt und wurde nach Lise Meitner benannt.
Ds|Darmstadtium|Darmstadtium ist künstlich erzeugt und wurde nach Darmstadt benannt.
Rg|Roentgenium|Roentgenium ist künstlich erzeugt und wurde nach Wilhelm Conrad Röntgen benannt.
Cn|Copernicium|Copernicium ist künstlich erzeugt und wurde nach Nikolaus Kopernikus benannt.
Nh|Nihonium|Nihonium ist künstlich erzeugt. Sein Name bezieht sich auf Japan.
Fl|Flerovium|Flerovium ist ein künstlich erzeugtes, radioaktives Element mit der Ordnungszahl 114.
Mc|Moscovium|Moscovium ist künstlich erzeugt. Sein Name bezieht sich auf die Region Moskau.
Lv|Livermorium|Livermorium ist künstlich erzeugt. Sein Name bezieht sich auf das Forschungslabor in Livermore.
Ts|Tenness|Tenness ist künstlich erzeugt und steht in Gruppe 17. Viele seiner Eigenschaften sind noch nicht experimentell bestimmt.
Og|Oganesson|Oganesson ist künstlich erzeugt und steht in Gruppe 18. Die Gruppenzugehörigkeit bedeutet nicht, dass es sich wie die leichteren Edelgase verhält.`;

export const CATEGORIES = Object.freeze({
  nonmetal: 'Andere Nichtmetalle', alkali: 'Alkalimetalle', alkaline: 'Erdalkalimetalle',
  transition: 'Übergangsmetalle', metal: 'Weitere Metalle', metalloid: 'Halbmetalle',
  halogen: 'Halogene', noble: 'Edelgasgruppe', lanthanide: 'Lanthanoide', actinide: 'Actinoide',
});

export const ELEMENTS = Object.freeze(rows.split('\n').map((line, index) => {
  const [symbol, name, fact] = line.split('|');
  const number = index + 1;
  const period = [2, 10, 18, 36, 54, 86, 118].findIndex(end => number <= end) + 1;
  const start = [1, 3, 11, 19, 37, 55, 87][period - 1];
  let group = number - start + 1;
  let row = period + 1;
  let column;
  const lanthanide = number >= 57 && number <= 71;
  const actinide = number >= 89 && number <= 103;
  if (lanthanide || actinide) {
    group = null;
    row = lanthanide ? 10 : 11;
    column = number - (lanthanide ? 57 : 89) + 4;
  } else {
    if (period === 1 && number === 2) group = 18;
    else if ((period === 2 || period === 3) && group >= 3) group += 10;
    else if ((period === 6 || period === 7) && group > 17) group -= 14;
    column = group + 1;
  }
  let category = 'metal';
  if (lanthanide) category = 'lanthanide';
  else if (actinide) category = 'actinide';
  else if (group === 18) category = 'noble';
  else if (group === 17) category = 'halogen';
  else if (group === 1 && number !== 1) category = 'alkali';
  else if (group === 2) category = 'alkaline';
  else if (group >= 3 && group <= 12) category = 'transition';
  else if ([5, 14, 32, 33, 51, 52].includes(number)) category = 'metalloid';
  else if ([1, 6, 7, 8, 15, 16, 34].includes(number)) category = 'nonmetal';
  return Object.freeze({ number, symbol, name, fact, period, group, row, column, category,
    source: 'https://iupac.org/what-we-do/periodic-table-of-elements/',
    wikipedia: `https://de.wikipedia.org/wiki/${encodeURIComponent(name)}` });
}));

export const BY_NUMBER = new Map(ELEMENTS.map(element => [element.number, element]));
export const POOLS = Object.freeze([
  { id: 'first20', label: 'Die ersten 20', contains: e => e.number <= 20 },
  { id: 'first36', label: 'Die ersten 36', contains: e => e.number <= 36 },
  { id: 'all', label: 'Alle 118 Elemente', contains: () => true },
  ...['alkali', 'alkaline', 'halogen', 'noble', 'lanthanide', 'actinide'].map(category => ({
    id: category, label: CATEGORIES[category], contains: e => e.category === category,
  })),
]);
export function elementsInPool(id) {
  const pool = POOLS.find(p => p.id === id);
  if (!pool) throw new RangeError('Unbekannter Elementpool');
  return ELEMENTS.filter(pool.contains);
}
