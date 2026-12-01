# 📐 Mathe Abschluss-Check (Oberschule Niedersachsen)

Statische Lern-/Test-App für **Mathematik in der Oberschule Niedersachsen (Klassen 5–10, ESA & RSA/E-Kurs)** – zum Prüfen, ob man fit für die **Abschlussprüfung** ist. Vanille HTML/CSS/JavaScript – **kein Build, keine Frameworks, keine npm-Pakete**, nach dem ersten Laden **offline nutzbar** (Service Worker). Fortschritt (erledigte Aufgaben, Fehlversuche, Sterne) liegt pro Gerät in `localStorage`.

## ⚠️ Haftungshinweis (wichtig)

Die Inhalte wurden **mit KI-Unterstützung erstellt (Mistral Large 4 via OpenCode)** und sind **nicht fachlich geprüft**. Es besteht **keine Gewährleistung auf Richtigkeit und Vollständigkeit** – die App ist **nur eine Anregung zum Üben**. Maßgeblich sind das **Kerncurriculum** und der Unterricht der Lehrkraft. Fehler gefunden? Bitte der Lehrkraft melden. (Hinweis steht auch in der App auf der Startseite und in der Fußzeile.)

## Live testen

**https://nedab.github.io/mathe/**

## Aufbau: Teil 1 vs. Teil 2

| Gruppe | Bedeutung |
|---|---|
| 🚫 **Teil 1 – ohne Hilfsmittel** | Hauptteil 1 der Abschlussarbeit: **kein Taschenrechner, keine Formelsammlung** – nur Stift & Papier |
| 🧮 **Teil 2 + Wahlteil – mit Taschenrechner** | Hauptteil 2 & Wahlteil: **TR erlaubt**; Kacheln mit Badge „nur E-Kurs/RS" gelten nur für den Realschulabschluss (E-Kurs/RS) |

## Themen (Topic-IDs für direkte Links)

**🚫 Teil 1 (ohne TR):** `grundrechenarten` · `bruchrechnung` · `groessen-einheiten` · `tabellen-statistik` · `terme-gleichungen` · `zuordnungen-prozent` · `winkel` · `figuren-konstruktionen` · `umfang-flaeche-koerper` · `muster-kombi-wahrscheinlichkeit`

**🧮 Teil 2 + Wahlteil (mit TR, nur E-Kurs/RS):** `daten-auswerten` · `baumdiagramm` · `zinsrechnung` · `gleichungen-2` · `funktionen` · `lgs` · `kreis-pythagoras` · `oberflaeche-volumen`

## Tiefe Links (Hash-Routing, QR-Code-tauglich)

| URL-Format | Ziel |
|---|---|
| `https://nedab.github.io/mathe/#/` | Startseite (Teil-Gruppen + Suche) |
| `…/#/thema/<topic-id>` | Themen-Übersicht, z. B. `…/#/thema/pythagoras` → `…/#/thema/kreis-pythagoras` |
| `…/#/thema/<topic-id>/<abschnitt-id>` | einzelne Aufgabe, z. B. `…/#/thema/bruchrechnung/addieren` |
| `…/#/thema/<topic-id>/abschluss` | Ergebnis-Seite mit Sternen |

## Quiz-Regeln (Scheitern ist möglich!)

- Pro Aufgabe **max. 2 Fehlversuche** – danach wird die Lösung angezeigt und die Aufgabe als **„⚠ noch üben"** markiert (rote/orange Markierung in der Punktnavigation)
- **3-stufige Hilfe** pro Aufgabe (jede Stufe kostet einen Stern)
- **Sterne pro Thema = schwächster Abschnitt:** 3 ⭐ = erster Versuch ohne Hilfe, −1 pro Hilfe, −1 pro Fehlversuch, mind. 1 ⭐
- Erledigte Aufgaben sind über die Punkte direkt wieder aufrufbar; „Fortschritt zurücksetzen" in der Fußzeile

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Einstieg + CSP-Meta, lädt `topics.js`, `topics2.js`, `media.js`, `app.js` |
| `styles.css` | komplettes Styling (iPad 2 Spalten / Handy 1 Spalte, große Touch-Flächen) |
| `topics.js` | Teil 1 (ohne TR): 10 Themen × 4 Aufgaben |
| `topics2.js` | Teil 2 + Wahlteil (mit TR, E-Kurs/RS): 8 Themen × 4 Aufgaben (`TOPICS.push`) |
| `media.js` | Bild-Zuordnung (aktuell leer – alle Grafiken sind inline SVGs) |
| `app.js` | Engine: Hash-Routing, Quiz mit Fehlversuch-Logik, localStorage, `APP_VERSION` |
| `sw.js` | Service Worker fürs Offline-Laden |

## Grafiken & Rechtliches

Alle Icons/Illustrationen sind **selbst erstellte inline SVGs** (Formeln, Figuren, Diagramme) – gemeinfrei, kein Urheberrecht Dritter, **keine Quellenangabe nötig**, offline-sicher. Wer später externe Bilder nutzen will: nur freie Lizenzen (CC0/PD/CC-BY/CC-BY-SA, z. B. Wikimedia Commons), lokal nach `assets/` laden und in `media.js` mit `source`-Angabe eintragen.

## Neues Thema hinzufügen

Objekt in `topics.js` (Teil 1) bzw. `topics2.js` (Teil 2, `TOPICS.push`) ergänzen: `id`, `part` („teil1“/„teil2"), `ekurs` (true = nur E-Kurs/RS), `version`, `title`, `subtitle`, `keywords` (Suche), `icon` (inline SVG), `sections` (4×: `id`, `title`, `svg`, `card`, `question { q, options[3], correct, why, hints[3] }`). Fertig – die Kachel erscheint automatisch in der richtigen Teil-Gruppe.

## Sicherheit (statische App)

- keine externen Aufrufe, keine APIs, kein Tracking, keine Cookies; keine personenbezogenen Daten (nur `localStorage` lokal)
- **CSP-Meta-Tag** in `index.html` (`script-src 'self'`, `img-src 'self' data:`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`)
- Eingaben werden vor dem DOM-Rendering escaped; Hash-Routing wird nie ungeprüft ins HTML geschrieben

## GitHub Pages (bereits eingerichtet)

Settings → Pages → Source: „Deploy from a branch" → `main` / `/ (root)`. Jeder Push auf `main` deployed automatisch neu → `https://nedab.github.io/mathe/`.

## Erstellt mit

**Mistral Large 4** (KI-Agent via **OpenCode**) im Auftrag von **nedab** – siehe Haftungshinweis oben.

## Versionshistorie

| Version | Änderung |
|---|---|
| v1.0.1 | **Format-Tags fix** (`<b>2/3</b>` in der Bruchrechnung rendert korrekt fett, Allowlist-Sanitizer) + **SVG-Clipping fix**: `overflow: visible` + breite Caption-Texte gekürzt – Text wird nicht mehr abgeschnitten |
| v1.0.0 | Erstveröffentlichung: 18 Themen (Teil 1 ohne TR: 10, Teil 2 mit TR + E-Kurs/RS: 8), je 4 Aufgaben mit 3 Hilfestufen, Fehlversuch-Mechanik (max. 2 Versuche), Sterne, Suche, Hash-Routing, Offline, CSP, KI-Haftungshinweis |

## Lizenz

GPL-3.0 – siehe `LICENSE`.
