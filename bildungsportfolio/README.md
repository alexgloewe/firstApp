# Bildungsportfolio – Comenius-Schule Wünsdorf

Web-App zur Dokumentation des Bildungsportfolios im Schulversuch „Duales Lernen – Säule II“
(Konzept, Abschnitt 7.3 und Anlagen 4–6).

## Start

`index.html` in einem aktuellen Browser öffnen (iPad/Safari, Chrome, Edge, Firefox).
Keine Installation, kein Server. Die Daten bleiben im Browser des Geräts (localStorage).
**Regelmäßig unter „Einstellungen & Daten“ eine Sicherung herunterladen.**

## Funktionen

- **Schüler:innen**: Stammdaten, Bildungsgang, Förderschwerpunkt, Abschlussziel, Prognose Ende Jg. 8, G/E-Differenzierung ab Jg. 9
- **Lernnachweise**: Projekte, Praxisnachweise (Teil D), digitale Kompetenzen (Teil E), Wahlmodule, Lernprodukte.
  Jeder Nachweis wird dreifach verbucht: Kompetenzen/Themen der Matrix, Stundenäquivalent je Fächergruppe, Niveaustufe.
- **Validierung**: Selbstreflexion + Fachurteil + Sichtung durch Mentor:in; Präsentation
- **Drei Nachweisebenen**: Abdeckung der Kompetenz- und Themenmatrix, Stundenkontingent je Fächergruppe (mit zeitanteiligem Soll), Niveaustufen je Fach mit Abschlussbezug
- **Zielvereinbarungen** mit Überprüfungsdatum und Status
- **Lernberatung**: wöchentliche Gespräche (Feed Up / Feed Back / Feed Forward), Selbst- und Mentoreneinschätzung
- **Graduierung**: Einsteiger – Kenner – Könner – Meister, Antrag, Beobachtungsphase, Entscheidung
- **Leistungsbewertung**: Noten (1+ bis 6) und Verbalbeurteilungen je Fach und Art (Klassenarbeit, Lernerfolgskontrolle, Projektpräsentation, Portfolio-Arbeit, Mitarbeit, praktische Leistung), Übersicht je Fach mit rechnerischem Wert (Anteil Klassenarbeiten einstellbar), halbjährliche Lernentwicklungsberichte mit Arbeits- und Sozialverhalten
- **Anwesenheit minutengenau**: Kommen und Gehen je Schultag (Uhrzeit eintragen oder „Jetzt“ stempeln), Nettoanwesenheit = Zeit im Tagesrahmen abzüglich Pausen; wer früher kommt, darf früher gehen – die App zeigt „darf gehen ab“. Fehlende Minuten werden als entschuldigt oder unentschuldigt verbucht; ganze Fehltage, Beurlaubung, Praxislernen, Bemerkung. Tagesrahmen, Pausen, Soll je Wochentag und Toleranz unter „Einstellungen“. Je Schüler:in Kalender mit Nettozeiten, Tagesprotokoll, Fehlzeit in Stunden:Minuten und Fehlquote (Schule / Praxislernen)
- **Klassenkonferenz**: Feststellung von Vollständigkeit und Plausibilität je Jahrgangsstufe
- **Projekte** mit Stundenmapping; Sammeleintrag für mehrere Schüler:innen
- **Kompetenzmatrix** (Anlage 6), Import per Einfügen aus Excel/Word
- **Druckfassung** (Teile A–H) und **Zusammenfassung für den Schulwechsel** nach Fächergruppen
- Sicherung/Wiederherstellung als JSON, Rückgängig

## Noch abzustimmen

- Gliederung der Druckfassung an die Mustergliederung (Anlage 5) anpassen – Anlage 5 lag nicht vor.
- Soll-Nettoanwesenheit je Wochentag festlegen (Vorbelegung: Mo 5:00, Di–Fr 6:00 Stunden bei 30 min Pausen, Rahmen 7.15–13.15/14.15 Uhr).
- Gewichtung der Klassenarbeiten an das Leistungsbewertungskonzept (Anlage 3) anpassen – Anlage 3 lag nicht vor.
- Kontingentstundentafel (Anlage 1 Sek I-V) und Niveaustufen-Abschlussbezug unter „Einstellungen“ eintragen;
  die Werte in den Beispieldaten sind Platzhalter.
- Datenschutz: Für den Echtbetrieb mit mehreren Lehrkräften wird eine zentrale, datenschutzkonforme Ablage benötigt
  (z. B. schulischer Server oder Schul-Cloud); diese Version speichert nur lokal.
