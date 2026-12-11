# 🧪 Diffusion & Osmose – Membran-Simulation

Interaktive Lernsimulation für den Biologie-Unterricht: Zwei Kompartimente, getrennt durch eine
**Phospholipid-Doppelschicht** (Biomembran). Konzentrationen links und rechts einstellen und live beobachten,

- wie **Diffusion** abläuft (z. B. Glycerin gleicht sich aus),
- wie **Osmose** funktioniert (Wasser fließt zu den osmotisch wirksamen Teilchen, Wasserstände ändern sich),
- warum manche Stoffe **permeabel** sind (klein, ungeladen: Glycerin) und andere **impermeabel**
  (groß oder geladen: Glucose, Na⁺, Cl⁻).

Die Simulation besteht aus **einer einzigen `index.html`** – ohne Frameworks, ohne Build-Schritt,
ohne externe Abhängigkeiten. Damit eignet sie sich perfekt für **GitHub Pages**.

## Features

- **Startet mit alles auf 0** – leeres System als Ausgangspunkt für eigene Experimente
- **Konzentration pro Seite einstellbar** (Regler, 0–300 mM, wird sofort übernommen – auch mitten im Lauf)
- **Permeable Stoffe:** Wasser (H₂O), Glycerin (C₃H₈O₃) – diffundieren durch die Membran
- **Impermeable Stoffe:** Glucose (C₆H₁₂O₆) und **Salz (NaCl)** – zusammengefasst als ein Regler,
  weil NaCl in Na⁺ + Cl⁻ dissoziiert (2 Teilchen pro Formeleinheit, osmotisch doppelt wirksam);
  Teilchen werden als Ionenpaar (rot/violett) gezeichnet
- **Membran-Schalter:** Membran einsetzen oder entfernen – ohne Membran entsteht ein freier
  Diffusionsraum: alle Stoffe mischen sich, die Wasserstände gleichen sich aus (keine Osmose)
- **Osmose-Dynamik:** Wasserfluss proportional zum osmotischen Gefälle, sichtbare Änderung der Wasserstände,
  hydrostatischer Ausgleich, Gleichgewichtserkennung
- **Animierte Teilchen** mit Brownscher Bewegung, Membran mit abprallenden/passierenden Teilchen,
  Flusspfeil für den Wassernettofluss
- **Messwertetabelle** (Konzentrationen, effektive Osmolarität, Volumina, Tonicität)
- **Großes Zeitdiagramm direkt unter der Simulation** (Mitte), wählbar für jeden Stoff oder das Volumen
- **Presets unter den Reglern** für typische Experimente (Glycerin-Diffusion, Osmose mit Zucker/Salz, isotonisch, Kombination)
- **Temperatur- und Geschwindigkeitsregler**, Pause/Reset (Leertaste = Pause/Weiter)
- **Erklärtexte + 5 Übungsaufgaben** für den Unterricht direkt auf der Seite
- Responsives Layout (Desktop/Tablet/Mobil), deutschsprachige Oberfläche

## Sofort ausprobieren

`index.html` einfach im Browser öffnen (Doppelklick) – mehr ist nicht nötig.

## Auf GitHub veröffentlichen (GitHub Pages)

1. Neues Repository anlegen (z. B. `diffusion-osmose-simulation`).
2. Dateien pushen:
   ```bash
   git remote add origin https://github.com/DEIN-NAME/diffusion-osmose-simulation.git
   git branch -M main
   git push -u origin main
   ```
3. Im Repo: **Settings → Pages → Source: „Deploy from a branch"**, Branch `main` / Ordner `/ (root)` wählen.
4. Nach ~1 Minute ist die Simulation unter `https://DEIN-NAME.github.io/diffusion-osmose-simulation/` erreichbar.

## Didaktischer Einsatz (Sekundarstufe I/II)

| Phase | Angebot |
|---|---|
| Erarbeitung | Erklärtexte („Was ist Diffusion/Osmose?") auf der Seite |
| Erprobung | Presets + eigene Konzentrationen experimentell ändern |
| Sicherung | Messwertetabelle + Diagramm dokumentieren, Übungsaufgaben |

Kernbegriffe, die die Simulation greifbar macht: Konzentrationsgefälle, Brownsche Molekularbewegung,
semipermeable Membran, Permeabilität (Größe/Polarität/Ladung), Osmolarität, osmotisch wirksame Teilchen,
Tonicität (isotonisch/hypertonisch/hypotonisch), dynamisches Gleichgewicht.

## Modell & Grenzen

Vereinfachtes Schulmodell, keine exakten Messwerte:

- Teilchen als Punkte mit zufälliger Bewegung; keine Kanäle, Pumpen oder Aquaporine
  (in echten Membranen würde z. B. Wasser über Aquaporine viel schneller fließen).
- Glycerin hat einen Reflektionskoeffizienten σ = 0 (permeabel → kein dauerhafter osmotischer Effekt),
  Glucose σ = 1 und Salz σ = 2 (Dissoziation) – osmotisch wirksam.
- Wird eine Glycerin-Seite per Regler auf 0 gesetzt, „bleibt sie leer“: die Diffusion von der
  anderen Seite kann nicht nachfließen ( bewusste UX-Entscheidung, damit die Angabe korrekt 0 zeigt).
  Ohne Membran gilt diese Sperre nicht – dort mischen sich alle Stoffe frei.
- Die hydrostatische Wirkung der Säulen ist für gute Sichtbarkeit verstärkt angesetzt.
- Die Temperatur beschleunigt Bewegung und Flüsse quantitativ.

## Lizenz

MIT – siehe [LICENSE](LICENSE).