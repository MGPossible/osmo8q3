# Diffusion & Osmose – Membran-Labor

Interaktive Web-Simulation für den Biologie-Unterricht: Zwei Kompartimente, getrennt durch
eine semipermeable Biomembran. Lernende stellen Konzentrationen links und rechts ein und
untersuchen Diffusion (permeables Glycerin), Osmose (impermeable Glucose und Salz) und den
Weg zum dynamischen Gleichgewicht – inklusive zeitlichem Diagramm, Messwerten und Presets.

## Veröffentlichung auf GitHub Pages – ohne Terminal

1. **Repository anlegen:** Öffne [github.com](https://github.com), wähle „New repository“,
   gib einen Namen ein und wähle – sofern keine andere Sichtbarkeitsvorgabe besteht – „Public“.
2. **Dateien hochladen:** Wähle „Add file → Upload files“ und ziehe alle Projektdateien
   hinein. Lege `.github/workflows/deploy.yml` bei Bedarf separat über
   „Add file → Create new file“ an. Als Dateinamen exakt `.github/workflows/deploy.yml`
   eingeben, den vollständigen Dateiinhalt einfügen und „Commit changes“ anklicken.
3. **GitHub Pages aktivieren:** Öffne „Settings → Pages → Build and deployment → Source“
   und wähle „GitHub Actions“.
4. **Veröffentlichung starten:** Öffne „Actions“. Warte, bis der Workflow erfolgreich
   abgeschlossen ist. Falls kein Lauf gestartet wurde, wähle „Actions → Deploy → Run workflow“.
5. **Simulation öffnen:** Die Adresse findest du unter „Settings → Pages“. Sie hat häufig
   die Form `https://BENUTZERNAME.github.io/REPOSITORYNAME/`.

Alternativ läuft die Simulation auch komplett offline: `index.html` per Doppelklick öffnen
(keine Server, keine Abhängigkeiten nötig).

## Bedienung

- **Start/Pause:** Button „⏸ Pause/▶ Weiter“ oder Leertaste.
- **Zurücksetzen:** „↺ Reset“ (unten oder oben rechts) – stellt alle Reglerwerte als
  Ausgangszustand wieder her, Zeit und Diagramm beginnen bei 0.
- **Parameter:** Regler **und** Zahlenfeld je Substanz und Seite (0–300 mM; Komma oder
  Punkt möglich). Die Temperatur (4–40 °C) beschleunigt Diffusion und erhöht π nach
  Stokes-Einstein bzw. van ’t Hoff. Der Schalter „Membran“ entfernt die Barriere:
  freier Diffusionsraum ohne Osmose.
- **Messwerte:** Tabelle rechts (Konzentrationen, osmotischer Druck π, effektive
  Osmolarität, Volumina) plus Status-Chips unter dem Tank; alle mit Einheiten.
- **Diagramm:** Zeitverlauf links/rechts, wählbar je Substanz oder Volumen; Marker per
  Maus/Touch oder Pfeiltasten (Shift = 10 Schritte).
- **Presets:** sechs typische Versuchsaufbauten unter den Reglern.
- **Darstellungsebenen:** Wasserteilchen, gelöste Teilchen, Flusspfeil, Beschriftung –
  jeder Schalter beeinflusst nur die Ansicht, nie die Physik.

## Wissenschaftliche Grundlagen

- **Van ’t Hoff:** π = i·c_osm·R·T (c in mol/m³, R = 8,314 J/(mol·K), T in K).
  NaCl zählt als i = 2 Teilchen; Glycerin ist osmotisch nicht wirksam (σ = 0), weil es
  die Membran passiert.
- **Osmose:** J_v = L_p·A·(Δπ − ρ·g·Δh*); Wasser fließt zur Seite mit dem höheren
  osmotischen Druck, bis Hydrostatik und Osmose im Gleichgewicht stehen.
- **Diffusion:** Fluss ∝ Konzentrationsgefälle; Temperaturabhängigkeit nach
  Stokes-Einstein (D ∝ T/η(T) mit Tabellen-Viskosität für Wasser).
- **Belegstufen:** etablierte Gleichungen und Konstanten (Theorie), kalibrierte
  Zeitraffungs- und Skalierungsfaktoren (Modellparameter), Teilchenpunkte als
  Maßstabsmodell (illustrativ) – siehe `docs/MODELL.md` mit vollständiger Parameter-
  und Quellentabelle.

## Modellannahmen und Grenzen

- Membran nur als Barriere mit Stoff-Permeabilität; keine Kanäle, Pumpen, Aquaporine.
- Hydrostatik didaktisch skaliert (3,7 kPa pro mL Spiegel-Differenz); reale osmotische
  Drücke entsprächen Zehner-Meter Wassersäule.
- Deutliche Zeitraffung gegenüber realen Permeabilitäten (didaktisch, nicht messscharf).
- Senken-Regel: eine per Regler auf 0 gesetzte Glycerin-Seite bleibt leer (UX-Entscheidung).
- Behältergrenzen 6–180 mL pro Seite preventieren Überlauf/Leerlauf als Modellregeln.

## Technologien

Vanilla-JavaScript (ES2020, keine Laufzeit-Abhängigkeiten, kein Framework), HTML, CSS,
Canvas 2D (Tank/Teilchen), SVG (Diagramm), Node.js ≥ 18 nur für die Modelltests.
Trennung Physik/Darstellung: `model.js` (rein, ohne DOM) ↔ `app.js` (UI/Rendering).

## Projektstruktur

```text
.
├── .github/workflows/deploy.yml   # GitHub-Pages-Deployment
├── index.html                     # Aufbau und Didaktik-Inhalte
├── styles.css                     # Design (dunkles Labor-Theme)
├── model.js                       # reines Simulationsmodell (Physik)
├── app.js                         # Steuerung, Canvas, SVG-Diagramm
├── tests/model.test.mjs           # fachliche Modelltests (node:test)
├── docs/MODELL.md                 # Gleichungen, Parameterherkunft, Validierung
├── README.md
└── LICENSE
```

## Fehlerhilfe

| Meldung / Problem | Ursache | Lösung |
|---|---|---|
| Seite zeigt 404 | Pages-Quelle nicht auf „GitHub Actions“ | Settings → Pages öffnen und Source ändern |
| Workflow startet nicht | `deploy.yml` liegt nicht exakt unter `.github/workflows/` oder Branch stimmt nicht | Dateipfad/Branch prüfen und Workflow manuell starten |
| Test-Schritt ist gelb/rot | Nicht blockierender Prüfschritt meldet einen Fehler | Log öffnen; Warnung nicht als bestanden behandeln |
| Deployment-Job rot | Artefakt-/Pages-Berechtigungen | Pages-Quelle, Repository-Sichtbarkeit (Public) prüfen |
| Weiße Seite beim Offline-Öffnen | Dateien unvollständig kopiert | alle vier Dateien (index/styles/model/app) im selben Ordner |
| Seite aktualisiert nicht | Deployment noch nicht abgeschlossen | Actions-Lauf und veröffentlichte URL prüfen |

## Wissenschaftliche Dokumentation und Quellen

- Modell und Gleichungen: `docs/MODELL.md`
- Parameterherkunft: `docs/MODELL.md` (Tabelle mit Belegstatus)
- Validierung: `tests/model.test.mjs` (12 Tests, letzte Ausführung: bestanden)
- Quellen: CODATA (R), Tabellenwerte Wasser-Viskosität/Dichte (CRC Handbook/IAPWS),
  Lehrbuchgleichungen (Atkins, <em>Physical Chemistry</em>; Alberts et al.,
  <em>Molecular Biology of the Cell</em>). Keine eigenen Messdaten.

## Lokale Entwicklung (optional, nur für Personen mit Node.js)

```bash
node --test tests/    # Modelltests ausführen
# Seite lokal testen: beliebigen statischen Server nutzen, z. B.
npx serve .           # oder index.html direkt im Browser öffnen
```