/* ==========================================================================
 * topics.js – Mathe Abschluss-Check, TEIL 1 (ohne Hilfsmittel / Taschenrechner)
 * Themen nach Abschlussliste NDS (Hauptteil 1). Alle Grafiken: selbst
 * erstellte inline SVGs (gemeinfrei). Struktur pro Thema: 4 Aufgaben.
 * ========================================================================== */

const TOPICS = [
  {
    id: "grundrechenarten",
    part: "teil1",
    version: "v1.0",
    title: "Grundrechenarten & Überschlagen",
    subtitle: "schriftlich rechnen, schätzen, Plausibilität",
    keywords: "grundrechenarten addieren subtrahieren multiplizieren dividieren schriftlich überschlagen schätzen plausibilität rechenweg kontrolle",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M14 22h36M14 42h36M32 12v40"/></svg>',
    sections: [
      {
        id: "schrift-add", title: "Schriftlich addieren & subtrahieren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">324 + 567</text><path d="M40 44h140" stroke="#94a3b8" stroke-width="2"/><text x="110" y="62" font-size="11" text-anchor="middle" fill="#64748b">stellenweise von rechts, Übertrag beachten</text></svg>',
        card: "<h3>Stelle untereinander, rechne stellenweise</h3><p>Schreibe die Zahlen <b>stellenweise untereinander</b> und rechne von <b>rechts nach links</b>. Bei 10 oder mehr wird der <b>Übertrag</b> in die nächste Stelle mitgenommen.</p>",
        question: {
          q: "Rechne schriftlich: 324 + 567 = ?",
          options: ["891", "881", "811"],
          correct: 0,
          why: "Einer: 4+7=11 → 1, Übertrag 1. Zehner: 2+6+1=9. Hunderter: 3+5=8. Ergebnis: <b>891</b>.",
          hints: ["Fang bei den Einern an: 4 + 7 = 11. Was schreibst du hin, was merkst du dir?", "Zehner: 2 + 6 + 1 (Übertrag) = 9.", "Hunderter: 3 + 5 = 8. Fertig: 891."]
        }
      },
      {
        id: "schrift-mul", title: "Schriftlich multiplizieren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">47 × 8</text><path d="M40 44h140" stroke="#94a3b8" stroke-width="2"/><text x="110" y="62" font-size="11" text-anchor="middle" fill="#64748b">erst Einer, dann Zehner – Übertrag nicht vergessen</text></svg>',
        card: "<h3>Zahl × einstellige Zahl</h3><p>Multipliziere zuerst die <b>Einer</b>, dann die <b>Zehner</b> – und addiere den <b>Übertrag</b> jeweils dazu.</p>",
        question: {
          q: "Rechne schriftlich: 47 × 8 = ?",
          options: ["376", "366", "386"],
          correct: 0,
          why: "7·8=56 → 6, Übertrag 5. 4·8=32, +5=37. Ergebnis: <b>376</b>.",
          hints: ["Einer: 7 × 8 = 56. Schreibe 6, merke 5.", "Zehner: 4 × 8 = 32, plus Übertrag 5 = 37.", "Zusammengesetzt: 376."]
        }
      },
      {
        id: "schrift-div", title: "Schriftlich dividieren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">156 ÷ 4</text><path d="M70 40h80v30" stroke="#94a3b8" stroke-width="2" fill="none"/><text x="110" y="62" font-size="11" text-anchor="middle" fill="#64748b">von links beginnen, Rest mitnehmen</text></svg>',
        card: "<h3>Division mit Rest</h3><p>Beginne <b>links</b> bei der höchsten Stelle. Was nicht aufgeht, bleibt als <b>Rest</b> und wird zur nächsten Ziffer heruntergezogen.</p>",
        question: {
          q: "Rechne schriftlich: 156 ÷ 4 = ?",
          options: ["39", "38", "49"],
          correct: 0,
          why: "15÷4 = 3 Rest 3. Rest 3 herunter → 36. 36÷4 = 9. Ergebnis: <b>39</b>.",
          hints: ["Nimm die ersten beiden Ziffern: 15 ÷ 4 = 3 Rest 3.", "Ziehe den Rest 3 zur 6 herunter: 36. 36 ÷ 4 = 9.", "Ergebnis: 39."]
        }
      },
      {
        id: "schaetzen", title: "Überschlagen & Plausibilität prüfen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">489 + 512 ≈ ?</text><text x="110" y="62" font-size="11" text-anchor="middle" fill="#64748b">runde auf volle Hunderter/Zehner und rechne damit</text></svg>',
        card: "<h3>Überschlagen = schnelles Nähern</h3><p>Runde die Zahlen geschickt (z. B. auf volle Hunderter) und rechne damit. Danach prüfst du: Ist das genaue Ergebnis <b>plausibel</b> (in der Nähe der Schätzung)?</p>",
        question: {
          q: "Überschlage: 489 + 512 ≈ ?",
          options: ["≈ 1000", "≈ 900", "≈ 1100"],
          correct: 0,
          why: "489 ≈ 500 und 512 ≈ 500 → 500+500 = <b>≈ 1000</b>. (Genau: 1001 – passt, also plausibel!)",
          hints: ["Runde 489 und 512 auf volle Hunderter.", "500 + 500 = 1000.", "Das genaue Ergebnis 1001 liegt nah an 1000 – die Schätzung ist plausibel."]
        }
      }
    ]
  },
  {
    id: "bruchrechnung",
    part: "teil1",
    version: "v1.0",
    title: "Bruchrechnung",
    subtitle: "kürzen, erweitern, addieren, multiplizieren",
    keywords: "bruch bruchrechnung kürzen erweitern gleichnamig nenner zähler addieren subtrahieren multiplizieren dividieren kehrwert gemischte zahlen",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M12 32h40"/><text x="32" y="24" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">a</text><text x="32" y="50" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">b</text></svg>',
    sections: [
      {
        id: "kuerzen", title: "Kürzen & erweitern",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="32" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">12/18 = ?/?</text><text x="110" y="60" font-size="11" text-anchor="middle" fill="#64748b">Zähler und Nenner durch dieselbe Zahl teilen</text></svg>',
        card: "<h3>Vollständig kürzen</h3><p>Teile <b>Zähler und Nenner durch denselben Teiler</b> – am besten durch den <b>größten gemeinsamen Teiler (ggT)</b>. Erweitern geht umgekehrt (malnehmen).</p>",
        question: {
          q: "Kürze 12/18 vollständig. Ergebnis?",
          options: ["2/3", "3/4", "4/6"],
          correct: 0,
          why: "ggT(12, 18) = 6. 12÷6 = 2, 18÷6 = 3 → <b>2/3</b>.",
          hints: ["Suche den größten gemeinsamen Teiler von 12 und 18.", "ggT ist 6.", "12÷6=2 und 18÷6=3 → 2/3."]
        }
      },
      {
        id: "addieren", title: "Brüche addieren & subtrahieren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="32" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">1/2 + 1/4</text><text x="110" y="60" font-size="11" text-anchor="middle" fill="#64748b">erst gleichnamig machen (Hauptnenner), dann rechnen</text></svg>',
        card: "<h3>Gleichnamig machen!</h3><p>Brüche addiert man nur, wenn sie den <b>gleichen Nenner</b> haben. Erweitere vorher auf den <b>Hauptnenner</b> (kgV).</p>",
        question: {
          q: "1/2 + 1/4 = ?",
          options: ["3/4", "2/6", "1/6"],
          correct: 0,
          why: "Hauptnenner 4: 1/2 = 2/4. 2/4 + 1/4 = <b>3/4</b>.",
          hints: ["Erweitere 1/2 auf Viertel: 1/2 = ?/4.", "2/4 + 1/4 = 3/4.", "Ergebnis: 3/4."]
        }
      },
      {
        id: "multiplizieren", title: "Brüche multiplizieren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="32" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">2/3 × 3/4</text><text x="110" y="60" font-size="11" text-anchor="middle" fill="#64748b">Zähler × Zähler, Nenner × Nenner – dann kürzen</text></svg>',
        card: "<h3>Malnehmen ist einfach</h3><p><b>Zähler × Zähler</b> und <b>Nenner × Nenner</b> rechnen – danach kürzen.</p>",
        question: {
          q: "2/3 × 3/4 = ?",
          options: ["1/2", "5/7", "6/7"],
          correct: 0,
          why: "(2·3)/(3·4) = 6/12 = <b>1/2</b>.",
          hints: ["Zähler: 2·3 = 6. Nenner: 3·4 = 12.", "6/12 kürzen: durch 6 teilen.", "6÷6=1, 12÷6=2 → 1/2."]
        }
      },
      {
        id: "dividieren", title: "Brüche dividieren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="32" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">3/4 ÷ 1/2</text><text x="110" y="60" font-size="11" text-anchor="middle" fill="#64748b">durch den Kehrwert multiplizieren</text></svg>',
        card: "<h3>Division = × Kehrwert</h3><p>Durch einen Bruch teilen heißt: mit dem <b>Kehrwert</b> (Zähler und Nenner vertauscht) <b>multiplizieren</b>.</p>",
        question: {
          q: "3/4 ÷ 1/2 = ?",
          options: ["3/2", "3/8", "2/3"],
          correct: 0,
          why: "Kehrwert von 1/2 ist 2/1. 3/4 × 2/1 = 6/4 = <b>3/2</b>.",
          hints: ["Vertausche beim zweiten Bruch Zähler und Nenner: 1/2 wird 2/1.", "Multipliziere: 3/4 × 2/1 = 6/4.", "Kürze 6/4 → 3/2."]
        }
      }
    ]
  },
  {
    id: "groessen-einheiten",
    part: "teil1",
    version: "v1.0",
    title: "Größen & Einheiten",
    subtitle: "Länge, Masse, Zeit, Volumen umrechnen",
    keywords: "größen einheiten umrechnen länge kilometer meter zentimeter masse gramm kilogramm zeit stunden minuten volumen liter milliliter flüssigkeit",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 40h48M8 40v-6M56 40v-6M8 40l8-18h32l8 18"/><path d="M16 22v-6h32v6"/></svg>',
    sections: [
      {
        id: "laengen", title: "Längen umrechnen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="32" font-size="18" text-anchor="middle" fill="#075985" font-family="monospace">1 km = 1000 m · 1 m = 100 cm · 1 cm = 10 mm</text><text x="110" y="60" font-size="11" text-anchor="middle" fill="#64748b">2,5 km = ? m</text></svg>',
        card: "<h3>Merke die Kette</h3><p><b>1 km = 1000 m</b>, <b>1 m = 100 cm</b>, <b>1 cm = 10 mm</b>, <b>1 mm = 10? nein: 1 cm = 10 mm</b>. Größere Einheit → malnehmen, kleinere → teilen.</p>",
        question: {
          q: "2,5 km = ? m",
          options: ["2500 m", "250 m", "25 000 m"],
          correct: 0,
          why: "1 km = 1000 m → 2,5 km = 2,5 · 1000 = <b>2500 m</b>.",
          hints: ["km → m ist mal 1000.", "2,5 · 1000 = 2500.", "Ergebnis: 2500 m."]
        }
      },
      {
        id: "masse", title: "Masse (Gewicht) umrechnen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="32" font-size="18" text-anchor="middle" fill="#075985" font-family="monospace">1 kg = 1000 g · 1 g = 1000 mg</text><text x="110" y="60" font-size="11" text-anchor="middle" fill="#64748b">1500 g = ? kg</text></svg>',
        card: "<h3>Kilogramm und Gramm</h3><p><b>1 kg = 1000 g</b>. Um von g in kg zu rechnen, teilst du durch 1000 (Komma 3 Stellen nach links).</p>",
        question: {
          q: "1500 g = ? kg",
          options: ["1,5 kg", "15 kg", "0,15 kg"],
          correct: 0,
          why: "1500 g ÷ 1000 = <b>1,5 kg</b>.",
          hints: ["g → kg: durch 1000 teilen.", "1500 ÷ 1000 = 1,5.", "Ergebnis: 1,5 kg."]
        }
      },
      {
        id: "zeit", title: "Zeit umrechnen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="32" font-size="18" text-anchor="middle" fill="#075985" font-family="monospace">1 h = 60 min · 1 min = 60 s</text><text x="110" y="60" font-size="11" text-anchor="middle" fill="#64748b">3 h = ? min</text></svg>',
        card: "<h3>Stunden und Minuten</h3><p><b>1 h = 60 min</b>, <b>1 min = 60 s</b>. Stunden in Minuten: mal 60.</p>",
        question: {
          q: "3 h = ? min",
          options: ["180 min", "300 min", "30 min"],
          correct: 0,
          why: "3 · 60 = <b>180 min</b>.",
          hints: ["h → min: mal 60.", "3 × 60 = 180.", "Ergebnis: 180 min."]
        }
      },
      {
        id: "volumen", title: "Volumen / Flüssigkeiten",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="32" font-size="18" text-anchor="middle" fill="#075985" font-family="monospace">1 l = 1000 ml</text><text x="110" y="60" font-size="11" text-anchor="middle" fill="#64748b">3 l = ? ml</text></svg>',
        card: "<h3>Liter und Milliliter</h3><p><b>1 l = 1000 ml</b>. Liter in Milliliter: mal 1000.</p>",
        question: {
          q: "3 l = ? ml",
          options: ["3000 ml", "300 ml", "30 ml"],
          correct: 0,
          why: "3 · 1000 = <b>3000 ml</b>.",
          hints: ["l → ml: mal 1000.", "3 × 1000 = 3000.", "Ergebnis: 3000 ml."]
        }
      }
    ]
  },
  {
    id: "tabellen-statistik",
    part: "teil1",
    version: "v1.0",
    title: "Tabellen, Diagramme & Statistik",
    subtitle: "lesen, Häufigkeiten, Mittelwert",
    keywords: "tabelle diagramm balkendiagramm säulendiagramm kreisdiagramm lesen häufigkeit absolut relativ mittelwert median statistik grundbegriffe daten",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M10 54V26M24 54V14M38 54V32M52 54V20"/></svg>',
    sections: [
      {
        id: "tabelle-lesen", title: "Tabellen lesen",
        svg: '<svg viewBox="0 0 220 80"><g font-family="sans-serif" font-size="12" text-anchor="middle"><rect x="30" y="10" width="60" height="24" fill="#e0f2fe" stroke="#0284c7"/><rect x="90" y="10" width="60" height="24" fill="#f1f5f9" stroke="#94a3b8"/><text x="60" y="26" fill="#075985">Fach</text><text x="120" y="26" fill="#17324d">Anzahl</text><rect x="30" y="34" width="60" height="20" fill="#fff" stroke="#94a3b8"/><rect x="90" y="34" width="60" height="20" fill="#fff" stroke="#94a3b8"/><text x="60" y="48" fill="#17324d">Mathe</text><text x="120" y="48" fill="#17324d">8</text><rect x="30" y="54" width="60" height="20" fill="#fff" stroke="#94a3b8"/><rect x="90" y="54" width="60" height="20" fill="#fff" stroke="#94a3b8"/><text x="60" y="68" fill="#17324d">Sport</text><text x="120" y="68" fill="#17324d">7</text></g></svg>',
        card: "<h3>Zeile für Zeile lesen</h3><p>In einer <b>Tabelle</b> steht jede Information in einer Zeile/Spalte. Lies genau, <b>was gefragt ist</b>!</p>",
        question: {
          q: "Tabelle: Lieblingsfach – Mathe 8, Sport 7, Kunst 5. Wie viele mögen Mathe?",
          options: ["8", "7", "20"],
          correct: 0,
          why: "In der Zeile ‚Mathe‘ steht die Anzahl <b>8</b>.",
          hints: ["Schau in die Zeile ‚Mathe‘.", "Dort steht in der Spalte ‚Anzahl‘ die 8.", "Antwort: 8."]
        }
      },
      {
        id: "balkendiagramm", title: "Balkendiagramme lesen",
        svg: '<svg viewBox="0 0 220 80"><g font-family="sans-serif" font-size="11" text-anchor="middle"><path d="M20 70h180" stroke="#94a3b8" stroke-width="2"/><rect x="35" y="40" width="30" height="30" fill="#38bdf8"/><rect x="95" y="20" width="30" height="50" fill="#0284c7"/><rect x="155" y="52" width="30" height="18" fill="#7dd3fc"/><text x="50" y="78" fill="#17324d">A: 5</text><text x="110" y="78" fill="#17324d">B: 9</text><text x="170" y="78" fill="#17324d">C: 3</text></g></svg>',
        card: "<h3>Balken vergleichen</h3><p>Beim <b>Balkendiagramm</b> zeigt die <b>Höhe/Länge des Balkens</b> die Anzahl. Je länger, desto mehr.</p>",
        question: {
          q: "Balkendiagramm: A = 5, B = 9, C = 3. Am häufigsten gewählt?",
          options: ["B (9)", "A (5)", "C (3)"],
          correct: 0,
          why: "Der längste Balken ist <b>B mit 9</b> – also am häufigsten.",
          hints: ["Vergleiche die Balkenlängen.", "B ist am längsten (9).", "Antwort: B."]
        }
      },
      {
        id: "haeufigkeit", title: "Absolute & relative Häufigkeit",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">relativ = absolut ÷ gesamt</text><text x="110" y="58" font-size="11" text-anchor="middle" fill="#64748b">20 Befragte, 5 wählen Kunst → ? %</text></svg>',
        card: "<h3>Relative Häufigkeit = Anteil</h3><p><b>Relative Häufigkeit</b> = absolute Häufigkeit ÷ Gesamtzahl – oft als <b>Prozent</b> angegeben.</p>",
        question: {
          q: "20 Befragte, 5 wählen Kunst. Relative Häufigkeit in Prozent?",
          options: ["25 %", "5 %", "4 %"],
          correct: 0,
          why: "5 ÷ 20 = 1/4 = <b>25 %</b>.",
          hints: ["Rechne 5 ÷ 20.", "5/20 = 1/4 = 0,25.", "0,25 = 25 %."]
        }
      },
      {
        id: "mittelwert", title: "Mittelwert (Durchschnitt)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">Mittelwert = Summe ÷ Anzahl</text><text x="110" y="58" font-size="11" text-anchor="middle" fill="#64748b">Werte 2, 4, 9 → Mittelwert?</text></svg>',
        card: "<h3>Durchschnitt berechnen</h3><p><b>Mittelwert</b> = Summe aller Werte ÷ Anzahl der Werte.</p>",
        question: {
          q: "Mittelwert der Werte 2, 4, 9 = ?",
          options: ["5", "4", "15"],
          correct: 0,
          why: "(2+4+9) ÷ 3 = 15 ÷ 3 = <b>5</b>.",
          hints: ["Summe: 2+4+9 = 15.", "Durch 3 Werte teilen: 15 ÷ 3.", "Ergebnis: 5."]
        }
      }
    ]
  },
  {
    id: "terme-gleichungen",
    part: "teil1",
    version: "v1.0",
    title: "Terme, Gleichungen & Formeln umstellen",
    subtitle: "vereinfachen, lösen, umstellen",
    keywords: "term gleichung variable x vereinfachen zusammenfassen lösen umstellen formel v=s/t s=v*t äquivalentumformung probieren",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M10 32h44"/><text x="32" y="24" font-size="18" text-anchor="middle" fill="currentColor" stroke="none">x</text><text x="32" y="52" font-size="18" text-anchor="middle" fill="currentColor" stroke="none">=</text></svg>',
    sections: [
      {
        id: "term-aufstellen", title: "Terme aufstellen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="40" font-size="17" text-anchor="middle" fill="#075985">„x um 5 vermehrt" → ?</text></svg>',
        card: "<h3>Wörter in Mathe übersetzen</h3><p>„vermehrt um“ = <b>+</b>, „vermindert um“ = <b>−</b>, „mal“ = <b>×</b>, „geteilt durch“ = <b>÷</b>. Die Variable heißt meist <b>x</b>.</p>",
        question: {
          q: "Wie lautet der Term für „x um 5 vermehrt“?",
          options: ["x + 5", "5x", "x − 5"],
          correct: 0,
          why: "„um 5 vermehrt“ bedeutet <b>+ 5</b> → x + 5.",
          hints: ["‚vermehrt‘ heißt plus.", "x + 5.", "Antwort: x + 5."]
        }
      },
      {
        id: "term-vereinfachen", title: "Terme vereinfachen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="40" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">5x − 2x</text></svg>',
        card: "<h3>Gleichartige Glieder zusammenfassen</h3><p>Nur <b>gleichartige Terme</b> (gleiches x) darfst du addieren/subtrahieren: 5x − 2x = 3x.</p>",
        question: {
          q: "Vereinfache: 5x − 2x = ?",
          options: ["3x", "7x", "10x"],
          correct: 0,
          why: "5 − 2 = 3 → <b>3x</b>.",
          hints: ["Rechne nur die Zahlen vor dem x.", "5 − 2 = 3.", "Ergebnis: 3x."]
        }
      },
      {
        id: "gleichung-loesen", title: "Einfache Gleichungen lösen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="40" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">x + 7 = 15</text></svg>',
        card: "<h3>Äquivalenzumformung</h3><p>Was du auf der <b>einen Seite</b> machst, machst du auf der <b>anderen auch</b>: x + 7 = 15 → beide Seiten − 7.</p>",
        question: {
          q: "Löse: x + 7 = 15. x = ?",
          options: ["8", "22", "105"],
          correct: 0,
          why: "Beide Seiten − 7: x = 15 − 7 = <b>8</b>. Probe: 8+7=15 ✓",
          hints: ["Ziehe 7 von beiden Seiten ab.", "15 − 7 = 8.", "x = 8 (Probe: 8+7=15)."]
        }
      },
      {
        id: "formel-umstellen", title: "Formeln umstellen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="18" text-anchor="middle" fill="#075985" font-family="monospace">v = s / t</text><text x="110" y="58" font-size="12" text-anchor="middle" fill="#64748b">nach s umstellen: beide Seiten × t</text></svg>',
        card: "<h3>Umstellen = gleiche Umformung auf beiden Seiten</h3><p>Steht die gesuchte Größe <b>geteilt</b>, multiplizierst du beide Seiten mit dem Nenner – und umgekehrt.</p>",
        question: {
          q: "v = s / t nach s umgestellt ergibt: s = ?",
          options: ["v · t", "v / t", "s · t"],
          correct: 0,
          why: "Beide Seiten × t: v · t = s → <b>s = v·t</b>.",
          hints: ["s steht rechts oben geteilt durch t.", "Multipliziere beide Seiten mit t.", "s = v · t."]
        }
      }
    ]
  },
  {
    id: "zuordnungen-prozent",
    part: "teil1",
    version: "v1.0",
    title: "Zuordnungen & Prozentrechnung",
    subtitle: "Dreisatz, proportional, antiproportional, %",
    keywords: "zuordnung proportional antiproportional dreisatz prozent prozentwert grundwert prozentsatz rabatt erhöhung verzinsung einfach prozentrechnung",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><circle cx="32" cy="32" r="22"/><text x="32" y="40" font-size="22" text-anchor="middle" fill="currentColor" stroke="none">%</text></svg>',
    sections: [
      {
        id: "proportional", title: "Proportionale Zuordnung (Dreisatz)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">3 Äpfel → 2,40 €</text><text x="110" y="58" font-size="12" text-anchor="middle" fill="#64748b">6 Äpfel → ? (doppelte Menge = doppelter Preis)</text></svg>',
        card: "<h3>Proportional: doppelt so viel → doppelt so viel Preis</h3><p>Beim <b>direkten Dreisatz</b>: erst ÷ alte Menge, dann × neue Menge (oder direkt das Verhältnis).</p>",
        question: {
          q: "3 Äpfel kosten 2,40 €. Wie viel kosten 6 Äpfel?",
          options: ["4,80 €", "1,20 €", "3,60 €"],
          correct: 0,
          why: "Doppelte Menge → doppelter Preis: 2 · 2,40 € = <b>4,80 €</b>.",
          hints: ["6 ist das Doppelte von 3.", "Also zahlst du das Doppelte: 2 × 2,40 €.", "2 × 2,40 = 4,80 €."]
        }
      },
      {
        id: "antiproportional", title: "Antiproportionale Zuordnung",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">4 Arbeiter → 6 Tage</text><text x="110" y="58" font-size="12" text-anchor="middle" fill="#64748b">6 Arbeiter → ? (mehr Leute = weniger Tage)</text></svg>',
        card: "<h3>Antiproportional: mehr → weniger</h3><p>Beim <b>umgekehrten Dreisatz</b> rechnest du: Produkt aus beiden Größen bleibt gleich (4·6 = 24).</p>",
        question: {
          q: "4 Arbeiter brauchen 6 Tage. Wie lange brauchen 6 Arbeiter?",
          options: ["4 Tage", "9 Tage", "24 Tage"],
          correct: 0,
          why: "4·6 = 24; 24 ÷ 6 Arbeiter = <b>4 Tage</b>.",
          hints: ["Rechne das Produkt: 4 × 6 = 24.", "Teile durch die neue Anzahl: 24 ÷ 6.", "Ergebnis: 4 Tage."]
        }
      },
      {
        id: "prozentwert", title: "Prozentwert berechnen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">Prozentwert = Grundwert · p/100</text><text x="110" y="58" font-size="12" text-anchor="middle" fill="#64748b">10 % von 80 = ?</text></svg>',
        card: "<h3>Prozentwert = Anteil vom Ganzen</h3><p><b>10 %</b> = 1/10. Also: 10 % von 80 = 80 ÷ 10.</p>",
        question: {
          q: "10 % von 80 = ?",
          options: ["8", "10", "0,8"],
          correct: 0,
          why: "80 ÷ 10 = <b>8</b>.",
          hints: ["10 % = 1/10 des Ganzen.", "80 ÷ 10 = 8.", "Ergebnis: 8."]
        }
      },
      {
        id: "rabatt", title: "Rabatt & Preisänderung",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">neuer Preis = alt − Rabatt</text><text x="110" y="58" font-size="12" text-anchor="middle" fill="#64748b">80 € − 20 % = ?</text></svg>',
        card: "<h3>Erst Rabatt berechnen, dann abziehen</h3><p>20 % Rabatt heißt: 20 % vom Preis sparen, 80 % zahlen.</p>",
        question: {
          q: "Jacke kostet 80 €, 20 % Rabatt. Neuer Preis?",
          options: ["64 €", "60 €", "16 €"],
          correct: 0,
          why: "20 % von 80 = 16 €. 80 − 16 = <b>64 €</b>. (Oder direkt 80 % von 80 = 64 €.)",
          hints: ["20 % von 80 € = 80 ÷ 5 = 16 €.", "80 − 16 = 64.", "Neuer Preis: 64 €."]
        }
      }
    ]
  },
  {
    id: "winkel",
    part: "teil1",
    version: "v1.0",
    title: "Winkel schätzen, messen & berechnen",
    subtitle: "Winkelarten, Nebenwinkel, Dreieck",
    keywords: "winkel winkelarten spitz rechtwinklig stumpf gestreckt nebenwinkel scheitelwinkel winkelsumme dreieck zeichnen messen schätzen geodreieck",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M10 50L54 50M10 50L40 14"/><path d="M22 50a12 12 0 0 0 12-12"/></svg>',
    sections: [
      {
        id: "winkelarten", title: "Winkelarten",
        svg: '<svg viewBox="0 0 220 80"><g stroke="#0284c7" stroke-width="3" fill="none"><path d="M20 60h40M20 60l25-25"/><path d="M90 60h40M90 60v-40"/><path d="M160 60h40M160 60l20-30"/></g><g font-family="sans-serif" font-size="10" text-anchor="middle" fill="#17324d"><text x="40" y="76">spitz (&lt;90°)</text><text x="110" y="76">recht (90°)</text><text x="180" y="76">stumpf (&gt;90°)</text></g></svg>',
        card: "<h3>Die vier Winkelarten</h3><p><b>Spitz</b> &lt; 90°, <b>recht</b> = 90°, <b>stumpf</b> &gt; 90° und &lt; 180°, <b>gestreckt</b> = 180°. Messen mit dem Geodreieck, zeichnen mit Lineal + Geodreieck.</p>",
        question: {
          q: "Ein Winkel von genau 90° heißt …",
          options: ["rechter Winkel", "spitzer Winkel", "stumpfer Winkel"],
          correct: 0,
          why: "90° = <b>rechter Winkel</b> (das kleine Quadrat am Winkel).",
          hints: ["Schau dir die Abbildung an – welcher Winkel hat das Quadratzeichen?", "90° ist der rechte Winkel.", "Antwort: rechter Winkel."]
        }
      },
      {
        id: "spitz-stumpf", title: "Spitz oder stumpf?",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="16" text-anchor="middle" fill="#075985">Vergleiche mit 90°!</text><text x="110" y="58" font-size="12" text-anchor="middle" fill="#64748b">größer als 90° → stumpf · kleiner als 90° → spitz</text></svg>',
        card: "<h3>Vergleich mit dem rechten Winkel</h3><p>Schätze oder miss: <b>&lt; 90°</b> = spitz, <b>&gt; 90°</b> = stumpf.</p>",
        question: {
          q: "Ein stumpfer Winkel ist …",
          options: ["größer als 90°", "kleiner als 90°", "genau 180°"],
          correct: 0,
          why: "Stumpf = zwischen 90° und 180°, also <b>größer als 90°</b>.",
          hints: ["90° ist der rechte Winkel – die Grenze.", "Stumpf liegt über 90°.", "Antwort: größer als 90°."]
        }
      },
      {
        id: "nebenwinkel", title: "Neben- & Scheitelwinkel",
        svg: '<svg viewBox="0 0 220 80"><g stroke="#0284c7" stroke-width="3"><path d="M20 50h180M110 50L60 15M110 50l50-35"/></g><path d="M128 50a18 18 0 0 0-18-18" stroke="#f59e0b" stroke-width="3" fill="none"/><text x="140" y="38" font-size="11" fill="#b45309">β</text><text x="110" y="70" font-size="11" text-anchor="middle" fill="#17324d">Nebenwinkel ergänzen sich zu 180°</text></svg>',
        card: "<h3>Zwei Geraden schneiden sich</h3><p><b>Nebenwinkel</b> liegen nebeneinander an einer Geraden → zusammen <b>180°</b>. <b>Scheitelwinkel</b> liegen gegenüber → gleich groß.</p>",
        question: {
          q: "Nebenwinkel von 50° = ?",
          options: ["130°", "40°", "100°"],
          correct: 0,
          why: "180° − 50° = <b>130°</b>.",
          hints: ["Nebenwinkel + 50° = 180°.", "180 − 50 = 130.", "Antwort: 130°."]
        }
      },
      {
        id: "dreieck-winkelsumme", title: "Winkelsumme im Dreieck",
        svg: '<svg viewBox="0 0 220 80"><path d="M110 15L40 65h140z" fill="#fff7ed" stroke="#f59e0b" stroke-width="3"/><text x="110" y="58" font-size="12" text-anchor="middle" fill="#b45309">α + β + γ = 180°</text></svg>',
        card: "<h3>Im Dreieck immer 180°</h3><p>Die drei <b>Innenwinkel</b> eines Dreiecks ergeben zusammen immer <b>180°</b>.</p>",
        question: {
          q: "Zwei Winkel im Dreieck: 60° und 70°. Wie groß ist der dritte?",
          options: ["50°", "60°", "110°"],
          correct: 0,
          why: "180° − 60° − 70° = <b>50°</b>.",
          hints: ["Winkelsumme = 180°.", "180 − 60 − 70 = 50.", "Dritter Winkel: 50°."]
        }
      }
    ]
  },
  {
    id: "figuren-konstruktionen",
    part: "teil1",
    version: "v1.0",
    title: "Figuren, Eigenschaften & Konstruktionen",
    subtitle: "Dreiecke, Vierecke, Körper, Höhen",
    keywords: "figuren dreieck gleichseitig rechtwinklig viereck quadrat rechteck raute parallelogramm trapez körper würfel quader prisma zylinder pyramide kegel kugel ecken kanten flächen höhe konstruktion zirkel sss sws winkel_side",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"><path d="M32 8L56 52H8z"/><path d="M32 8v20"/></svg>',
    sections: [
      {
        id: "dreieck-eigenschaften", title: "Dreieck-Arten & Winkel",
        svg: '<svg viewBox="0 0 220 80"><path d="M110 12L50 68h120z" fill="#fff7ed" stroke="#f59e0b" stroke-width="3"/><text x="110" y="60" font-size="12" text-anchor="middle" fill="#b45309">gleichseitig: alle Seiten gleich, alle Winkel 60°</text></svg>',
        card: "<h3>Wichtige Dreiecke</h3><p><b>Gleichseitig:</b> alle Seiten gleich, alle Winkel <b>60°</b>. <b>Rechtwinklig:</b> ein Winkel 90°. <b>Gleichschenklig:</b> zwei Seiten gleich.</p>",
        question: {
          q: "Wie groß ist jeder Innenwinkel in einem gleichseitigen Dreieck?",
          options: ["60°", "90°", "45°"],
          correct: 0,
          why: "180° ÷ 3 = <b>60°</b>.",
          hints: ["Winkelsumme ist 180°.", "Alle drei Winkel sind gleich: 180 ÷ 3.", "Jeder Winkel: 60°."]
        }
      },
      {
        id: "koerper-eigenschaften", title: "Räumliche Figuren (Kopfgeometrie)",
        svg: '<svg viewBox="0 0 220 80"><g fill="#e0f2fe" stroke="#0284c7" stroke-width="2"><path d="M60 20h60v40H60z"/><path d="M60 20l20-12h60l-20 12"/><path d="M120 20l20-12v40l-20 12"/></g><text x="110" y="76" font-size="11" text-anchor="middle" fill="#17324d">Quader: 8 Ecken · 12 Kanten · 6 Flächen</text></svg>',
        card: "<h3>Würfel & Quader im Kopf</h3><p><b>Würfel:</b> 8 Ecken, 12 Kanten, 6 gleiche quadratische Flächen. <b>Quader:</b> ebenfalls 8 Ecken, 12 Kanten, 6 rechteckige Flächen.</p>",
        question: {
          q: "Ein Würfel hat … Ecken und … Kanten.",
          options: ["8 Ecken, 12 Kanten", "6 Ecken, 12 Kanten", "8 Ecken, 8 Kanten"],
          correct: 0,
          why: "Würfel: <b>8 Ecken</b> und <b>12 Kanten</b>.",
          hints: ["Zähle die Ecken in der Abbildung.", "8 Ecken – und wie viele Kanten? 12.", "Antwort: 8 Ecken, 12 Kanten."]
        }
      },
      {
        id: "konstruktion-sss", title: "Dreieck konstruieren (SSS)",
        svg: '<svg viewBox="0 0 220 80"><path d="M60 60L110 20l50 40z" fill="none" stroke="#0284c7" stroke-width="3"/><g stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"><circle cx="60" cy="60" r="50" fill="none"/><circle cx="110" cy="20" r="50" fill="none"/></g><text x="110" y="76" font-size="11" text-anchor="middle" fill="#17324d">Zirkel: von zwei Punkten mit den Seitenlängen schneiden</text></svg>',
        card: "<h3>SSS = Seite-Seite-Seite</h3><p>Mit <b>Zirkel und Lineal</b>: Strecke zeichnen, von beiden Endpunkten mit den gegebenen Seitenlängen Bögen schlagen – Schnittpunkt = dritte Ecke.</p>",
        question: {
          q: "Ein Dreieck mit den Seiten 3 cm, 4 cm, 5 cm konstruierst du am besten mit …",
          options: ["Zirkel und Lineal (SSS)", "nur dem Lineal", "nur dem Geodreieck"],
          correct: 0,
          why: "Bei drei gegebenen Seiten brauchst du den <b>Zirkel</b> für die Bögen (SSS-Konstruktion).",
          hints: ["Drei Seiten sind gegeben – kein Winkel.", "Ohne Winkel brauchst du Kreise/Bögen → Zirkel.", "Antwort: Zirkel und Lineal."]
        }
      },
      {
        id: "hoehen", title: "Höhen im Dreieck",
        svg: '<svg viewBox="0 0 220 80"><path d="M110 12L50 68h120z" fill="none" stroke="#0284c7" stroke-width="3"/><path d="M110 12v56" stroke="#dc2626" stroke-width="3"/><path d="M104 60l6 8 6-8" stroke="#dc2626" stroke-width="2" fill="none"/><text x="110" y="78" font-size="11" text-anchor="middle" fill="#dc2626">h_c steht senkrecht auf c</text></svg>',
        card: "<h3>Höhe = senkrecht</h3><p>Die <b>Höhe h_c</b> geht von der Ecke C <b>senkrecht</b> (im rechten Winkel) zur Gegenseite c. Zum Zeichnen: rechtwinkliges Lineal/Geodreieck anlegen.</p>",
        question: {
          q: "Die Höhe h_c im Dreieck steht …",
          options: ["senkrecht auf der Seite c", "parallel zur Seite c", "irgendwo auf der Seite a"],
          correct: 0,
          why: "Höhen stehen immer <b>senkrecht</b> (90°) auf der Grundseite → h_c ⊥ c.",
          hints: ["Schau dir das rote Lot in der Abbildung an.", "Es bildet einen rechten Winkel mit c.", "Antwort: senkrecht auf c."]
        }
      }
    ]
  },
  {
    id: "umfang-flaeche-koerper",
    part: "teil1",
    version: "v1.0",
    title: "Umfang, Fläche & einfache Körper",
    subtitle: "Quadrat, Rechteck, Dreieck, Würfel, Quader, Netze",
    keywords: "umfang fläche quadrat rechteck dreieck a=u/4 u=4a fläche a=a*b dreieck a=g*h/2 volumen würfel a³ quader a*b*c oberfläche 6a² netz schrägbild körperberechnung",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"><rect x="10" y="14" width="44" height="36"/><path d="M10 14l8-6h44l-8 6M54 14v36l8-6V8"/></svg>',
    sections: [
      {
        id: "umfang", title: "Umfang von Quadrat & Rechteck",
        svg: '<svg viewBox="0 0 220 80"><rect x="60" y="15" width="100" height="50" fill="#fff7ed" stroke="#f59e0b" stroke-width="3"/><text x="110" y="42" font-size="13" text-anchor="middle" fill="#b45309">a = 8 cm, b = 5 cm</text><text x="110" y="78" font-size="11" text-anchor="middle" fill="#17324d">U = 2·(a+b)</text></svg>',
        card: "<h3>Umfang = alle Seiten zusammen</h3><p>Rechteck: <b>U = 2·(a + b)</b>. Quadrat: <b>U = 4·a</b>.</p>",
        question: {
          q: "Rechteck mit a = 8 cm, b = 5 cm. Umfang U = ?",
          options: ["26 cm", "40 cm", "13 cm"],
          correct: 0,
          why: "U = 2·(8+5) = 2·13 = <b>26 cm</b>.",
          hints: ["Formel: U = 2·(a+b).", "a+b = 13, mal 2 = 26.", "U = 26 cm."]
        }
      },
      {
        id: "dreieck-flaeche", title: "Fläche von Dreieck & Rechteck",
        svg: '<svg viewBox="0 0 220 80"><path d="M110 12L50 66h120z" fill="#eff6ff" stroke="#3b82f6" stroke-width="3"/><path d="M110 12v54" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/><text x="110" y="60" font-size="11" text-anchor="middle" fill="#dc2626">h</text><text x="110" y="78" font-size="11" text-anchor="middle" fill="#17324d">A = g · h ÷ 2</text></svg>',
        card: "<h3>Flächenformeln</h3><p>Rechteck/Quadrat: <b>A = a·b</b>. Dreieck: <b>A = g·h ÷ 2</b> (Grundseite mal Höhe, geteilt durch 2).</p>",
        question: {
          q: "Dreieck: Grundseite g = 10 cm, Höhe h = 4 cm. Fläche A = ?",
          options: ["20 cm²", "40 cm²", "14 cm²"],
          correct: 0,
          why: "A = 10 · 4 ÷ 2 = <b>20 cm²</b>.",
          hints: ["Formel: A = g·h÷2.", "10·4 = 40, ÷2 = 20.", "A = 20 cm²."]
        }
      },
      {
        id: "wuerfel-quader", title: "Würfel & Quader: Volumen & Oberfläche",
        svg: '<svg viewBox="0 0 220 80"><g fill="#e0f2fe" stroke="#0284c7" stroke-width="2"><path d="M70 25h60v40H70z"/><path d="M70 25l18-12h60l-18 12"/><path d="M130 25l18-12v40l-18 12"/></g><text x="110" y="52" font-size="11" text-anchor="middle" fill="#075985">V = a·b·c</text><text x="110" y="78" font-size="11" text-anchor="middle" fill="#17324d">Würfel: V = a³, O = 6·a² · Quader: O = 2(ab+ac+bc)</text></svg>',
        card: "<h3>Körperberechnung Teil 1</h3><p><b>Volumen:</b> Würfel V = a³, Quader V = a·b·c. <b>Oberfläche:</b> Würfel O = 6·a², Quader O = 2·(ab+ac+bc).</p>",
        question: {
          q: "Würfel mit Kantenlänge a = 3 cm. Volumen V = ?",
          options: ["27 cm³", "9 cm³", "18 cm³"],
          correct: 0,
          why: "V = a³ = 3³ = <b>27 cm³</b>. (Oberfläche wäre 6·9 = 54 cm².)",
          hints: ["Formel Würfel: V = a³.", "3³ = 3·3·3 = 27.", "V = 27 cm³."]
        }
      },
      {
        id: "netz-schraegbild", title: "Netze & Schrägbilder",
        svg: '<svg viewBox="0 0 220 80"><g fill="#fef9c3" stroke="#eab308" stroke-width="2"><rect x="30" y="30" width="24" height="24"/><rect x="54" y="30" width="24" height="24"/><rect x="78" y="30" width="24" height="24"/><rect x="102" y="30" width="24" height="24"/><rect x="54" y="6" width="24" height="24"/><rect x="54" y="54" width="24" height="24"/></g><text x="160" y="45" font-size="10" text-anchor="middle" fill="#17324d">Schrägbild:</text><text x="160" y="60" font-size="10" text-anchor="middle" fill="#17324d">45°, halbe Tiefe</text></svg>',
        card: "<h3>Netz = aufgeklappter Körper</h3><p>Das <b>Netz</b> zeigt alle Flächen – beim Würfel typisch die Kreuzform. Im <b>Schrägbild</b> zeichnet man die Tiefenlinien unter <b>45°</b> und <b>halb so lang</b> (Kavalier-Perspektive).</p>",
        question: {
          q: "Im Schrägbild zeichnest du die Tiefenlinien unter … und mit … Länge.",
          options: ["45°, halber Länge", "90°, voller Länge", "30°, doppelter Länge"],
          correct: 0,
          why: "Kavalier: <b>45°</b> und <b>halbe Länge</b> (verkürzt).",
          hints: ["Schrägbild = schräge Ansicht.", "Tiefenlinien: 45° schräg, halb so lang.", "Antwort: 45°, halbe Länge."]
        }
      }
    ]
  },
  {
    id: "muster-kombi-wahrscheinlichkeit",
    part: "teil1",
    version: "v1.0",
    title: "Muster, Kombinatorik & Wahrscheinlichkeit",
    subtitle: "Zahlenfolgen, systematisch zählen, P(E)",
    keywords: "muster zahlenfolge arithmetisch geometrisch +d mal q kombinatorik möglichkeiten produktregel baumdiagramm systematisch zählen wahrscheinlichkeit ereignis würfel münze günstige möglich alle",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M10 50c8-30 20-30 24 0 4-30 12-30 20 0"/><circle cx="32" cy="50" r="4" fill="currentColor" stroke="none"/></svg>',
    sections: [
      {
        id: "zahlenfolge", title: "Zahlenfolgen (arithmetisch & geometrisch)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="18" text-anchor="middle" fill="#075985" font-family="monospace">2, 5, 8, 11, …</text><text x="110" y="58" font-size="11" text-anchor="middle" fill="#64748b">gleichbleibende Differenz? gleichbleibender Faktor?</text></svg>',
        card: "<h3>Folge erkennen</h3><p><b>Arithmetisch:</b> immer + dieselbe Zahl (Differenz d). <b>Geometrisch:</b> immer × derselbe Faktor (q).</p>",
        question: {
          q: "2, 5, 8, 11, … – wie lautet die nächste Zahl?",
          options: ["14", "12", "13"],
          correct: 0,
          why: "Immer +3: 11 + 3 = <b>14</b>.",
          hints: ["Rechne die Differenzen: 5−2, 8−5, 11−8.", "Immer +3.", "11+3 = 14."]
        }
      },
      {
        id: "geometrische-folge", title: "Geometrische Folge",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="18" text-anchor="middle" fill="#075985" font-family="monospace">3, 6, 12, 24, …</text><text x="110" y="58" font-size="11" text-anchor="middle" fill="#64748b">Faktor mal 2</text></svg>',
        card: "<h3>Mal statt plus</h3><p>Bei der geometrischen Folge multiplizierst du jedes Glied mit dem <b>gleichen Faktor q</b>.</p>",
        question: {
          q: "3, 6, 12, 24, … – nächste Zahl?",
          options: ["48", "36", "32"],
          correct: 0,
          why: "Immer ×2: 24 · 2 = <b>48</b>.",
          hints: ["6÷3, 12÷6, 24÷12 – welcher Faktor?", "Faktor ist 2.", "24·2 = 48."]
        }
      },
      {
        id: "kombinatorik", title: "Kombinatorik: systematisch zählen",
        svg: '<svg viewBox="0 0 220 80"><g font-family="sans-serif" font-size="11" text-anchor="middle" stroke="#0284c7" stroke-width="2" fill="none"><path d="M110 15v15M110 30L60 55M110 30l50 25"/><circle cx="110" cy="12" r="6" fill="#e0f2fe"/><circle cx="60" cy="62" r="6" fill="#e0f2fe"/><circle cx="160" cy="62" r="6" fill="#e0f2fe"/></g><text x="110" y="78" font-size="11" text-anchor="middle" fill="#17324d">Produktregel: 3 Hemden × 2 Hosen = 6 Outfits</text></svg>',
        card: "<h3>Produktregel</h3><p>Anzahl Möglichkeiten = <b>Anzahl × Anzahl × …</b> – am besten mit einem <b>Baumdiagramm</b> oder einer Tabelle systematisch aufschreiben.</p>",
        question: {
          q: "3 Hemden und 2 Hosen – wie viele verschiedene Outfits?",
          options: ["6", "5", "8"],
          correct: 0,
          why: "Produktregel: 3 · 2 = <b>6</b> Outfits.",
          hints: ["Zu jedem Hemd passen 2 Hosen.", "3 × 2 = 6.", "Antwort: 6."]
        }
      },
      {
        id: "wahrscheinlichkeit-einfach", title: "Wahrscheinlichkeit (einfach)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">P(E) = günstige ÷ alle</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">Würfel: P(6) = ?</text></svg>',
        card: "<h3>P(E) = günstige Ergebnisse ÷ alle möglichen</h3><p>Würfel: 6 Seiten → P(6) = 1/6. Münze: P(Kopf) = 1/2. Sicheres Ereignis: P = 1.</p>",
        question: {
          q: "Ein Würfel wird geworfen. P(Es kommt eine 6) = ?",
          options: ["1/6", "1/2", "6/6"],
          correct: 0,
          why: "1 günstige Seite von 6 möglichen → <b>1/6</b>.",
          hints: ["Wie viele Seiten hat der Würfel?", "Nur eine zeigt die 6 → 1 von 6.", "P = 1/6."]
        }
      }
    ]
  }
];
