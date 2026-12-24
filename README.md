# IBW Studium

Mein Studien-Dashboard für **Internationale Betriebswirtschaft (B.A.) an der Hochschule Aalen**.

**Website öffnen:** https://kiyo0711.github.io/ibw-studium/

## Was drin ist

- **Heute**: nächste Vorlesungen, Termine der Hochschule, Lernzeit, To-dos, Prüfungen, Studienfortschritt
- **Kalender**: Stundenplan aus dem sPlan, offizielle Hochschultermine, eigene Termine, Prüfungen und Fristen. Fremde Übungsgruppen lassen sich ausblenden.
- **To-dos**: mit Fach, Fälligkeit und Priorität
- **Klausurenplan**: Datum, Raum, Hilfsmittel, Anmeldung, Countdown und automatischer Lernplan
- **Module & Noten**: alle 7 Semester (210 CP), Kontakt zu Dozent:innen, Notenschnitt und Wunschschnitt-Rechner
- **Lernzettel**: pro Fach, mit Vorlagen, Karteikarten-Modus, Vorlesungsmitschriften und Druck/PDF
- **Planung**: Praxissemester (Bewerbungen), Auslandssemester (Partnerhochschulen), Bachelorthesis, jeweils mit Checkliste
- **Lern-Timer**: Fokus- und Pausenphasen, zählt die Lernzeit pro Fach
- **Erinnerungen**: Prüfungen, To-dos und Fristen in den Handy-Kalender übertragen
- **Offline nutzbar** und als App auf dem Home-Bildschirm

Oben wählst du das Semester (1–7). Alles richtet sich danach.

## Klausurtrainer Intercultural Management

Multiple-Choice-Quiz mit allen offiziellen Übungsfragen aus Vorlesung 1–6, den Midterm-Zusatzfragen und 76 weiteren Fragen aus Folien und Readings (von Claude erstellt, im Quiz gekennzeichnet). Mit einem sehr schweren Extra-Set (81 Fragen, schwerer als die Klausur) samt eigener sehr schwerer Probeklausur, einer normalen Probeklausur (50 Fragen, 60 Minuten, 70 % Grundlagenfragen und 30 % logische Ableitungen, Note nach Notenskala) und Lernzetteln je Vorlesung. Die Antwortoptionen werden bei jedem Durchgang neu gemischt. Falsche Antworten kommen so lange wieder, bis sie 3× hintereinander richtig sind. Unsichere Fragen lassen sich auf eine Merkliste setzen und dort mit Lösung nachlesen oder gezielt üben; die Merkliste bleibt auch beim Zurücksetzen des Fortschritts erhalten. Der Fortschritt bleibt im Browser gespeichert.

**Quiz öffnen:** https://kiyo0711.github.io/ibw-studium/klausurtrainer/

## MATLAB Quest: Mathe 1 (WiMa)

Lernspiel für den MATLAB-Teil von Mathe 1. Enthält alle Beispiele und Aufgaben aus dem Übungs-LiveScript, die Probeklausur und die drei Klausuren (WiSe 24/25, SoSe 25, WiSe 25/26), die Newton-Funktion und die Formelsammlung. Wo die Übungsdatei keine MATLAB-Lösung hatte (z. B. Aufgaben 1a–1d, 3b, 5, 6, 8, 13, 15, 16), sind Lösungen ergänzt und im Spiel gekennzeichnet.

- **Begehbare Pixelwelt** aus 14 zusammenhängenden Gebieten in der Reihenfolge der Vorlesung. Du läufst mit Pfeiltasten/WASD oder am Handy mit dem Joystick zu den Übungsplätzen (Terminals) und Stationen (Quiz, Befehle, Rechnen, Training). Vor jedem Tor wartet ein Endboss; erst wenn er besiegt ist, geht es ins nächste Gebiet. Besuchte Gebiete erreichst du per Schnellreise über die Karte.
- **Level**: Du schreibst das Skript selbst, Zeile für Zeile, mit 5 Herzen. 3 Sterne ohne Fehler.
- **Endbosse**: In den sechs Klausur-Gebieten sind die Klausuraufgaben der Boss, mit je 4 Phasen (eine pro Klausur): Summen-Golem, Funktions-Hydra, Polynom-Krake, Vektor-Drache, Leontief-Titan, Eigen-Phantom. In den anderen Gebieten ist die schwerste Übungsaufgabe der Boss, bei Linearer Optimierung ein Quiz-Kampf. Jede richtige Zeile ist ein Treffer.
- **Boss-Arena**: eine ganze Klausur in 90 Minuten mit den Punkten aus der Musterlösung.
- **Tagesquests** mit Truhe, XP, Level, Kombos, Tagesserie, Trophäen, Blitzrunde, Soundeffekte.
- **Lernzeit-Rechner**: zeigt, wie lange es noch dauert, bis alles sitzt und bis du klausurfit bist.

**Spiel öffnen:** https://kiyo0711.github.io/ibw-studium/matlab-trainer/

## BWL Lernsystem: Einführung in die internationale BWL

Lernsystem zur Vorlesung im WS 2026/27 mit allen Kapiteln A bis G (von Claude aus den Folien erstellt): 46 Lektionen, 117 Karteikarten mit Wiederholungsplan, 151 Quizfragen, Zuordnungsübungen, 22 Rechner, ein Rechentrainer mit Zufallszahlen und eine Probeklausur mit Lösungswegen. Zu jedem Kapitel gibt es ein vertontes Übersichtsvideo (2 bis 3 Minuten, computergenerierte Stimme, mit Untertiteln, Sprungmarken und Text zum Nachlesen). Die Startseite ist ein 3D-Film zum Scrollen; er lässt sich überspringen oder ganz ausschalten. Der Fortschritt bleibt im Browser gespeichert.

**Lernsystem öffnen:** https://kiyo0711.github.io/ibw-studium/bwl-lernsystem/

## Wo liegen meine Daten?

Im Browser auf deinem Gerät, nicht in diesem Repository.
Unter *Einstellungen → Handy und Laptop abgleichen* kannst du deine Geräte verbinden. Dann liegt zusätzlich eine Kopie in einem **privaten Gist** in deinem GitHub-Konto (`ibw-studium-daten.json`), über den sich die Geräte abgleichen. Den Gist bitte nicht löschen.
Unter *Einstellungen → Sicherung* lädst du außerdem jederzeit alles als Datei herunter.

## Hochschultermine aktualisieren

Die offiziellen Termine stehen in `assets/data.js` unter `TERMS`. Sobald die Hochschule den Terminplan für das nächste Semester veröffentlicht, dort neue Zeilen ergänzen.

## Stundenplan für ein neues Semester

1. Im [sPlan](https://vorlesungen.htw-aalen.de/splan/) den iCal-Link für dein neues Semester kopieren.
2. In [`stundenplan-url.txt`](stundenplan-url.txt) als neue Zeile einfügen und speichern.
3. Fertig. GitHub lädt den Plan sofort und danach jede Nacht neu (*Actions → Stundenplan aktualisieren*).

Falls GitHub den automatischen Abruf nach längerer Inaktivität pausiert: unter *Actions* einmal auf „Enable workflow“ klicken.

## Anpassen

- Module, CP und Namen: direkt auf der Website unter *Module & Noten → Bearbeiten*
- Grundgerüst des Curriculums: `assets/data.js`
- Farben und Schrift: `assets/style.css`

Keine Build-Tools nötig, es sind einfache HTML-, CSS- und JavaScript-Dateien.
