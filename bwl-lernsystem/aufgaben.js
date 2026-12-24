// Aufgaben der Folien 60 und 353–365 sowie Klausurtraining 367–372. Lösungen sind ergänzt, wo die Folien keine nennen.
const AUFGABEN = [
{t:"Berlin Wings: Allianz oder Bahnverkehr?",f:"60",p:5,l:"b4",a:`Strategie 1 (Eintritt in die Sky-Alliance) bringt mit hinreichender Sicherheit 50.000 €. Strategie 2 (Einstieg in den Bahnverkehr) bringt mit c = 0,20 einen Gewinn von 2.000.000 € und mit r = 0,80 einen Verlust von 400.000 €.
a) Wie groß ist der Erwartungswert von Strategie 2?
b) Welche Strategie sollte die Gesellschaft wählen? Begründe.`,s:`**a)** E = 0,20 · 2.000.000 − 0,80 · 400.000 = 400.000 − 320.000 = **80.000 €**

**b)** Nach der Bayes-Regel gewinnt Strategie 2, denn 80.000 € &gt; 50.000 €. Das setzt **Risikoneutralität** voraus.

Der Erwartungswert blendet das Risiko aus: Mit 80 % Wahrscheinlichkeit entsteht ein Verlust von 400.000 €, und das Unternehmen schreibt bereits rote Zahlen. Ein **risikoaverser** Vorstand, dessen Sicherheitsäquivalent für Strategie 2 unter 50.000 € liegt, wählt Strategie 1. Für ein Unternehmen in der Krise ist das gut vertretbar.

! Rechnung, Entscheidungsregel, Annahme zur Risikoneigung, Empfehlung: So sicherst du alle Punkte.`},
{t:"Sichere 50 € oder riskante Alternative",f:"353",l:"b3",a:`A bringt mit Sicherheit 50 € Gewinn. B bringt mit c = 0,20 einen Gewinn von 2.000 € und mit r = 0,80 einen Verlust von 400 €.
a) Erwartungswert von B?
b) A oder B?`,s:`**a)** E(B) = 0,20 · 2.000 + 0,80 · (−400) = 400 − 320 = **80 €**

**b)** Nach dem Erwartungswertprinzip **B**, da 80 &gt; 50. Das gilt für risikoneutrale Entscheider. Ein risikoaverser Betrieb kann A wählen, wenn sein Sicherheitsäquivalent für B unter 50 € liegt.`},
{t:"Gewinnverteilung in der OHG",f:"354",l:"c3",a:`Gesellschafter A, B und C halten Kapitalanteile von 50.000 €, 150.000 € und 800.000 €. Der Gewinn beträgt 490.000 €. Der Vertrag regelt die Verteilung nicht. Wer erhält wie viel?`,s:`**Lösung nach Vorlesung (§ 121 HGB a. F.)**: 4 % auf den Kapitalanteil, der Rest nach Köpfen.
|Gesellschafter|4 %|Rest nach Köpfen|Gewinn|
|A|2.000|150.000|**152.000**|
|B|6.000|150.000|**156.000**|
|C|32.000|150.000|**182.000**|
|Summe|40.000|450.000|490.000|

§ Seit dem 1.1.2024 gibt es die 4-%-Regel nicht mehr. Nach § 709 Abs. 3 BGB richtet sich die Verteilung zuerst nach vereinbarten Beteiligungsverhältnissen. Versteht man die Kapitalanteile so, erhält A 24.500 €, B 73.500 € und C 392.000 €. Frage den Dozenten, welche Lösung er erwartet, oder nenne beide.`},
{t:"Swabia Airlines: Börsengang ohne paritätische Mitbestimmung",f:"355",l:"c4",a:`Die Swabia Airlines KG mit 2.100 Beschäftigten plant einen Börsengang. CEO Häberle will keine 50/50-Mitbestimmung im künftigen Aufsichtsrat. Wie berätst du ihn?`,s:`**Problem**: Eine KG ist nicht börsenfähig. Sie muss in eine börsenfähige Rechtsform wechseln. Bei der naheliegenden **AG** greift ab mehr als 2.000 Arbeitnehmern das Mitbestimmungsgesetz 1976: Der Aufsichtsrat ist paritätisch besetzt (bei Stimmengleichheit hat der Vorsitzende eine Zweitstimme). Das will Häberle nicht.

**Möglichkeiten**
- **SE (Societas Europaea)**: Die Mitbestimmung wird mit den Arbeitnehmern verhandelt. Ohne Einigung gilt eine Auffangregelung, die sich am Zustand **vor** der Gründung orientiert. Ist das Unternehmen bei der Gründung nicht mitbestimmt, kann es dabei bleiben. Die SE ist börsenfähig, benötigt aber einen grenzüberschreitenden Bezug und 120.000 € Kapital. Das spricht für die SE.
- **KGaA**: börsenfähig, aber ab 2.000 Arbeitnehmern ebenfalls paritätisch. Allerdings bestellt der Aufsichtsrat dort nicht die Geschäftsführung, die Mitbestimmung wirkt also schwächer. Kombiniert als SE &amp; Co. KGaA möglich.
- **Belegschaft unter 2.000**: Dann gälte nur Drittelbeteiligung. Bei 2.100 Beschäftigten denkbar, wirtschaftlich aber selten sinnvoll.

**Empfehlung**: Umwandlung in eine SE vor dem Börsengang, rechtlich begleitet und mit frühem Verhandlungsbeginn. Kommunikation mit der Belegschaft einplanen.

+ Die Folien geben keine Musterlösung vor. Dies ist ein begründeter Lösungsvorschlag.`},
{t:"Vier Investitionsobjekte nach der Kapitalwertmethode",f:"356",l:"e7",a:`Bestimme bei i = 5 % das vorteilhafteste Objekt.
|Objekt|t₀|t₁|t₂|
|IO 1|−5.000|3.000|3.000|
|IO 2|−4.000|2.800|2.800|
|IO 3|−3.000|2.400|2.400|
|IO 4|−2.000|1.800|1.800|`,s:`Abzinsungsfaktoren: 1/1,05 = 0,95238 und 1/1,05² = 0,90703, Summe 1,85941.
|Objekt|Barwert der Rückflüsse|C₀|
|IO 1|5.578,23|578,23|
|IO 2|5.206,35|1.206,35|
|**IO 3**|4.462,59|**1.462,59**|
|IO 4|3.346,94|1.346,94|

**IO 3** hat den höchsten Kapitalwert und ist zu wählen. Alle vier wären einzeln vorteilhaft (C₀ &gt; 0).

+ Zeitsparer: Bei gleichen Rückflüssen genügt eine Multiplikation mit der Faktorsumme. Hinweis für Fortgeschrittene: Gemessen am Einsatz ist IO 4 am rentabelsten, die Kapitalwertmethode fragt aber nach dem absoluten Zuwachs.`},
{t:"Dr. Noi Raich und die Vermögensendwertmethode",f:"357, 250–252",l:"e7",a:`Eigenkapital 100.000 €, Finanzinvestition mit 10 % Zinsen p. a. vor Steuern, Rückfluss Ende t₂. Überschüsse werden zu 8 % p. a. vor Steuern angelegt. Steuersatz 40 %. Ist die Investition vorteilhaft?`,s:`|Position|Investition 10 %|Alternative 8 %|
|Zins t₁|10.000|8.000|
|− Steuern|−4.000|−3.200|
|= Wiederanlage in t₁|6.000|4.800|
|Zins t₂ nach Steuern|6.000|4.800|
|Ertrag der Wiederanlage 8 %|480|384|
|− Steuern darauf|−192|−153,60|
|Rückfluss|100.000|100.000|
|**Endwert**|**112.288**|**109.830,40**|

Der Endwert der Investition liegt um **2.457,60 €** höher. Raich sollte sich für sie entscheiden.`},
{t:"Zweck kalkulatorischer Kosten",f:"358",l:"f7",a:`Welchen Zweck verfolgt man in der Kostenrechnung mit dem Ansatz kalkulatorischer Kosten?`,s:`Kalkulatorische Kosten sollen den **tatsächlichen, betriebsbedingten Werteverzehr** erfassen, unabhängig davon, ob und in welcher Höhe er in der Buchhaltung als Aufwand erscheint.
- **Opportunitätskosten berücksichtigen**: Eigenkapital, eigene Räume und Arbeitskraft des Unternehmers haben einen Wert, auch wenn nichts gezahlt wird (Zusatzkosten).
- **Richtige Preise**: Verkaufspreise sollen den vollen Werteverzehr decken.
- **Vergleichbarkeit**: Betriebe mit Eigen- und Fremdkapital, eigenen oder gemieteten Räumen, als Personen- oder Kapitalgesellschaft werden vergleichbar.
- **Glättung**: Schwankende Wagnisverluste werden gleichmäßig verteilt.
- **Substanzerhaltung**: Kalkulatorische Abschreibungen können vom Wiederbeschaffungswert ausgehen (Anderskosten).`},
{t:"Fluktuation senken",f:"359",l:"d3",a:`Mittelständler, ca. 1.000 Mitarbeiter, Fluktuationsrate ca. 30 % und steigend.
a) Möglichkeiten bei den Arbeitsbedingungen?
b) Möglichkeiten bei der Vergütung?`,s:`**a) Arbeitsbedingungen**
- **Job-Enlargement**: Aufgaben erweitern, gegen Monotonie
- **Job-Enrichment**: mehr Verantwortung und Entscheidungsspielraum
- **Job-Rotation**: Wechsel, breitere Qualifikation
- **Selbststeuernde Gruppen**: Eigenverantwortung im Team
- **Arbeitsplatz**: Ergonomie, Ausstattung, flexible Arbeitszeit und mobiles Arbeiten
- **Arbeitsumfeld**: Betriebsklima, Führungsverhalten, Einarbeitungsprogramme

**b) Vergütung**
- Zeitlohn marktgerecht anheben, transparente Struktur
- Akkordlohn nur, wo Qualität und Gesundheit nicht leiden
- Prämien und Leistungszulagen, auch für Betriebszugehörigkeit
- Erfolgsbeteiligung, z. B. Belegschaftsaktien
- Cafeteria-System

**Einordnung**: Zuerst Ursachen ermitteln (Austrittsgespräche). Bei Kosten von 20.000–150.000 € je Wechsel (Folie 135) und rund 300 Abgängen im Jahr entstehen mindestens 6 Mio. € Kosten. Maßnahmen rechnen sich daher schnell.`},
{t:"ABC-Analyse der Buchstabensuppe-GmbH",f:"360",l:"d5",a:`Führe eine ABC-Analyse durch.
|Nr.|Verbrauch (ME)|Preis (€)|
|1|156|96|
|2|728|5|
|3|104|375|
|4|208|21,75|
|5|156|62,50|
|6|312|3,75|
|7|130|200|
|8|520|2|
|9|260|15|
|10|26|3.500|`,s:`|Nr.|Wert (€)|Anteil|kumuliert|Gruppe|
|10|91.000|46,67 %|46,67 %|A|
|3|39.000|20,00 %|66,67 %|A|
|7|26.000|13,33 %|80,00 %|A|
|1|14.976|7,68 %|87,68 %|B|
|5|9.750|5,00 %|92,68 %|B|
|4|4.524|2,32 %|95,00 %|B|
|9|3.900|2,00 %|97,00 %|C|
|2|3.640|1,87 %|98,87 %|C|
|6|1.170|0,60 %|99,47 %|C|
|8|1.040|0,53 %|100,00 %|C|
|Summe|195.000|100 %|||

|Gruppe|Mengenanteil|Wertanteil|
|A (10, 3, 7)|10 % (260 von 2.600 ME)|80 %|
|B (1, 5, 4)|20 %|15 %|
|C (9, 2, 6, 8)|70 %|5 %|

**Folgerung**: A-Teile intensiv steuern (Wertanalyse, Bezugsquellen, Just in Time), C-Teile vereinfacht beschaffen.`},
{t:"Einordnung von Geschäftsfällen",f:"361–362",l:"f2",a:`Ordne ein: Auszahlung/Ausgabe/Aufwand/Kosten oder Einzahlung/Einnahme/Ertrag/Leistung?
a) Rohstoffe auf Ziel gekauft und eingelagert
b) Die Rohstoffe werden in der Folgeperiode verbraucht
c) Bankkredit wird dem Girokonto gutgeschrieben
d) Nicht betriebsnotwendige Beteiligung mit Gewinn verkauft
e) Lieferantenverbindlichkeit bar beglichen
f) Waren bar verkauft
h) Werkhalle brennt ab, keine Versicherungsleistung
i) Rohstoffe auf Ziel gekauft (Frage nach der Auszahlung)
j) Überzählige Maschine zum Buchwert auf Ziel verkauft
k) Bilanziell abgeschriebene Maschine wird kalkulatorisch abgeschrieben
m) Reparaturrechnung im Dezember, Zahlung im neuen Jahr`,s:`|Fall|Lösung|Begründung|
|a|Ausgabe, kein Aufwand|Geldvermögen sinkt, Reinvermögen nicht|
|b|Aufwand, keine Ausgabe|Reinvermögen sinkt, Geldvermögen nicht|
|c|Einzahlung, keine Einnahme|Zahlungsmittel steigen, Verbindlichkeiten auch|
|d|Ertrag, keine Leistung|Reinvermögen steigt, aber betriebsfremd|
|e|Auszahlung, keine Ausgabe|Zahlungsmittel sinken, Verbindlichkeit fällt weg|
|f|Einzahlung = Einnahme|Zahlungsmittel und Geldvermögen steigen|
|h|Aufwand, keine Kosten|außergewöhnlich, neutral|
|i|Ausgabe, keine Auszahlung|Verbindlichkeiten steigen, Kasse unverändert|
|j|Einnahme, kein Ertrag|Geldvermögen steigt, Sachvermögen sinkt gleich stark|
|k|Kosten, kein Aufwand|Anderskosten|
|m|Ausgabe = Aufwand|Geld- und Reinvermögen sinken|

+ Die Buchstaben g und l fehlen auch auf den Folien. Bei d) schreibt die Folie „kein Erlös“, gemeint ist „keine Leistung“.`},
{t:"Müsli-GmbH: Stückkosten und Deckungsbeitrag",f:"363",l:"f9",a:`E = 50x, K = 20.000 + 10x, geplante Menge x = 800 Stück. Ermittle k, g, db, G und DB.`,s:`|Größe|Rechnung|Ergebnis|
|Stückkosten k|20.000 ÷ 800 + 10|**35 €**|
|Stückgewinn g|50 − 35|**15 €**|
|Deckungsbeitrag je Stück db|50 − 10|**40 €**|
|Periodengewinn G|40.000 − 28.000|**12.000 €**|
|Deckungsbeitrag je Periode DB|40 · 800|**32.000 €**|

Probe: DB − K<sub>f</sub> = 32.000 − 20.000 = 12.000. Break-even bei 20.000 ÷ 40 = 500 Stück.`},
{t:"Schuster Charly Choo: summarisch oder differenzierend?",f:"364–365",l:"f8",a:`Vorjahr: MEK 300.000 €, MGK 21.000 €, FEK 350.000 €, FGK 329.000 €, VGK 95.000 €. Neuer Auftrag: 10.000 € MEK und 2.000 € FEK. Gewinnzuschlag 10 % auf die Selbstkosten.
a) Angebotspreis bei summarischer Kalkulation auf Basis aller Einzelkosten, der MEK oder der FEK?
b) Bewerte die summarische Zuschlagskalkulation.
c) Angebotspreis bei differenzierender Kalkulation?`,s:`**a)** Gemeinkosten gesamt: 21.000 + 329.000 + 95.000 = 445.000 €. Einzelkosten des Auftrags: 12.000 €.
|Basis|Zuschlagssatz|Gemeinkosten|Selbstkosten|Angebotspreis (+10 %)|
|Einzelkosten 650.000|68,46 %|8.215,38|20.215,38|**22.236,92 €**|
|MEK 300.000|148,33 %|14.833,33|26.833,33|**29.516,67 €**|
|FEK 350.000|127,14 %|2.542,86|14.542,86|**15.997,14 €**|

**b)** Einfach und ohne Kostenstellen anwendbar. Der Preis hängt aber stark von der **willkürlich gewählten Basis** ab: Hier liegen fast 13.500 € zwischen niedrigstem und höchstem Ergebnis. Es gibt keinen Verursachungsbezug zwischen Basis und Gemeinkosten. Sinnvoll nur bei sehr geringem Gemeinkostenanteil.

**c)** Sätze: MGK 21.000 ÷ 300.000 = 7 %. FGK 329.000 ÷ 350.000 = 94 %. Herstellkosten der Periode 1.000.000 €, also VGK 95.000 ÷ 1.000.000 = 9,5 %.
|Position|Betrag (€)|
|MEK|10.000,00|
|+ MGK 7 %|700,00|
|+ FEK|2.000,00|
|+ FGK 94 %|1.880,00|
|= Herstellkosten|14.580,00|
|+ VGK 9,5 %|1.385,10|
|= Selbstkosten|15.965,10|
|+ Gewinn 10 %|1.596,51|
|**= Angebotspreis**|**17.561,61**|`}
];

const KLAUSUR = [
{t:"Rechtsformwahl und Steuern",f:"367",p:28,m:43,l:"c6",a:`Lisa Lustig und Kevin Klein wollen sich mit einem Beratungsunternehmen zur KI-Einführung im Mittelstand selbstständig machen. OHG oder AG?
a) Nenne die entscheidenden Determinanten der Rechtsformwahl und wäge beide Formen ab.
b) Gibt es eine der OHG vergleichbare Rechtsform, bei der die persönliche Haftung begrenzt werden kann? Wie geht das für beide Gesellschafter? Nenne und beschreibe die Formen kurz.
c) Es liegt eine AG vor. Beschreibe an einem eigenen Beispiel, wie Gewinne auf Gesellschafts- und Gesellschafterebene besteuert werden. Die Aktien liegen im Betriebsvermögen einer Personengesellschaft mit zwei Gesellschaftern (je 50 %). ESt-Satz 45 %, keine Kirchensteuer, zwei Nachkommastellen.`,s:`**a) Determinanten und Abwägung**
|Kriterium|OHG|AG|
|Haftung|beide persönlich, unbeschränkt, gesamtschuldnerisch|nur Gesellschaftsvermögen|
|Kapital|kein Mindestkapital|50.000 € Grundkapital|
|Leitung|beide führen selbst|Vorstand, zusätzlich Aufsichtsrat nötig|
|Publizität|erst ab Größengrenzen|Pflicht|
|Mitbestimmung|keine unternehmerische|bei Größe möglich|
|Finanzierung|begrenzt auf Privatvermögen und Kredit|Kapitalmarktzugang|
|Steuern|Transparenzprinzip, GewSt-Anrechnung|Trennungsprinzip, zwei Ebenen|
|Gewinnbeteiligung|vertraglich frei|nach Anteilen|
|Flexibilität|hoch|gering, formstreng|

**Empfehlung**: Für zwei Gründer mit Beratungsgeschäft und geringem Kapitalbedarf ist die AG zu aufwendig. Für die OHG sprechen Kosten und Flexibilität, dagegen spricht die Haftung. Das leitet zu b) über.

**b) Haftung begrenzen**
- **KG**: Der Komplementär haftet unbeschränkt, der Kommanditist nur mit seiner Einlage (§ 171 HGB). Damit ist aber nur **einer** der beiden geschützt.
- **GmbH &amp; Co. KG**: Komplementärin ist eine GmbH, die mit ihrem Gesellschaftsvermögen haftet. Lisa und Kevin sind Kommanditisten und zugleich Gesellschafter der GmbH. So ist die Haftung für **beide** begrenzt, und es bleibt steuerlich und rechtlich eine Personengesellschaft.

**c) Beispiel mit Gewinn 100,00 und Hebesatz 400 %**
|Ebene AG|Betrag|
|Gewinn|100,00|
|GewSt 3,5 % · 400 %|14,00|
|KSt 15 %|15,00|
|SolZ 5,5 %|0,83|
|Steuern der AG|29,83|
|Dividende|70,18|

|Ebene Gesellschafter (Teileinkünfteverfahren)|Gesamt|je Gesellschafter|
|Dividende|70,18|35,09|
|steuerfrei 40 %|28,07|14,04|
|steuerpflichtig 60 %|42,11|21,05|
|ESt 45 %|18,94|9,47|
|SolZ 5,5 %|1,04|0,52|
|Steuer|19,98|9,99|

**Gesamtbelastung**: 29,83 + 19,98 = **49,81**. Netto bleiben 50,19, je Gesellschafter rund 25,10.

Erklärung: Trennungsprinzip, die AG ist eigenes Steuersubjekt. Bei der Personengesellschaft gilt Transparenz, die Dividende wird den Gesellschaftern je zur Hälfte zugerechnet. Das Teileinkünfteverfahren mildert die Doppelbelastung.

+ Beträge weichen je nach Rundung um einen Cent ab. Unterstellt ist, dass bei der Personengesellschaft keine zusätzliche GewSt anfällt (Schachtelprivileg ab 15 % Beteiligung). Diese Annahme gehört in die Klausurantwort.`},
{t:"Finanzierung aus Abschreibungen",f:"368",p:6,m:9,l:"e2",a:`Norbert Nerd liest, dass ein Konzern 700 Mio. € Investitionen „aus Abschreibungen“ finanziert. Er will seine IT-Ausstattung für 10.000 € ebenso bezahlen, weil er 10.000 € von seinem 3D-Drucker abgeschrieben habe.
a) Erkläre Nerd seinen Irrtum an diesem Beispiel: Erlöse 100, sonstige Aufwendungen 65, Abschreibungen 20, Gewinn 15. Alle Erlöse und Aufwendungen sind bar, der Gewinn wird bar entnommen. Wie groß ist das Finanzierungsvolumen?
b) Erläutere Kapitalfreisetzungs- und Kapazitätserweiterungseffekt.`,s:`**a)** Abschreibungen sind Aufwand **ohne Auszahlung**. Sie bringen kein Geld. Geld fließt nur über **Umsatzerlöse** zu, in deren Preis die Abschreibungen einkalkuliert sind.
|Zahlungsrechnung|Betrag|
|Einzahlungen aus Erlösen|100|
|− Auszahlungen für sonstige Aufwendungen|−65|
|− Entnahme des Gewinns|−15|
|**= Finanzierungsvolumen**|**20**|

Es bleibt genau der Betrag der Abschreibungen, weil er den ausschüttbaren Gewinn mindert, aber nicht abfließt. Nerd nutzt den Drucker privat und erzielt damit **keine Erlöse**. Seine „Abschreibung“ ist nur ein Wertverlust, es gibt nichts zu finanzieren.

**b)**
- **Kapitalfreisetzungseffekt**: Über die Erlöse fließen Abschreibungsgegenwerte zurück, bevor die Anlage ersetzt werden muss. Bis dahin steht das Kapital frei zur Verfügung.
- **Kapazitätserweiterungseffekt** (Lohmann-Ruchti): Werden die freigesetzten Mittel laufend in gleichartige Anlagen investiert, steigt die Periodenkapazität ohne Zufuhr neuen Kapitals. Voraussetzungen: Erlöse decken die Abschreibungen, gleichbleibende Preise, teilbare Anlagen, Absatz für die Mehrmenge.`},
{t:"Grundlagen und Definitionen",f:"369",p:5,m:9,l:"a4",a:`Kurz und präzise:
a) Durch welche Eigenschaften zeichnet sich ein vollkommener Markt aus?
b) Was ist ein Pareto-Optimum?
c) Warum gibt es aus Sicht der Transaktionskostentheorie Unternehmen? Gehe auf die Grundlagen der Theorie ein.`,s:`**a)** Atomistische Marktstruktur, homogene Güter, vollständige Markttransparenz, unbegrenzte Mobilität mit freiem Marktzu- und -austritt, rationales nutzenmaximierendes Verhalten, keine Transaktionskosten.

**b)** Ein Zustand, in dem kein Marktteilnehmer bessergestellt werden kann, ohne dass mindestens ein anderer schlechtergestellt wird.

**c)** Nach **Coase** verursacht die Nutzung des Marktes Kosten für Suche, Verhandlung, Abschluss, Kontrolle und Anpassung (externe TAK). Sie sind nicht mit Produktionskosten zu verwechseln. Ursachen sind **begrenzte Rationalität** und **Opportunismus** der Partner. Auch die Organisation im Unternehmen kostet (interne TAK). Unternehmen entstehen, wenn **interne TAK &lt; externe TAK** sind. Dieselbe Abwägung entscheidet über Make or buy.`},
{t:"Marketing",f:"370",p:5,m:8,l:"d9",a:`Benenne und erläutere kurz die zentralen, klassischen Instrumente des Marketings.`,s:`Die vier Instrumente bilden zusammen den **Marketing-Mix**:
1. **Produkt- und Programmpolitik**: Gestaltung der Produkteigenschaften (Grund- und Zusatznutzen) und des Programms (Innovation, Variation, Elimination).
2. **Preispolitik**: Festlegung von Preisen und Konditionen, kosten-, nachfrage- oder konkurrenzorientiert; Skimming, Penetration, Preisdifferenzierung.
3. **Distributionspolitik**: Weg zum Kunden, direkt oder indirekt über Handelsvertreter, Groß- und Einzelhandel; Vertragshändler, Franchise.
4. **Kommunikationspolitik**: Werbung i. e. S. (Nachfrager), Verkaufsförderung (Absatzmittler), Public Relations (Öffentlichkeit).

! Der fünfte Punkt steckt oft im Schlusssatz: Die Instrumente müssen aufeinander abgestimmt sein. Marktforschung liefert die Informationen dafür.`},
{t:"Divisionskalkulation",f:"371",p:6,m:9,l:"f8",a:`Stufe 1: 500 t Basismischung, Stufenkosten 62.000 €. Stufe 2: 450 t davon eingesetzt, daraus 300 t Endprodukt, Stufenkosten 21.000 €. Abgesetzt: 250 t, Vertriebskosten 8.250 €. Kalkuliere die Selbstkosten je Tonne.`,s:`Mehrstufige Divisionskalkulation, weil sich die Mengen je Stufe unterscheiden:
1. **Stufe 1**: 62.000 ÷ 500 = 124 € je t Basismischung
2. **Stufe 2**: (450 · 124 + 21.000) ÷ 300 = (55.800 + 21.000) ÷ 300 = 76.800 ÷ 300 = **256 €** Herstellkosten je t Endprodukt
3. **Vertrieb**: 8.250 ÷ 250 = 33 € je abgesetzter t

**Selbstkosten: 256 + 33 = 289 € je Tonne**

! Typischer Fehler: Vertriebskosten durch die produzierte statt durch die abgesetzte Menge teilen.`},
{t:"Äquivalenzziffernkalkulation",f:"372",p:10,m:15,l:"f8",a:`Die Drahto AG zieht fünf Sorten Silberdraht. Die Basisvariante BV1 wird zehnmal gezogen, die Variante Ultra (UV) fünfmal so häufig. Die Zwischenvarianten ZV1 und ZV2 werden doppelt und viereinhalbmal so oft gezogen wie BV1, die neue Basisvariante BV2 1,2-mal so oft. Mengen: BV1 1.000.000, BV2 250.000, ZV1 und ZV2 je 380.000, UV 1.500.000 Spulen. Gesamtkosten 98.049.000 €. Ermittle die Selbstkosten je Variante und Spule.`,s:`Einheitssorte ist BV1 mit Ziffer 1. „Zehnmal gezogen“ ist nur Bezugsgröße.
|Sorte|Menge|Ziffer|Rechnungseinheiten|€ je Spule|Gesamtkosten €|
|BV1|1.000.000|1,0|1.000.000|**8,70**|8.700.000|
|BV2|250.000|1,2|300.000|**10,44**|2.610.000|
|ZV1|380.000|2,0|760.000|**17,40**|6.612.000|
|ZV2|380.000|4,5|1.710.000|**39,15**|14.877.000|
|UV|1.500.000|5,0|7.500.000|**43,50**|65.250.000|
|Summe|||11.270.000||98.049.000|

Kosten je Rechnungseinheit: 98.049.000 ÷ 11.270.000 = **8,70 €**. Mal Ziffer ergibt die Stückkosten. Die Summe der Gesamtkosten bestätigt die Rechnung.`}
];
