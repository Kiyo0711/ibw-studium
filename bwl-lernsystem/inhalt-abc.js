// Lektionen Kapitel A bis C.
// Kurzschreibweise je Zeile: "## " Überschrift, "- " Liste, "-- " Unterliste, "1. " nummeriert,
// "|a|b|" Tabelle (erste Zeile = Kopf), "= " Formel, "> " Beispiel, "! " Merke,
// "+ " Zusatz (nicht auf den Folien), "§ " Abweichung zur heutigen Rechtslage, "@name" Rechner.
const KAPITEL = {
  A: "Gegenstand der BWL", B: "Grundlagen betrieblicher Entscheidungen", C: "Konstitutive Entscheidungen",
  D: "Betriebliche Leistungsprozesse", E: "Finanzwesen", F: "Rechnungswesen", G: "Betriebliche Führung"
};
const LEKTIONEN = [];
const lek = (id, titel, folien, kern, text) => LEKTIONEN.push({ id, k: id[0].toUpperCase(), titel, folien, kern, text });

lek("a1", "Einordnung der BWL in die Wissenschaften", "10–13",
"Die BWL ist eine Realwissenschaft und betrachtet Wirtschaften immer vom einzelnen Betrieb aus.", `
## Typologie der Wissenschaften
|Gruppe|Womit sie sich befasst|Beispiele|
|Idealwissenschaften|Ideen, Werte, Sinnfragen|Philosophie, Theologie|
|Realwissenschaften|die tatsächliche Welt|Naturwissenschaften (Medizin, Physik, Biologie) und Geistes- oder Kulturwissenschaften (Rechts-, Wirtschafts-, Sozialwissenschaften, Kunst)|
|Formalwissenschaften|Denk- und Zeichensysteme|Mathematik, Wissenschaftstheorie|

Der Weg zur BWL lautet: Realwissenschaft → Geistes- oder Kulturwissenschaft → Wirtschaftswissenschaft → BWL. Die Schwesterdisziplin ist die VWL.

## Zwei Definitionen, die sitzen müssen
- **Wirtschaft** ist der Inbegriff aller planvollen menschlichen Tätigkeiten, die vorhandene knappe Mittel so einsetzen, dass ein möglichst großes Maß an Bedürfnisbefriedigung entsteht.
- **Wissenschaft** befasst sich systematisch und mit geeigneten Methoden mit einem abgegrenzten Gebiet, um Erkenntnisse darüber zu erlangen.

+ Schlüsselwort der Wirtschaft ist die Knappheit. Wären alle Mittel unbegrenzt vorhanden, müsste niemand wirtschaften.

## VWL und BWL im Vergleich
|Merkmal|VWL|BWL|
|Blickwinkel|gesamtwirtschaftliches Zusammenwirken aggregierter Einheiten|der einzelne Betrieb|
|Aufgabe|Zusammenwirken von Staat, Unternehmungen und Haushalten beschreiben und erklären|wirtschaftliches Handeln im Betrieb beschreiben und erklären|
|Praktisches Ziel|Verfahren für volkswirtschaftliche Zielsetzungen entwickeln|Verfahren für betriebliche Zielsetzungen entwickeln|
|Typische Frage|Wie entsteht das Volkseinkommen, wie wird es gerecht verteilt?|Wie erzielt der Betrieb Einkommen für Einzelne?|

> Steigende Benzinpreise: Die VWL fragt nach der Wirkung auf Inflation und Beschäftigung. Die BWL fragt, ob die Spedition Müller ihre Preise erhöhen oder ihre Flotte umstellen soll.

! Beide Disziplinen beschreiben, erklären und entwickeln Verfahren. Der Unterschied liegt in der Betrachtungsebene.
`);

lek("a2", "Der Betrieb als Gegenstand der BWL", "14–19",
"Jede Unternehmung ist ein Betrieb, aber nicht jeder Betrieb ist eine Unternehmung.", `
## Was ein Betrieb ist
Ein Betrieb ist eine organisatorische Einheit, in der zur Erreichung bestimmter Ziele materielle und immaterielle Leistungen erstellt werden.
- **Haushalt**: ursprünglicher Betrieb
- **Unternehmen**: abgeleiteter Betrieb

Nach dem Wirtschaftssystem und dem Ziel gliedert die Vorlesung Betriebe in Unternehmungen, öffentliche Betriebe und planwirtschaftliche Betriebe.

## Marktwirtschaft gegen Planwirtschaft
|Frage|Unternehmung (Marktwirtschaft)|Betrieb in der Planwirtschaft|
|Wer entscheidet über Produkte und Preise?|**Autonomieprinzip**: der Betrieb selbst, ohne Einfluss des Staates|**Organprinzip**: der Betrieb führt als Organ des Staates Pläne aus (5-Jahres-Pläne)|
|Wem gehört er, wer bestimmt?|**Prinzip der Alleinbestimmung**: Der Eigentümer entscheidet nach außen und innen|**Gemeineigentum**: Privateigentum an Produktionsmitteln ist aufgehoben|
|Welches Ziel gilt?|**Erwerbswirtschaftliches Prinzip**: Gewinnmaximierung|**Plandeterminierte Leistung**: Soll-Werte der Planungszentrale erfüllen|

! Merkhilfe: Jedes der drei marktwirtschaftlichen Prinzipien hat genau ein planwirtschaftliches Gegenstück.

## Öffentliche Betriebe
Auch sie sind Betriebe der Marktwirtschaft. Sie folgen aber nicht dem erwerbswirtschaftlichen Prinzip, sondern streben einen angemessenen Gewinn, Kostendeckung oder die Minimierung des Zuschusses an.

> Ein städtischer Verkehrsbetrieb fährt auch schwach ausgelastete Linien. Sein Ziel ist nicht der höchste Gewinn, sondern ein möglichst kleiner Zuschuss.

+ Das Prinzip der Alleinbestimmung gilt in Deutschland nicht uneingeschränkt. Mitbestimmungsgesetze und Betriebsverfassung begrenzen es (siehe Lektionen C4 und D2).
`);

lek("a3", "Das ökonomische Prinzip", "20–22",
"Eine Größe ist gegeben, die andere wird optimiert. Wer beide zugleich maximiert und minimiert, formuliert Unsinn.", `
## Drei Ausprägungen
|Prinzip|Mengenmäßig|Wertmäßig|
|**Minimumprinzip**|bestimmter Güterertrag mit minimalem Einsatz an Produktionsfaktoren|bestimmter Gewinn mit minimalen Kosten|
|**Maximumprinzip**|maximaler Güterertrag mit gegebenem Faktoreinsatz|maximaler Gewinn mit gegebenen Kosten|
|**Optimumprinzip**|optimaler Güterertrag mit optimalem Faktoreinsatz|optimaler Gewinn mit optimalen Kosten, also ein günstiges Verhältnis von Input und Output|

## So erkennst du das Prinzip
1. Suche die feste Größe. Steht im Text ein konkretes Ziel oder ein konkretes Mittel?
2. Ziel fest → Minimumprinzip. Mittel fest → Maximumprinzip.
3. Nichts fest, aber „möglichst wenig“ und „möglichst viel“ zugleich → so ist die Aufgabe nicht lösbar, das ökonomische Prinzip ist falsch formuliert.

## Die Beispiele der Vorlesung gelöst
|Fall|Lösung|Begründung|
|Puma will den US-Marktanteil in möglichst kurzer Zeit verdoppeln|Minimumprinzip|Ziel fest (Verdopplung), Einsatz (Zeit) minimal|
|Student will mit möglichst wenig Geld möglichst lange reisen|kein ökonomisches Prinzip|beide Größen offen|
|Schneider will aus 1.000 m² Stoff möglichst viele Anzüge schneidern|Maximumprinzip|Mittel fest (1.000 m²), Ertrag maximal|
|Taxifahrer sollen mit möglichst wenig Benzin möglichst viele Kilometer fahren|kein ökonomisches Prinzip|beide Größen offen|

+ Die Folie stellt nur die Fragen. Die Lösungen sind hier ergänzt. Beim Studenten und beim Taxi kann man mit dem Optimumprinzip argumentieren, wenn man „möglichst günstiges Verhältnis“ liest. Schreibe das in der Klausur dazu.

! Minimum = Ziel fest. Maximum = Mittel fest. Optimum = günstigstes Verhältnis.
`);

lek("a4", "Vollkommener Markt und die Frage nach dem Unternehmen", "23–26",
"Auf einem vollkommenen Markt bräuchte es keine Unternehmen. Es gibt sie, weil reale Märkte unvollkommen sind.", `
## Merkmale des vollkommenen Marktes
Die neoklassische Theorie unterstellt:
1. **Atomistische Marktstruktur**: sehr viele kleine Anbieter und Nachfrager
2. **Homogenität der Güter**: gleichartige Güter
3. **Vollständige Markttransparenz**
4. **Unbegrenzte Mobilität** aller Produktionsfaktoren und Güter, freier Marktzutritt und Marktaustritt
5. **Rationales Verhalten** im Sinne der Nutzenmaximierung
6. **Keinerlei Transaktionskosten**

Folge: Es stellt sich ein **Pareto-Optimum** ein, und es gibt keine Unternehmen.

+ Pareto-Optimum: ein Zustand, in dem niemand bessergestellt werden kann, ohne dass mindestens ein anderer schlechtergestellt wird. Diese Definition ist Klausurstoff (Klausurtraining, Aufgabe 3b).

## Realität
Ein Markt ist schon dann unvollkommen, wenn **wenigstens eines** der Merkmale nicht erfüllt ist. Das trifft praktisch auf jeden Markt zu.

## Was ein Unternehmen ist
Ein Unternehmen ist ein langfristiger Zusammenschluss von Marktteilnehmern. Sie müssen nicht die gleichen Ziele haben. Durch koordiniertes Agieren wollen sie Nutzenpotentiale des Marktes für die Einzelnen erschließen und sichern.

## Vier Antworten der Neuen Institutionenökonomik
|Theorie|Vertreter|Unternehmen entstehen, …|
|Transaktionskostentheorie|Coase|weil die interne Abwicklung billiger ist als der Markt|
|Principal-Agent-Theorie|Jensen, Meckling|weil enge Zusammenarbeit Unsicherheit durch ungleiche Information senkt|
|Property-Rights-Ansatz|Alchian, Demsetz|weil ein Supervisor das Trittbrettfahren im Team verhindert|
|Vertragstheorie|Grossman, Hart, Moore|weil Eigentümer-Rechte an komplementären Gütern in eine Hand gehören|

! Erst die Annahmen des vollkommenen Marktes nennen, dann zeigen, welche in der Realität verletzt ist. Damit ist jede „Warum gibt es Unternehmen?“-Frage aufgebaut.
`);

lek("a5", "Transaktionskosten und Principal-Agent", "27–28",
"Unternehmen sparen Kosten der Abwicklung und bauen Informationsvorsprünge ab.", `
## Transaktionskostentheorie (Coase)
Transaktionskosten (TAK) sind **nicht** die Produktionskosten, sondern die Kosten der Anbahnung und Abwicklung eines Austauschs.
- **Externe TAK**: Kosten der Nutzung des Marktes
- **Interne TAK**: Kosten der Organisation im Unternehmen

+ Beispiele für externe TAK: Suche nach Lieferanten, Verhandlung, Vertragsabschluss, Kontrolle, nachträgliche Anpassung. Beispiele für interne TAK: Abstimmung, Hierarchie, Überwachung.

Die Transaktionspartner handeln mit
- **begrenzter Rationalität**: Sie wissen und verarbeiten nicht alles.
- **Opportunismus**: Sie nutzen Vorteile auch zulasten des anderen.

= Unternehmen entstehen, wenn interne TAK &lt; externe TAK

Dieselbe Logik beantwortet die Frage **Make or buy**: selbst machen, wenn die interne Abwicklung günstiger ist, sonst zukaufen.

## Principal-Agent-Theorie (Jensen / Meckling)
Der Prinzipal beauftragt einen Agenten, der mehr weiß als er. Diese **asymmetrische Informationsverteilung** erzeugt zwei Probleme:
|Zeitpunkt|Problem|Gegenmittel|
|**vor** Vertragsabschluss|Adverse Selection (falsche Auswahl)|Signalling, Screening|
|**nach** Vertragsabschluss|Moral Hazard (verstecktes Handeln)|Anreizsysteme, Kontrollsysteme|

+ Signalling geht vom besser Informierten aus (Bewerberin legt Zeugnisse vor). Screening geht vom schlechter Informierten aus (Arbeitgeber führt ein Assessment-Center durch).

> Eigentümer (Prinzipal) stellt Geschäftsführer (Agent) ein. Vorher unklar: Ist er wirklich so gut wie behauptet? Nachher unklar: Arbeitet er für die Firma oder für seinen Dienstwagen? Eine Gewinnbeteiligung setzt den passenden Anreiz.

Unternehmen werden demnach gegründet, um Unsicherheiten durch engere und dauerhaft angelegte Zusammenarbeit zu minimieren.

! Vorher: Adverse Selection mit Signalling und Screening. Nachher: Moral Hazard mit Anreiz und Kontrolle.
`);

lek("a6", "Property Rights und Vertragstheorie", "29–31",
"Wer welche Rechte an einem Gut hat, entscheidet darüber, wie effizient es genutzt wird.", `
## Property-Rights-Ansatz (Alchian / Demsetz)
Ein Gut ist ein **Bündel von Verfügungsrechten**, etwa das Recht zur Nutzung oder das Recht zur Modifikation und Verarbeitung.

Kernfrage: Wie sollten diese Rechte verteilt sein, damit Güter effizient genutzt werden?

Der Gedankengang in vier Schritten:
1. Komplexe Güter erfordern Produktion im Team.
2. Am Markt ist nur der **Team-Output** erhältlich, nicht der einzelne Beitrag.
3. Jeder kann seinen Beitrag senken und trotzdem profitieren. Das ist das **Free-Rider-Problem**, und es drückt die Produktivität aller.
4. Lösung ist das hierarchische Unternehmen: Die Teammitglieder geben Verfügungsrechte an einen **Supervisor** ab.

> Gruppenarbeit im Studium: Alle bekommen dieselbe Note, einer arbeitet kaum mit. Genau das ist Trittbrettfahren.

## Vertragstheorie (Grossman / Hart / Moore)
Verträge legen Eigentum und Verfügungsmacht fest, sind in der Realität aber **unvollständig**. Daher gibt es zwei Arten von Rechten:
- **Spezifische Rechte**: im Vertrag geregelt und per Vertrag durchsetzbar
- **Eigentümer-Rechte**: nur vom Eigentümer durchsetzbar, etwa bei unvorhersehbaren, nicht geregelten Umständen

Außerdem müssen Verträge überarbeitet und erneuert werden. Kernproblem ist die effiziente Verteilung der Eigentümer-Rechte.

Folgerung: Eigentümer-Rechte an **komplementären Gütern** sollten in einer Hand gebündelt sein, also in einem Unternehmen. Das verhindert ineffiziente gegenseitige Marktbehinderungen.

> Ein Kraftwerk steht direkt neben einer Kohlemine. Gehören beide verschiedenen Eigentümern, kann jeder den anderen bei jeder Vertragslücke blockieren. Ein gemeinsames Unternehmen löst das.

! Property Rights löst das Trittbrettfahrer-Problem im Team. Die Vertragstheorie löst das Blockade-Problem bei unvollständigen Verträgen.
`);

lek("b1", "Einführung in die Entscheidungstheorie", "33–38",
"Die deskriptive Theorie beschreibt, wie Menschen entscheiden. Die präskriptive sagt, wie sie entscheiden sollten.", `
## Entscheidungen im Unternehmen
Entscheidungen sind allgegenwärtig und kommen in vielen Varianten vor. Entscheidungsprobleme unterscheiden sich nach diesen Merkmalen:
- Maximierung oder Minimierung einer Zielfunktion
- bei Sicherheit oder bei Unsicherheit
- einzelner Entscheider oder Gruppe
- eine oder mehrere Stufen
- ein Ziel oder mehrere Ziele
- vollständige oder unvollständige Information
- mit oder ohne Informationsbeschaffung

## Aufgabe der Entscheidungstheorie
Sie analysiert Entscheidungsprobleme und sucht nach „guten“ Entscheidungen. Außerdem untersucht sie das tatsächliche Entscheidungsverhalten.

|Merkmal|Deskriptiv (empirisch-realistisch)|Präskriptiv (normativ)|
|Gegenstand|tatsächliches Entscheidungsverhalten|Vorschriften über rationales Verhalten|
|Nähe zu|Verhaltenswissenschaften|Logik und Mathematik|
|Ziel|**Voraussage** künftiger Entscheidungen|**Beratung**, Ratschläge für kluge Entscheidungen|

+ Die Nähe der präskriptiven Theorie zu Logik und Mathematik steht nicht auf der Folie, sie erklärt aber, warum die folgenden Lektionen rechnen.

! Deskriptiv = „so ist es“, Ziel Voraussage. Präskriptiv = „so soll es sein“, Ziel Beratung.
`);

lek("b2", "Ziele", "39–45",
"Ohne Ziel lässt sich keine Alternative bewerten. Vier Probleme machen Ziele in der Praxis schwierig.", `
Ziele sind die Grundlage für die Bewertung von Alternativen, aber viele Ziele sind umstritten.

## Problem 1: Wessen Ziele?
- **Shareholder** (Anteilseigner): vorwiegend ökonomische Ziele
- **Stakeholder** (alle Anspruchsgruppen): ökonomische, soziale und ökologische Ziele

## Problem 2: Welche Ziele?
|Quantitativ (messbar)|Qualitativ (schwer messbar)|
|Gewinn, Umsatz, Kosten, Deckungsbeiträge (Preis − variable Kosten)|finanzielle Unabhängigkeit, soziale Verantwortung, Markenimage|

## Problem 3: Mehrere Ziele?
|Beziehung|Bedeutung|Beispiel|
|konkurrierend, konfliktionär|Das eine Ziel schadet dem anderen|höchste Qualität und niedrigste Kosten|
|neutral, indifferent|keine Wirkung aufeinander|besseres Kantinenessen und Marktanteil in Asien|
|komplementär|Das eine Ziel fördert das andere|Kundenzufriedenheit und Umsatz|

+ Die Beispiele in der Tabelle sind ergänzt.

Lösung bei mehreren Zielen:
- **Präferenzsystem** mit Haupt- und Nebenzielen
- **Zielhierarchie** mit Ober-, Zwischen- und Unterzielen

## Problem 4: Welche Ziele gelten tatsächlich?
Die empirische Zielforschung nutzt Archivquellen, Befragungen und Rückschlüsse aus beobachtetem Verhalten. Jede Methode hat Schwächen:
- Archive: Sind die notierten Ziele verhaltensrelevant? Hält man heikle Ziele schriftlich fest? Bekommt man Zugang?
- Befragung: Sind Antworten unverzerrt und frei von strategischem Verhalten?
- Beobachtung: Ist der Rückschluss eindeutig?

## Zwei klassische Studien
**Heinen 1966**, 25 Unternehmen, Rangfolge: 1. Gewinn, 2. Sicherheit, 3. soziale Verantwortung gegenüber der Belegschaft, 4. Marktanteil, 5. Unabhängigkeit, 6. Kundenpflege, 7. Wachstum, 8. Prestige.

**Hauschildt 1977**, 25 Unternehmen, globale Ziele: Gewinn; Größe und Wachstum; technisches Leistungsprofil; Konsonanz mit den Bezugsgruppen der Umwelt und den Partnern in der Organisation. Im Absatzbereich zählen Marktanteil, Gewinn und Umsatzrendite sowie Leistungsprogramm. Im Investitionsbereich zählen technischer Fortschritt, Gewinn und Kostensenkung sowie Größe und Wachstum.

+ Kritik an Heinen: kleine Stichprobe, sozial erwünschte Antworten und Zeitgebundenheit. Umweltziele fehlen 1966 völlig.

! Wessen, welche, mehrere, tatsächliche Ziele: An diesen vier Fragen hängst du jede Zieldiskussion auf.
`);

lek("b3", "Grundmodell und Erwartungswert", "46–52",
"Alternativen, Umweltzustände, Wahrscheinlichkeiten und Ergebnisse ergeben die Ergebnismatrix.", `
## Die vier Bausteine
|Symbol|Baustein|Eigenschaften|
|a<sub>i</sub>|Handlungsalternativen|eigene Möglichkeiten, gegeben, mindestens zwei (n ≥ 2)|
|s<sub>j</sub>|Umweltzustände|nicht kontrollierbare Einflüsse wie Konjunktur oder Nachfrage, mindestens zwei (m ≥ 2)|
|p<sub>j</sub>|Wahrscheinlichkeiten|a-priori-Wissen des Entscheiders, oft subjektiv, Summe = 1|
|e<sub>ij</sub>|Ergebnisse|treten ein, wenn a<sub>i</sub> gewählt wird und s<sub>j</sub> eintritt; müssen keine Wertgrößen sein|

## Das Beispiel: ein neues Produkt
Zusätzliche Kosten 100 GE, Erlös 3 GE je Stück. Das Produkt verkauft sich 100-mal (s<sub>1</sub>, gut angenommen) oder 10-mal (s<sub>2</sub>). Erfolg zu Misserfolg steht 3 : 2, also p = 0,6 und 0,4.
- e<sub>11</sub> = 100 · 3 − 100 = 200
- e<sub>12</sub> = 10 · 3 − 100 = −70
- Nicht einführen (a<sub>2</sub>) bringt immer 0.

## Entscheidung nach der Bayes-Regel
= E(a<sub>i</sub>) = Σ p<sub>j</sub> · e<sub>ij</sub> → max

E(a<sub>1</sub>) = 0,6 · 200 + 0,4 · (−70) = 120 − 28 = **92**. E(a<sub>2</sub>) = 0. Also wird das Produkt eingeführt: a* = a<sub>1</sub>.

@ew

! Verhältnis in Wahrscheinlichkeit umrechnen: 3 : 2 bedeutet 3/5 und 2/5, nicht 3 und 2.
`);

lek("b4", "Risikoneigung und Erwartungsnutzen", "53–60",
"Der Erwartungswert blendet Risiko aus. Erst die Nutzenfunktion bildet ab, wie ein Entscheider Risiko empfindet.", `
## Der klassische Einwand: das Petersburger Paradoxon
Eine faire Münze wird geworfen, bis zum ersten Mal Kopf fällt. Fällt Kopf beim 1. Wurf, gibt es 2 GE, beim 2. Wurf 4 GE, beim 3. Wurf 8 GE und so weiter.

= E = ½ · 2 + ¼ · 4 + ⅛ · 8 + … = 1 + 1 + 1 + … = ∞

Nach der Erwartungswertregel müsste ein rationaler Spieler sein ganzes Vermögen setzen. Mit 50 % Wahrscheinlichkeit bekommt er aber nur 2 GE. Das tut niemand. Die Regel berücksichtigt also das Risiko nicht.

## Sichere 50 oder Lotterie?
L<sub>1</sub> zahlt sicher 50. L<sub>2</sub> zahlt mit je ½ entweder 100 oder 0. Beide haben den Erwartungswert 50, trotzdem wählen viele Menschen L<sub>1</sub>.

- **Sicherheitsäquivalent (SÄ)**: das sichere Ergebnis, das der Entscheider genauso schätzt wie die Lotterie
- **Indifferenzwahrscheinlichkeit π**: die Wahrscheinlichkeit für die 100, bei der er zwischen L<sub>1</sub> und L<sub>2</sub> unentschieden ist

|Typ|π|Sicherheitsäquivalent|Nutzenfunktion|
|risikoavers|1 ≥ π &gt; 0,5|SÄ &lt; E(L)|konkav, nach unten gekrümmt|
|risikoneutral|π = 0,5|SÄ = E(L)|linear|
|risikofreudig|0,5 &gt; π ≥ 0|SÄ &gt; E(L)|konvex, nach oben gekrümmt|

@risiko

## Erwartungsnutzenregel (Bernoulli-Prinzip)
Statt der Ergebnisse stehen in der **Entscheidungsmatrix** die Nutzenwerte u<sub>ij</sub>:

= EU(a<sub>i</sub>) = Σ p<sub>j</sub> · u(e<sub>ij</sub>) → max

+ Die Differenz E(L) − SÄ heißt Risikoprämie. Bei Risikoaversion ist sie positiv: So viel Erwartungswert gibt der Entscheider für Sicherheit auf.

! Bei Risikoneutralität reicht der Erwartungswert. Steht in der Aufgabe nichts zur Risikoneigung, nenne diese Annahme ausdrücklich.
`);

lek("c1", "Gründung", "65–72",
"Es gilt Gewerbefreiheit, trotzdem ist eine Gründung mit Meldungen, Genehmigungen und Hemmnissen verbunden.", `
## Woher Gründungen kommen
- Auslagerung staatlicher Aktivitäten, aus Großunternehmen oder aus Hochschulen (Curevac)
- Technikergründungen im 19. Jahrhundert
- Gründungsboom nach 1945 (Grundig, Neckermann, Otto)
- neue Branchen wie Dienstleistungen und IT
- Wirtschaftskrisen („Neue Gründer“ ab 1980, z. B. Qiagen)
- Selbsthilfe (Genossenschaften), staatliche Förderung (Biotech), steuerliche Gründe, Regulierung

## Melde- und Genehmigungspflichten
Nach **§ 1 GewO** gilt Gewerbefreiheit. Dennoch nötig:
- Gewerbeamt: Eintrag in das Gewerberegister
- Genehmigung, wenn Schutzinteressen der Allgemeinheit bestehen
- Mitgliedschaft in IHK oder Handwerkskammer
- Meldung an Berufsgenossenschaft (Unfallversicherung), Finanzamt und Arbeitsamt (Sozialversicherung)

|Branche|Voraussetzung|
|Erdölgewinnung|genehmigungspflichtig; persönliche, fachliche und finanzielle Zuverlässigkeit|
|Handwerk|Handwerksrolle, Meisterprüfung (Ausnahme: Witwenprivileg)|
|Energie, Wasser, Gas, Sanitär|genehmigungspflichtig; Nachweis sicherer Versorgung|
|Großhandel mit Branntwein, Waffen, Munition, Altmetall|genehmigungspflichtig; persönliche, fachliche und finanzielle Zuverlässigkeit|

Banken, Versicherungen und der Wertpapierhandel stehen während ihrer gesamten Lebenszeit unter Aufsicht.

§ Die Folie nennt das „Bundesaufsichtsamt für Finanzdienstleistungen“. Die Behörde heißt Bundesanstalt für Finanzdienstleistungsaufsicht (BaFin). Das Arbeitsamt heißt heute Agentur für Arbeit.

## Gründungshilfen
Meist öffentlich (Bund, Länder, Kommunen), aber auch privat, z. B. Young Entrepreneurs Organization. Sie sind **personenbezogen** (Darlehen für Nachwuchskräfte) oder **technologiebezogen** (Innovationsprogramme).

## Erfolgsfaktoren
- **Gründerperson**. In der Realität ist sie oft zu technisch orientiert, löst die Koordination von Produktion und Absatz nicht, belastet sich mit zu vielen Tätigkeiten und kauft zu wenig Dienstleistungen zu.
- **Gründungsunternehmen**: Idee, Produkt
- **Inputgrößen**: Zulieferer, Arbeitskräfte, Dienstleistungen
- **Outputgrößen**: Vertriebssystem, Reaktion der Konkurrenz
- **Behörden**: Planung, Meldung, Genehmigung, Aufsicht
- **Öffentlichkeit**: Meinung, Verbände, Bürgerinitiativen, Politik

## Hemmnisse laut Umfragen
Produktidee nicht realisiert, kein Kundenstamm, Finanzierung zu knapp oder zu kurzfristig, keine qualifizierten Mitarbeiter, Probleme mit Gesetzen und Behörden, Fördermittel, Rechts- und Steuerfragen, Reaktion der Konkurrenz.

! Ein häufiger Gründerfehler laut Vorlesung: ein gutes Produkt, aber keine Verbindung zwischen Produktion und Absatz.
`);

lek("c2", "Standortwahl", "73–74",
"Standortfaktoren ordnest du entlang des Weges Input → Transformation → Output.", `
## Drei Gruppen von Standortfaktoren
|Einsatzbezogen (Input)|Produktionsbezogen (Transformation)|Absatzbezogen (Output)|
|Grund und Boden|Klima|Absatzmarkt|
|Material|Geologie|Absatzkontakte|
|Personal|politische und soziale Verhältnisse|Konkurrenz|
|Produktionsanlagen|technologische Verhältnisse|Entsorgung|
|Staatsleistungen||Staatliche Maßnahmen|

+ Die genaue Zeilenzuordnung der letzten Punkte ist auf der Folie grafisch gelöst. Lerne die drei Gruppen und ordne die Faktoren mit Begründung zu.

## So wendest du es an
> **Aluminiumhütte**: Strom ist der Kostentreiber, also dominiert der Einsatz. **Bäckerei**: Laufkundschaft entscheidet, also dominiert der Absatz. **Halbleiterwerk**: erschütterungsarmer Boden, Fachkräfte und Zuschüsse, also Produktion und Einsatz zugleich.

+ In der Praxis vergleicht man Standorte oft mit einer Nutzwertanalyse: Faktoren gewichten, Standorte bewerten, gewichtete Summe bilden.

! Frage dich bei jedem Faktor: Betrifft er, was hineingeht, was drinnen passiert oder was hinausgeht?
`);

lek("c3", "Personengesellschaften und Einzelunternehmung", "75–84",
"Bei Personengesellschaften haftet mindestens ein Gesellschafter mit seinem Privatvermögen.", `
## Überblick über die Rechtsformen
- **Öffentlich-rechtliche Formen**, z. B. öffentliche Rundfunkanstalten
- **Privatrechtliche Formen**
-- begrenzte Anwendbarkeit: bergrechtliche Gewerkschaft (historisch), Genossenschaften
-- unbegrenzte Anwendbarkeit: personenbezogene Formen, Kapitalgesellschaften, Mischformen

|Personenbezogen|Kapitalgesellschaften|Mischformen|
|Einzelunternehmung, GbR, OHG, KG, Stille Gesellschaft, Partnerschaft|AG, GmbH, SE|GmbH &amp; Co. KG, KGaA|

## Personen- gegen Kapitalgesellschaft
|Kriterium|Personengesellschaft|Kapitalgesellschaft|
|Rechtspersönlichkeit|keine eigene|eigene: kann klagen, Eigentum erwerben, zahlt Körperschaftsteuer|
|Haftung|gesamtschuldnerisch, mindestens einer mit Privatvermögen|nur mit den Anteilen|
|Geschäftsführung|vollhaftender Gesellschafter|Manager, müssen nicht beteiligt sein|
|Abstimmung|nach Köpfen|nach Anteilen|

## Die Formen im Einzelnen
|Form|Haftung|Führung|Register|Besonderheit|
|**Einzelunternehmung**|Eigentümer unbeschränkt|Eigentümer|–|Vermögensbestandteil des Eigentümers|
|**GbR**|alle unbeschränkt, gesamtschuldnerisch|gemeinschaftlich|–|Zusammenschluss für einen festgelegten Zweck|
|**OHG**|alle unbeschränkt, gesamtschuldnerisch (§ 128 HGB)|mehrere oder einzelne (§ 125 HGB)|Handelsregister|Handelsgewerbe (§ 1 HGB)|
|**KG**|Komplementär unbeschränkt, Kommanditist mit Einlage (§ 171 HGB)|Komplementär|Handelsregister (§ 162 HGB)|zwei Gesellschaftertypen|
|**Stille Gesellschaft**|Inhaber unbeschränkt, Stiller bis zur Einlage|Inhaber|kein Eintrag|reine Innengesellschaft, Kontrollrechte, Verlustbeteiligung ausschließbar|
|**Partnerschaft**|für berufsfachliche Fehler haftet der einzelne Partner allein (§ 8 PartGG)|konzentrierbar; bei außergewöhnlichen Geschäften alle|Partnerschaftsregister|nur freie Berufe (§ 1 PartGG), Vertrag nötig (§ 3 PartGG)|

Einzelunternehmung und GbR haben keine Publizitätspflicht, solange Größengrenzen nicht überschritten werden.

## Gewinnverteilung nach Vorlesung
- **OHG**: zuerst 4 % Verzinsung der Kapitalanteile (§ 121 HGB), der Rest nach Köpfen
- **KG**: zuerst 4 %, der Rest im angemessenen Verhältnis zu den Anteilen
- Abweichende Regeln im Vertrag sind möglich.

@ohg

§ Seit dem 1.1.2024 gilt das Personengesellschaftsrecht in neuer Fassung (MoPeG). Die gesetzliche 4-%-Regel des § 121 HGB a. F. ist entfallen. Nach § 120 Abs. 1 HGB und § 709 Abs. 3 BGB zählen jetzt die vereinbarten Beteiligungsverhältnisse, hilfsweise der vereinbarte Wert der Beiträge, zuletzt Köpfe. Die Haftung der OHG-Gesellschafter steht nun in § 126 HGB (früher § 128), die Vertretung in § 124 HGB. Eine am Rechtsverkehr teilnehmende GbR ist rechtsfähig (§ 705 Abs. 2 BGB). Kläre mit dem Dozenten, welche Fassung er in der Klausur erwartet.

## Wie oft welche Form gewählt wird
Gewerbliche Gründungen 2020 (IfM Bonn, Folie 78): Einzelunternehmen 164.297, GmbH 40.875, GbR 10.902, UG 9.818, GmbH &amp; Co. KG 6.558, OHG 636, KG 594, AG 175.

! KG-Eselsbrücke: Der **Komplementär** haftet **komplett**, der **Kommanditist** nur mit seiner Einlage.
`);

lek("c4", "GmbH, AG und Mischformen", "85–91",
"Kapitalgesellschaften sind juristische Personen, ihre Gesellschafter haften nur mit der Einlage.", `
## GmbH und AG im Vergleich
|Merkmal|GmbH|AG|
|Rechtspersönlichkeit|eigene (§ 13 GmbHG)|eigene (§ 1 Abs. 1 S. 1 AktG)|
|Mindestkapital|Stammkapital **25.000 €**, Einlage je Gesellschafter ab 1 €|Grundkapital **50.000 €**, Nennbetrag je Aktie ab 1 €|
|Gründer|mindestens einer|mindestens einer|
|Vertrag|notariell (§ 3 GmbHG)|notariell (§ 23 AktG)|
|Handelsregister|erforderlich (§ 7 GmbHG)|erforderlich|
|Haftung|auf die Einlage begrenzt (§ 13 Abs. 2 GmbHG)|nur mit Einlage (§ 1 Abs. 1 S. 2 AktG)|
|Führung|Geschäftsführer (§ 6 GmbHG)|Vorstand, vom Aufsichtsrat bestellt (§ 84 AktG)|
|Organe|Geschäftsführung, Gesellschafterversammlung|Hauptversammlung, Aufsichtsrat, Vorstand|
|Gewinn|nach Anteilen, abweichend regelbar|nach Anteilen, abweichend regelbar|
|Publizität|§§ 264–335 HGB|§ 264 HGB|

Für Existenzgründer gibt es die **Unternehmergesellschaft (haftungsbeschränkt)**, die „Mini-GmbH“ oder „1-Euro-GmbH“ (§ 5a GmbHG).

## Aktien haben drei Funktionen
|Funktion|Arten|
|Bruchteil des Grundkapitals|Nennwertaktie, Stückaktie|
|Wertpapier|Inhaberaktie, Namensaktie, vinkulierte Namensaktie|
|Mitgliedschaftsrecht|Stammaktie (Stimmrecht, Dividende, anteiliger Liquidationserlös), Vorzugsaktie|

+ Vinkuliert heißt: Die Übertragung braucht die Zustimmung der Gesellschaft. Vorzugsaktien haben meist kein Stimmrecht, dafür einen Vorteil bei der Dividende.

## Die Organe der AG
1. **Hauptversammlung** (§§ 121 ff. AktG): Versammlung der Aktionäre, jährlich vom Vorstand einberufen, außerordentlich auch vom Aufsichtsrat. Wählt Aufsichtsratsmitglieder, entlastet Vorstand und Aufsichtsrat, entscheidet über den Bilanzgewinn, bestellt Sonderprüfer. Stimmrecht nach Nennbeträgen, Vertretung durch Banken möglich (Depotstimmrecht).
2. **Aufsichtsrat** (§§ 95 ff. AktG): bestellt und überwacht den Vorstand, prüft und stellt den Jahresabschluss fest, kann Ausschüsse bilden, haftet bei Sorgfaltsverletzung. Zusammensetzung nach Mitbestimmungsrecht.
3. **Vorstand** (§§ 76 ff. AktG): eigenständiges Leitungsorgan, führt die Geschäfte außer bei zustimmungsbedürftigen Geschäften, berichtet, haftet bei Pflichtverletzung.

Kette: Aktionäre bilden die Hauptversammlung → sie wählt den Aufsichtsrat (Arbeitnehmer wählen mit oder entsenden) → er bestellt und kontrolliert den Vorstand → der Vorstand berichtet.

**Auskunftsrecht** (§ 131 AktG): Jeder Aktionär kann Auskunft verlangen. Verweigern darf der Vorstand bei Nachteilen für die Gesellschaft, bei steuerlichen Wertansätzen, bei Differenzen zwischen Markt- und Buchwert und wenn er sich strafbar machen würde.

+ Mitbestimmung: ab mehr als 500 Arbeitnehmern ein Drittel Arbeitnehmervertreter (Drittelbeteiligungsgesetz), ab mehr als 2.000 paritätisch (Mitbestimmungsgesetz 1976), bei Stimmengleichheit mit Zweitstimme des Vorsitzenden. Die Schwelle 2.000 brauchst du für Übungsaufgabe 3.

## Mischformen
|Form|Aufbau|Haftung|
|**KGaA** (§§ 278 ff. AktG)|Mischung aus AG und KG mit eigener Rechtspersönlichkeit|Komplementär persönlich unbeschränkt, Kommanditaktionäre mit Einlage|
|**GmbH &amp; Co. KG**|KG, deren Komplementär eine GmbH ist; keine eigene Rechtspersönlichkeit|wie KG, aber der Zugriff auf die GmbH ist auf deren Gesellschaftsvermögen beschränkt|

Bei beiden führt der persönlich haftende Gesellschafter die Geschäfte.

§ Die Folie nennt für die KGaA mindestens fünf Gesellschafter. Diese Mindestzahl steht seit der Aktienrechtsnovelle von 2005 nicht mehr in § 280 AktG.

! 25.000 € für die GmbH, 50.000 € für die AG. In der GmbH &amp; Co. KG haftet zwar jemand unbeschränkt, aber dieser Jemand ist selbst eine GmbH.
`);

lek("c5", "Determinanten der Rechtsformwahl", "92–93",
"Es gibt keine beste Rechtsform, nur eine passende. Acht Kriterien führen durch die Abwägung.", `
## Die Kriterien
- **Haftung**
- **Publizität**
- **Leitung**: Geschäftsführung und Vertretung
- **Mitbestimmung**: unternehmerisch und betrieblich
- **Finanzierungsmöglichkeiten**: Eigen- und Fremdkapital
- **Steuern**
- **Gewinn- und Verlustbeteiligung**
- **Flexibilität**: Kooperationen, Aufnahme neuer Gesellschafter

## Steuerliche Haupteinflussfaktoren
- Besteuerungskonzeption: Trennungsprinzip bei Kapitalgesellschaften, Feststellungs- oder Transparenzprinzip bei Personenunternehmen
- Unterschiede der Steuersätze bei ESt und KSt, Anrechnung der Gewerbesteuer
- Verlustverrechnung und Erhalt von Verlustvorträgen
- Erfassung schuldrechtlicher Leistungsbeziehungen (z. B. Gehalt, Miete, Darlehen an Gesellschafter)
- betriebliche Altersversorgung und Pensionsrückstellungen
- Besteuerung des Übergangs auf die nächste Generation

## Musterabwägung OHG gegen AG
|Kriterium|OHG|AG|
|Haftung|alle persönlich, unbeschränkt|nur Gesellschaftsvermögen|
|Gründungsaufwand|gering, kein Mindestkapital|hoch, Notar, 50.000 €|
|Leitung|Gesellschafter selbst|Vorstand, kontrolliert vom Aufsichtsrat|
|Finanzierung|Kapital der Gesellschafter, Kredit nach Bonität|Zugang zum Kapitalmarkt|
|Publizität|erst ab Größengrenzen|Pflicht|
|Steuern|Transparenzprinzip, ESt beim Gesellschafter|Trennungsprinzip, zwei Ebenen|
|Flexibilität|hoch, formlos anpassbar|gering, strenges Aktienrecht|

+ Diese Tabelle ist aus den Folien 79–93 zusammengestellt und ergänzt. Sie beantwortet Klausuraufgabe 1a.

! In der Klausur nicht nur aufzählen: Kriterium nennen, beide Formen bewerten, am Ende eine begründete Empfehlung geben.
`);

lek("c6", "Besteuerung der Rechtsformen", "94–100",
"Kapitalgesellschaften werden auf zwei Ebenen besteuert, Personengesellschaften transparent beim Gesellschafter.", `
## Die Ertragsteuern
|Steuer|Wer zahlt|Bemessungsgrundlage|Satz|
|**ESt**|natürliche Personen mit inländischem Wohnsitz oder gewöhnlichem Aufenthalt|Einkünfte|15–42 %, mit Reichensteuer 45 %|
|**Abgeltungsteuer**|private Kapitalanleger|Kapitalerträge|25 %|
|**KSt**|juristische Personen mit Sitz oder Geschäftsleitung im Inland|Gewinn|15 %|
|**GewSt**|jeder Gewerbebetrieb im Inland|Gewerbeertrag|Messzahl 3,5 % × Hebesatz (200–600 %)|
|**SolZ**|Zuschlag|ESt oder KSt|5,5 %|

## Ebene 1: die Gesellschaft (Trennungsprinzip)
|Position|Betrag|
|Gewinn|100,00|
|GewSt: 100 × 3,5 % × 400 %|14,00|
|KSt: 15 %|15,00|
|SolZ: 5,5 % auf 15,00|0,83|
|**Steuern der Gesellschaft**|**29,83**|
|**Gewinn nach Steuern**|**70,18**|

## Ebene 2: der Gesellschafter
|Anteile liegen im …|Verfahren|Belastung|
|**Privatvermögen**|Abgeltungsteuer 25 % + SolZ auf 100 % der Dividende|kein Werbungskostenabzug|
|**Betriebsvermögen einer PersG**|Teileinkünfteverfahren: 60 % steuerpflichtig, ESt bis 45 % + SolZ|Betriebsausgaben zu 60 % abziehbar|
|**Betriebsvermögen einer KapG**|Freistellung nach § 8b KStG: nur 5 % steuerpflichtig, für die KSt ab 10 %, für die GewSt ab 15 % Beteiligung zu Jahresbeginn|Betriebsausgaben zu 100 % abziehbar|

|Rechnung|Privatvermögen|Betriebsvermögen PersG|
|Dividende|70,18|70,18|
|davon steuerfrei|–|28,07 (40 %)|
|steuerpflichtig|70,18|42,11|
|ESt (25 % / 45 %)|17,54|18,94|
|SolZ|0,96|1,04|
|ESt + SolZ|18,50|19,98|
|**Gesamtbelastung**|**48,33**|**49,81**|

+ Rechnest du mit gerundeten Zwischenwerten, kommst du an einzelnen Stellen auf einen Cent mehr (18,95 statt 18,94). Das ist unkritisch, wenn der Rechenweg stimmt. Die Folie nennt für die KapG pauschal 15 % Beteiligung. Das ist die gewerbesteuerliche Grenze, für die Körperschaftsteuer genügen 10 % (§ 8b Abs. 4 KStG).

## Personenunternehmen: Transparenzprinzip mit Wahlrecht
Die Gesellschaft zahlt Gewerbesteuer. Der Gewinn wird den Gesellschaftern zugerechnet und bei ihnen mit ESt belastet. Die Gewerbesteuer wird pauschal mit dem Faktor 3,8 auf die ESt angerechnet.
- **Regelbesteuerung**: ESt bis 45 %, sofort
- **Thesaurierungsbegünstigung**: nicht entnommener Gewinn mit 28,25 %, bei späterer Entnahme Nachversteuerung mit 25 %

|Thesaurierung zu 100 %|Betrag|
|Gewinn|100,00|
|GewSt|14,00|
|ESt 28,25 %|28,25|
|− Anrechnung 3,8 × 3,5|−13,30|
|ESt nach Anrechnung|14,95|
|SolZ|0,82|
|**Belastung vor Entnahme**|**29,77**|
|Nachversteuerungsbetrag|70,23|
|ESt 25 % + SolZ|18,52|
|**Gesamtbelastung nach Entnahme**|**48,29**|

Damit liegt die begünstigte Personengesellschaft fast genau auf dem Niveau der GmbH.

@steuer

## Option zur Körperschaftsbesteuerung
Eine Personengesellschaft kann sich wie eine Körperschaft besteuern lassen:
- fiktive Einbringung der Mitunternehmeranteile, also ein **fiktiver Formwechsel**
- KSt und GewSt gegen die Gesellschaft, kein Transparenzprinzip mehr
- gewerbesteuerliches Schachtelprivileg und Freistellung von Ausschüttungen und Veräußerungsgewinnen
- siebenjährige Sperrfrist (§ 22 Abs. 1 UmwStG)
- Verlustvorträge gehen unter

§ Einige Werte der Folien weichen vom geltenden Recht ab. Der Eingangssteuersatz der ESt beträgt 14 %. Der Anrechnungsfaktor für die Gewerbesteuer beträgt seit 2020 4,0 statt 3,8 (§ 35 EStG). Ab 2028 sinkt die KSt jährlich um einen Punkt auf 10 % im Jahr 2032, der Thesaurierungssatz sinkt stufenweise auf 25 %. Für die Klausur gelten die Werte der Vorlesung, im Rechner kannst du beides einstellen.

! Drei Zahlen zum Einprägen: 29,83 (Gesellschaft), 48,33 (Ausschüttung ins Privatvermögen), 49,81 (Ausschüttung ins Betriebsvermögen einer Personengesellschaft).
`);

lek("c7", "Wachstum und Zusammenschlüsse", "101–110",
"Je enger der Zusammenschluss, desto mehr Selbstständigkeit geben die Unternehmen auf.", `
## Größe messen
Maße sind Mitarbeiterzahl, Bilanzsumme, Umsatzerlöse und Marktanteil. Sie können sich widersprechen: Ein vollautomatisierter Betrieb hat wenige Mitarbeiter, aber hohen Umsatz. Bestimmungsgründe der Größe sind Transaktionskosten (interne &lt; externe), Kostenfunktionen und Verbundeffekte (Synergien).

## Größenklassen nach §§ 267, 267a HGB (ab 2024)
|Merkmal|Kleinst|Klein|Mittelgroß|Groß|
|Bilanzsumme|≤ 450.000 €|≤ 7,5 Mio. €|≤ 25 Mio. €|&gt; 25 Mio. €|
|Umsatzerlöse|≤ 900.000 €|≤ 15 Mio. €|≤ 50 Mio. €|&gt; 50 Mio. €|
|Mitarbeiter|≤ 10|≤ 50|≤ 250|&gt; 250|

+ Entscheidend ist, ob mindestens zwei der drei Merkmale einer Klasse nicht überschritten werden, und zwar an zwei aufeinanderfolgenden Abschlussstichtagen.

@groesse

## Internes und externes Wachstum
- **Intern**: Aufbau eigener Kapazitäten, großbetrieblich oder mehrbetrieblich
- **Extern**: Erwerb bestehender Kapazitäten (Übernahme, Fusion, Beteiligung) oder Kooperation

|Ziele von Zusammenschlüssen|Risiken|
|Wirtschaftlichkeit steigern|interne Transaktionskosten steigen|
|rationalisieren, Kosten senken|Publizität, Mitbestimmung, Wettbewerbsrecht|
|Wettbewerbsfähigkeit und Marktstellung stärken|kulturelle Differenzen|
|Risiken mindern||

## Die Bindungsstufen
|Form|Wirtschaftlich selbstständig|Rechtlich selbstständig|
|**Kooperation**|ja|ja|
|**Konzern**|nein|ja|
|**Fusion**|nein|nein|

**Kooperation** umfasst:
- Gelegenheitsgesellschaften: befristet für eine Aufgabe, v. a. im Baugewerbe
- Interessengemeinschaften: längerfristig in einzelnen Funktionen, z. B. gemeinsame F&amp;E
- Kartelle: Preis- oder Produktionskartelle
- Joint Ventures: rechtlich selbstständiges Gemeinschaftsunternehmen, v. a. im Ausland
- Strategische Allianzen: weichere Form, oft grenzüberschreitend, z. B. Telekommunikation und Luftfahrt

**Konzern** entsteht vorwiegend durch Beteiligungserwerb, freundlich oder feindlich. Meist ist er ein Unterordnungskonzern unter einheitlicher Leitung, z. B. eine Holding.

**Fusion** erfolgt durch Aufnahme (A und B gehen in C auf) oder durch Neugründung (A, B und C werden zu D).

## Wettbewerbsschutz (GWB, erstmals 1958)
- Verbot von Kartellen (mit Ausnahmen) und abgestimmtem Verhalten
- Gleichförmiges Verhalten ohne Absprache ist erlaubt, z. B. Benzinpreise
- Fusionen sind meldepflichtig; Kriterien sind Marktanteile und Umsatz
- Das Kartellamt kann verbieten, der Bundeswirtschaftsminister kann bei überragendem Interesse der Allgemeinheit trotzdem genehmigen (§ 42 GWB)
- Problem: Was ist der **relevante Markt**?

Bei Allianzen fragt das EU-Recht nach der marktbeherrschenden Stellung und nach dem **stand alone principle**: Könnte ein Partner den Zweck allein erfüllen?

! Kooperation: beide Selbstständigkeiten bleiben. Konzern: wirtschaftliche weg. Fusion: beide weg.
`);

lek("c8", "Beendigung", "111–117",
"Ein Betrieb endet freiwillig durch Verkauf, Liquidation oder Umwandlung oder erzwungen, vor allem durch Insolvenz.", `
## Varianten
|Freiwillig|Erzwungen|
|Betriebsveräußerung|Insolvenz|
|Stilllegung (Liquidation)|Entzug der Gewerbeerlaubnis|
|Umwandlung|Gründe in der Person eines Gesellschafters|

Betroffen sind Eigentümer, Geschäftsführung, Kapitalgeber, Arbeitnehmer und die Öffentlichkeit. Rechtlich geht es um Schutzrechte, Beteiligungsansprüche und Leistungsansprüche.

## Liquidation Schritt für Schritt
1. Auflösungsbeschluss der Gesellschafter- oder Hauptversammlung
2. Anmeldung zum Handelsregister
3. Liquidationseröffnungsbilanz
4. Arbeitnehmer: Interessenausgleich und Sozialplan, beim Scheitern entscheidet die Einigungsstelle
5. Gläubiger melden Ansprüche an, der Abwickler prüft, beendet Geschäfte und befriedigt die Ansprüche
6. Restvermögen geht an die Anteilseigner

## Betriebsveräußerung
Einfachere Rechtsfolgen: Die Mitbestimmungsregeln der Liquidation entfallen. Arbeitsverträge gehen auf den neuen Eigentümer über, Schutzrechte der Arbeitnehmer sind zu beachten, wettbewerbsrechtliche Folgen sind zu prüfen.

+ Der Übergang der Arbeitsverhältnisse steht in § 613a BGB.

## Insolvenz
Auslöser nach der Insolvenzordnung sind **Überschuldung** und **Illiquidität**. Ziel ist die gleichmäßige Befriedigung der Gläubiger nach der Insolvenzquote. Den Antrag stellt der Schuldner oder ein Gläubiger.
1. Insolvenzantrag beim Insolvenzgericht
2. Prüfung durch das Gericht
3. Eröffnung und Benachrichtigung der Gläubiger
4. Bestellung eines Insolvenzverwalters

+ Insolvenzquote = verteilbare Masse ÷ Forderungen der Gläubiger. Bei 200.000 € Masse und 1.000.000 € Forderungen erhält jeder 20 %. Die drohende Zahlungsunfähigkeit (§ 18 InsO) ist ein weiterer Grund, auf den sich nur der Schuldner berufen kann.

! Liquidation = freiwillig, Gläubiger werden voll bedient. Insolvenz = erzwungen, Gläubiger bekommen eine Quote.
`);
