/* ==========================================================================
 * topics2.js – Mathe Abschluss-Check, TEIL 2 + Wahlteil (MIT Taschenrechner)
 * Themen nach Abschlussliste NDS (grau markiert = nur E-Kurs/RS).
 * Alle diese Themen: ekurs: true. Wird nach topics.js geladen (TOPICS.push).
 * ========================================================================== */

TOPICS.push(
  {
    id: "daten-auswerten",
    part: "teil2",
    ekurs: true,
    version: "v1.0",
    title: "Daten auswerten (Kenngrößen)",
    subtitle: "nur E-Kurs/RS · mit TR",
    keywords: "daten tabellen diagramme kenngrößen mittelwert median modalwert spannweite ausreißer analysieren beurteilen darstellen streuung",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M10 54V30M24 54V18M38 54V38M52 54V10"/><path d="M6 58h52"/></svg>',
    sections: [
      {
        id: "median", title: "Median (Zentralwert)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">Median = mittlerer Wert (sortiert)</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">Werte 1, 3, 20 → Median?</text></svg>',
        card: "<h3>Median</h3><p>Werte <b>sortieren</b>, dann den <b>mittleren Wert</b> nehmen (bei gerader Anzahl: Mittelwert der beiden mittleren). Der Median ist unempfindlich gegen Ausreißer.</p>",
        question: {
          q: "Werte: 1, 3, 20. Median = ?",
          options: ["3", "8", "20"],
          correct: 0,
          why: "Sortiert: 1, 3, 20 → mittlerer Wert = <b>3</b>.",
          hints: ["Sortiere: 1, 3, 20.", "Der mittlere (2. von 3) Wert ist 3.", "Median = 3."]
        }
      },
      {
        id: "modalwert", title: "Modalwert",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="40" font-size="16" text-anchor="middle" fill="#075985">Modalwert = häufigster Wert</text></svg>',
        card: "<h3>Modalwert (Modus)</h3><p>Der <b>Modalwert</b> ist der Wert, der am <b>häufigsten</b> vorkommt.</p>",
        question: {
          q: "Wie heißt der häufigste Wert einer Datenreihe?",
          options: ["Modalwert", "Median", "Mittelwert"],
          correct: 0,
          why: "Der häufigste Wert = <b>Modalwert</b>.",
          hints: ["Suche das Stichwort ‚häufigster Wert‘.", "Modalwert = häufigster Wert.", "Antwort: Modalwert."]
        }
      },
      {
        id: "spannweite", title: "Spannweite (Streuung)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">Spannweite = größter − kleinster</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">5, 12, 9 → Spannweite?</text></svg>',
        card: "<h3>Spannweite</h3><p><b>Spannweite</b> = größter Wert − kleinster Wert. Sie zeigt, wie weit die Daten streuen.</p>",
        question: {
          q: "Spannweite der Werte 5, 12, 9 = ?",
          options: ["7", "9", "12"],
          correct: 0,
          why: "12 − 5 = <b>7</b>.",
          hints: ["Größter Wert 12, kleinster 5.", "12 − 5 = 7.", "Spannweite = 7."]
        }
      },
      {
        id: "diagramm-waehlen", title: "Diagramm wählen & beurteilen",
        svg: '<svg viewBox="0 0 220 80"><circle cx="60" cy="40" r="26" fill="#fbbf24" stroke="#d97706" stroke-width="2"/><path d="M60 40L60 14A26 26 0 0 1 84 52z" fill="#f59e0b"/><g stroke="#0284c7" stroke-width="4"><path d="M150 66V30M170 66V14M190 66V44"/></g><text x="110" y="78" font-size="11" text-anchor="middle" fill="#17324d">Anteile am Ganzen → Kreisdiagramm</text></svg>',
        card: "<h3>Passendes Diagramm wählen</h3><p><b>Anteile am Ganzen</b> → <b>Kreisdiagramm</b>. Häufigkeiten vergleichen → Balken-/Säulendiagramm. Zeitverlauf → Liniendiagramm.</p>",
        question: {
          q: "Du willst Anteile am Ganzen (z. B. 25 %, 50 %, 25 %) darstellen. Welches Diagramm?",
          options: ["Kreisdiagramm", "Balkendiagramm", "Liniendiagramm"],
          correct: 0,
          why: "Anteile am Ganzen zeigt man im <b>Kreisdiagramm</b>.",
          hints: ["Anteile = Prozente vom Ganzen.", "Kreis = 360° = 100 %.", "Antwort: Kreisdiagramm."]
        }
      }
    ]
  },
  {
    id: "baumdiagramm",
    part: "teil2",
    ekurs: true,
    version: "v1.0",
    title: "Zufallsexperimente & Baumdiagramm",
    subtitle: "nur E-Kurs/RS · mit TR",
    keywords: "baumdiagramm zufallsexperiment einstufig zweistufig pfadregel wahrscheinlichkeit produkt kehrwahrscheinlichkeit würfel münze vergleichen",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><circle cx="32" cy="10" r="5" fill="currentColor" stroke="none"/><path d="M32 15v10M32 25L16 45M32 25l16 20"/><circle cx="16" cy="50" r="5" fill="currentColor" stroke="none"/><circle cx="48" cy="50" r="5" fill="currentColor" stroke="none"/></svg>',
    sections: [
      {
        id: "einstufig", title: "Einstufiges Zufallsexperiment",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="30" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">Münze 1×: P(Kopf) = 1/2</text><text x="110" y="58" font-size="11" text-anchor="middle" fill="#64748b">gleich wahrscheinlich: Kopf oder Zahl</text></svg>',
        card: "<h3>Einfaches Experiment</h3><p>Münze: 2 gleich wahrscheinliche Ergebnisse → P(Kopf) = 1/2, P(Zahl) = 1/2.</p>",
        question: {
          q: "Münze wird 1× geworfen. P(Kopf) = ?",
          options: ["1/2", "1/3", "1"],
          correct: 0,
          why: "2 gleich wahrscheinliche Seiten → <b>1/2</b>.",
          hints: ["Kopf oder Zahl – zwei Möglichkeiten.", "Gleich wahrscheinlich → 1 von 2.", "P = 1/2."]
        }
      },
      {
        id: "pfadregel", title: "Zweistufig: Pfadregel",
        svg: '<svg viewBox="0 0 220 80"><g stroke="#0284c7" stroke-width="2" fill="none"><path d="M110 12v14M110 26L70 52M110 26l40 26"/><circle cx="110" cy="10" r="5" fill="#0284c7"/><circle cx="70" cy="58" r="5" fill="#0284c7"/><circle cx="150" cy="58" r="5" fill="#0284c7"/></g><g font-family="sans-serif" font-size="10" text-anchor="middle" fill="#17324d"><text x="85" y="24">1/2</text><text x="135" y="24">1/2</text><text x="70" y="74">KK</text><text x="150" y="74">KZ/ZK/ZZ</text></g></svg>',
        card: "<h3>Pfadregel</h3><p>Wahrscheinlichkeit eines Pfades = <b>Produkt der Wahrscheinlichkeiten entlang des Pfades</b>.</p>",
        question: {
          q: "Münze wird 2× geworfen. P(Kopf und dann Kopf) = ?",
          options: ["1/4", "1/2", "1/8"],
          correct: 0,
          why: "Pfadregel: 1/2 · 1/2 = <b>1/4</b>.",
          hints: ["Erster Wurf Kopf: 1/2.", "Zweiter Wurf Kopf: wieder 1/2 – multiplizieren!", "1/2 · 1/2 = 1/4."]
        }
      },
      {
        id: "mindestens-eine", title: "„Mindestens einmal“-Aufgaben",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">P(mind. eine 6) = 1 − P(keine 6)</text><text x="110" y="56" font-size="11" text-anchor="middle" fill="#64748b">2 Würfe: 1 − (5/6 · 5/6) = ?</text></svg>',
        card: "<h3>Gegenereignis-Trick</h3><p><b>P(mindestens einmal A)</b> = 1 − P(niemals A). Bei 2 Würfen: P(keine 6) = 5/6 · 5/6 = 25/36.</p>",
        question: {
          q: "Zwei Würfelwürfe. P(mindestens eine 6) = ?",
          options: ["11/36", "1/6", "1/36"],
          correct: 0,
          why: "1 − 25/36 = <b>11/36</b>.",
          hints: ["Rechne das Gegenteil: keine 6 bei beiden Würfen.", "P(keine 6) = 5/6 pro Wurf → 5/6·5/6 = 25/36.", "1 − 25/36 = 11/36."]
        }
      },
      {
        id: "baum-lesen", title: "Baumdiagramm lesen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985">am Knoten: Wahrscheinlichkeit des Schritts</text><text x="110" y="56" font-size="11" text-anchor="middle" fill="#64748b">an den Zweigen stehen die Wahrscheinlichkeiten</text></svg>',
        card: "<h3>Aufbau</h3><p>Jeder <b>Knoten</b> ist ein Zwischenergebnis, an jedem <b>Zweig</b> steht die Wahrscheinlichkeit des nächsten Schritts. Die Zweige an einem Knoten ergeben zusammen 1.</p>",
        question: {
          q: "In einem Baumdiagramm steht an jedem Zweig …",
          options: ["die Wahrscheinlichkeit dieses Schritts", "die Anzahl aller Ergebnisse", "immer 1/2"],
          correct: 0,
          why: "Am Zweig steht die <b>Wahrscheinlichkeit dieses einen Schritts</b> (z. B. 1/2 bei der Münze).",
          hints: ["Schau dir die Abbildung an.", "Am Zweig steht z. B. 1/2 – die Wahrscheinlichkeit des Schritts.", "Antwort: Wahrscheinlichkeit des Schritts."]
        }
      }
    ]
  },
  {
    id: "zinsrechnung",
    part: "teil2",
    ekurs: true,
    version: "v1.0",
    title: "Prozent- & Zinsrechnung (erweitert)",
    subtitle: "nur E-Kurs/RS · mit TR",
    keywords: "zinsrechnung zinsen kapital zinssatz jahre z=K*p*t/100 zinseszins mehrstufig prozentuale änderung wachstum rabatt mehrstufig TR taschenrechner",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><circle cx="32" cy="32" r="22"/><path d="M32 20v24M40 26c0-4-4-6-8-6s-8 2-8 6 3 5 8 6 8 2 8 6-4 6-8 6-8-2-8-6"/></svg>',
    sections: [
      {
        id: "jahreszins", title: "Jahreszinsen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">Z = K · p ÷ 100</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">K = 200 €, p = 5 % → Z nach 1 Jahr?</text></svg>',
        card: "<h3>Zinsen für 1 Jahr</h3><p><b>Z = K · p ÷ 100</b> (K = Kapital, p = Zinssatz in %). Für t Jahre: Z = K · p · t ÷ 100.</p>",
        question: {
          q: "Kapital 200 €, Zinssatz 5 % pro Jahr. Zinsen nach 1 Jahr?",
          options: ["10 €", "5 €", "200 €"],
          correct: 0,
          why: "Z = 200 · 5 ÷ 100 = <b>10 €</b>.",
          hints: ["Formel: Z = K·p÷100.", "200·5 = 1000, ÷100 = 10.", "Z = 10 €."]
        }
      },
      {
        id: "zinseszins", title: "Zinseszins (mehrere Jahre)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">K neu = K alt · (1 + p/100)</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">200 € bei 5 %, 2 Jahre → mit TR</text></svg>',
        card: "<h3>Zinseszins = Zinsen auf Zinsen</h3><p>Jedes Jahr wächst das Kapital um p %: <b>K_neu = K_alt · (1 + p/100)</b>.</p>",
        question: {
          q: "200 € bei 5 % Zinseszins – neues Kapital nach 2 Jahren (mit TR)?",
          options: ["220,50 €", "220 €", "210 €"],
          correct: 0,
          why: "Jahr 1: 200·1,05 = 210 €. Jahr 2: 210·1,05 = <b>220,50 €</b>.",
          hints: ["Jahr 1: 200 × 1,05 = 210.", "Jahr 2: 210 × 1,05 = ?", "= 220,50 €."]
        }
      },
      {
        id: "mehrstufig-prozent", title: "Mehrstufige Prozentänderung",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">100 € +10 % dann +10 %</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">nicht einfach 20 %!</text></svg>',
        card: "<h3>Prozente auf Prozente</h3><p>Aufeinanderfolgende Prozentänderungen addieren sich <b>nicht</b> – immer auf den neuen Wert rechnen.</p>",
        question: {
          q: "Preis 100 € steigt erst um 10 %, dann nochmal um 10 %. Endpreis?",
          options: ["121 €", "120 €", "110 €"],
          correct: 0,
          why: "100·1,1 = 110; 110·1,1 = <b>121 €</b> (nicht 120 €!).",
          hints: ["Erste Erhöhung: 100 × 1,10 = 110.", "Zweite Erhöhung auf 110: 110 × 1,10.", "= 121 €."]
        }
      },
      {
        id: "kapital-gesucht", title: "Kapital gesucht",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">Z = K · p ÷ 100 → K = Z · 100 ÷ p</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">30 € Zinsen bei 5 % → K?</text></svg>',
        card: "<h3>Formel nach K umstellen</h3><p>K = Z · 100 ÷ p.</p>",
        question: {
          q: "Zinsen 30 € bei 5 % Zinssatz. Wie groß war das Kapital?",
          options: ["600 €", "150 €", "30 €"],
          correct: 0,
          why: "K = 30 · 100 ÷ 5 = <b>600 €</b>.",
          hints: ["K = Z·100÷p.", "30·100 = 3000, ÷5 = 600.", "K = 600 €."]
        }
      }
    ]
  },
  {
    id: "gleichungen-2",
    part: "teil2",
    ekurs: true,
    version: "v1.0",
    title: "Lineare & quadratische Gleichungen",
    subtitle: "nur E-Kurs/RS · mit TR",
    keywords: "gleichungen linear quadratisch lösen klammern auflösen bruchterm x² pq faktorisieren quadratische ergänzung nullstelle lösung interpretieren textaufgabe scheitelpunkt",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M14 12v40M50 12v40M14 32h36"/><path d="M14 12c10 8 26 8 36 0M14 52c10-8 26-8 36 0"/></svg>',
    sections: [
      {
        id: "klammern", title: "Gleichungen mit Klammern",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="40" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">3(x + 2) = 21</text></svg>',
        card: "<h3>Ausmultiplizieren, dann lösen</h3><p>Klammer auflösen (distributiv), dann wie gewohnt beide Seiten umformen.</p>",
        question: {
          q: "3(x + 2) = 21. x = ?",
          options: ["5", "7", "19"],
          correct: 0,
          why: "3x + 6 = 21 → 3x = 15 → x = <b>5</b>.",
          hints: ["Multipliziere die Klammer aus: 3x + 6.", "3x + 6 = 21 → 3x = 15.", "x = 15 ÷ 3 = 5."]
        }
      },
      {
        id: "bruchgleichung", title: "Gleichungen mit Brüchen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="40" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">x/4 + 3 = 5</text></svg>',
        card: "<h3>Mit Hauptnenner malnehmen</h3><p>Alle Terme mit dem Hauptnenner multiplizieren – dann fallen die Brüche weg.</p>",
        question: {
          q: "x/4 + 3 = 5. x = ?",
          options: ["8", "32", "2"],
          correct: 0,
          why: "x/4 = 2 → x = 2·4 = <b>8</b>.",
          hints: ["Ziehe 3 ab: x/4 = 2.", "Mal 4: x = 8.", "Probe: 8/4+3 = 2+3 = 5 ✓"]
        }
      },
      {
        id: "quadratisch-einfach", title: "Quadratische Gleichungen (einfach)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="40" font-size="20" text-anchor="middle" fill="#075985" font-family="monospace">x² = 25</text></svg>',
        card: "<h3>Wurzel ziehen – beide Vorzeichen!</h3><p>x² = 25 hat <b>zwei</b> Lösungen: x = 5 und x = −5 (denn (−5)² = 25 auch).</p>",
        question: {
          q: "x² = 25. Welche Lösungen hat die Gleichung?",
          options: ["x = 5 oder x = −5", "nur x = 5", "x = 25"],
          correct: 0,
          why: "x² = 25 → x = ±√25 → <b>x = 5 oder x = −5</b>.",
          hints: ["Ziehe die Wurzel: √25 = 5.", "Aber: auch (−5)² = 25!", "Lösungen: x = 5 und x = −5."]
        }
      },
      {
        id: "quadratisch-faktorisieren", title: "Quadratisch durch Faktorisieren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="40" font-size="18" text-anchor="middle" fill="#075985" font-family="monospace">x² − 6x + 8 = 0</text></svg>',
        card: "<h3>Satz von Vieta / Faktorisieren</h3><p>x² − 6x + 8 = (x − 2)(x − 4) = 0 → ein Faktor = 0 setzen.</p>",
        question: {
          q: "x² − 6x + 8 = 0. Lösungen?",
          options: ["x = 2 oder x = 4", "x = 3", "x = 8"],
          correct: 0,
          why: "(x−2)(x−4)=0 → x = <b>2</b> oder x = <b>4</b>.",
          hints: ["Suche zwei Zahlen mit Produkt 8 und Summe 6.", "2 und 4: (x−2)(x−4).", "x = 2 oder 4."]
        }
      }
    ]
  },
  {
    id: "funktionen",
    part: "teil2",
    ekurs: true,
    version: "v1.0",
    title: "Funktionen & Wachstum/Zerfall",
    subtitle: "nur E-Kurs/RS · mit TR",
    keywords: "funktionen linear quadratisch exponentiell y=mx+b steigung achsenabschnitt parabel scheitelpunkt y=x² wachstum zerfall exponentiell halbwertszeit wachstumsfaktor",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M10 54V10M10 54h44"/><path d="M14 46c10-4 12-24 22-24 8 0 12 10 14 14"/></svg>',
    sections: [
      {
        id: "linear", title: "Lineare Funktion y = mx + b",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">y = 2x + 1</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">m = Steigung, b = y-Achsenabschnitt · y bei x=3?</text></svg>',
        card: "<h3>Gerade</h3><p><b>y = mx + b</b>: m = Steigung (wie steil), b = Schnittpunkt mit der y-Achse. Einsetzen und rechnen.</p>",
        question: {
          q: "y = 2x + 1. Wie groß ist y bei x = 3?",
          options: ["7", "5", "8"],
          correct: 0,
          why: "y = 2·3 + 1 = <b>7</b>.",
          hints: ["Setze x = 3 ein.", "2·3 = 6, +1 = 7.", "y = 7."]
        }
      },
      {
        id: "steigung", title: "Steigung ablesen",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="16" text-anchor="middle" fill="#075985" font-family="monospace">y = 3x − 2</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">m = Zahl vor dem x</text></svg>',
        card: "<h3>Steigung m</h3><p>Bei y = mx + b ist die <b>Steigung m die Zahl vor dem x</b>.</p>",
        question: {
          q: "y = 3x − 2. Wie groß ist die Steigung m?",
          options: ["3", "−2", "5"],
          correct: 0,
          why: "m = <b>3</b> (die Zahl vor dem x).",
          hints: ["Schau auf die Zahl vor dem x.", "y = 3x − 2 → m = 3.", "Antwort: 3."]
        }
      },
      {
        id: "quadratisch-parabel", title: "Quadratische Funktion (Parabel)",
        svg: '<svg viewBox="0 0 220 80"><path d="M30 20c20 40 140 40 160 0" fill="none" stroke="#0284c7" stroke-width="3"/><circle cx="110" cy="60" r="4" fill="#dc2626"/><text x="110" y="76" font-size="11" text-anchor="middle" fill="#dc2626">Scheitelpunkt von y = x² bei (0 | 0)</text></svg>',
        card: "<h3>Parabel y = x²</h3><p>Die einfachste quadratische Funktion <b>y = x²</b> ist eine Parabel mit <b>Scheitelpunkt S(0 | 0)</b> – auf der y-Achse, im Ursprung.</p>",
        question: {
          q: "Wo liegt der Scheitelpunkt der Parabel y = x²?",
          options: ["S(0 | 0)", "S(0 | 1)", "S(1 | 0)"],
          correct: 0,
          why: "y = x² hat den Scheitelpunkt im Ursprung: <b>S(0 | 0)</b>.",
          hints: ["Setze x = 0 ein: y = 0² = 0.", "Der tiefste Punkt ist (0|0).", "S(0 | 0)."]
        }
      },
      {
        id: "wachstum", title: "Exponentielles Wachstum (mit TR)",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">Wachstum: K = K₀ · (1 + p/100)^t</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">100 bei 10 % Wachstum, t = 2 → ?</text></svg>',
        card: "<h3>Wachstumsfaktor</h3><p><b>K = K₀ · q^t</b> mit q = 1 + p/100. Zerfall: q < 1 (z. B. Halbwertszeit). Mit dem TR berechnen.</p>",
        question: {
          q: "Anfangswert 100, Wachstum 10 % pro Jahr. Wert nach 2 Jahren (mit TR)?",
          options: ["121", "120", "110"],
          correct: 0,
          why: "100 · 1,1² = 100 · 1,21 = <b>121</b>.",
          hints: ["q = 1 + 0,10 = 1,1.", "K = 100 · 1,1².", "1,1² = 1,21 → 121."]
        }
      }
    ]
  },
  {
    id: "lgs",
    part: "teil2",
    ekurs: true,
    version: "v1.0",
    title: "Lineare Gleichungssysteme (LGS)",
    subtitle: "nur E-Kurs/RS · mit TR",
    keywords: "lgs lineares gleichungssystem zwei variablen x y gleichsetzungsverfahren einsetzungsverfahren additionsverfahren graphisch schnittpunkt probieren lösung eindeutig keine unendlich viele",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M10 54V10M10 54h44"/><path d="M14 50L50 14M14 20l36 30"/></svg>',
    sections: [
      {
        id: "graphisch", title: "Graphisch lösen (Schnittpunkt)",
        svg: '<svg viewBox="0 0 220 80"><g stroke-width="2" fill="none"><path d="M20 70h180M20 70V15" stroke="#94a3b8"/><path d="M30 60L180 25" stroke="#0284c7" stroke-width="3"/><path d="M40 25l140 40" stroke="#dc2626" stroke-width="3"/></g><circle cx="105" cy="46" r="5" fill="#16a34a"/><text x="110" y="76" font-size="11" text-anchor="middle" fill="#166534">Schnittpunkt = Lösung: x, y</text></svg>',
        card: "<h3>Zwei Geraden</h3><p>Zwei lineare Gleichungen = zwei Geraden. Der <b>Schnittpunkt S(x | y)</b> ist die Lösung des Systems.</p>",
        question: {
          q: "Zwei Geraden schneiden sich in S(2 | 3). Das LGS hat …",
          options: ["genau eine Lösung: x=2, y=3", "keine Lösung", "unendlich viele Lösungen"],
          correct: 0,
          why: "Schnittpunkt = eindeutige Lösung: <b>x = 2, y = 3</b>.",
          hints: ["Was bedeutet ein Schnittpunkt zweier Geraden?", "Genau ein gemeinsamer Punkt → eine Lösung.", "x=2, y=3."]
        }
      },
      {
        id: "gleichsetzen", title: "Gleichsetzungsverfahren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">y = 2x   und   y = x + 4</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">gleichsetzen: 2x = x + 4</text></svg>',
        card: "<h3>Beide Seiten gleich</h3><p>Steht in beiden Gleichungen dieselbe Variable allein (y = …), setzt du die <b>rechten Seiten gleich</b>.</p>",
        question: {
          q: "y = 2x und y = x + 4. x = ?",
          options: ["4", "2", "8"],
          correct: 0,
          why: "2x = x + 4 → x = <b>4</b> (dann y = 8).",
          hints: ["Gleichsetzen: 2x = x + 4.", "x auf eine Seite: x = 4.", "x = 4."]
        }
      },
      {
        id: "einsetzen", title: "Einsetzungsverfahren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">y = x + 1   und   x + y = 7</text><text x="110" y="56" font-size="12" text-anchor="middle" fill="#64748b">einsetzen: x + (x+1) = 7</text></svg>',
        card: "<h3>Eine Gleichung in die andere einsetzen</h3><p>Aus der ersten Gleichung y = x + 1 in die zweite einsetzen → Gleichung mit einer Variablen.</p>",
        question: {
          q: "y = x + 1 und x + y = 7. y = ?",
          options: ["4", "3", "7"],
          correct: 0,
          why: "x + (x+1) = 7 → 2x = 6 → x = 3, also y = <b>4</b>.",
          hints: ["Setze y = x+1 in x+y=7 ein.", "2x+1 = 7 → x = 3.", "y = 3+1 = 4."]
        }
      },
      {
        id: "probieren", title: "Lösen durch Probieren",
        svg: '<svg viewBox="0 0 220 70"><text x="110" y="28" font-size="15" text-anchor="middle" fill="#075985">systematisch Werte testen</text><text x="110" y="56" font-size="11" text-anchor="middle" fill="#64748b">Tabelle: x, y einsetzen und prüfen</text></svg>',
        card: "<h3>Probieren erlaubt!</h3><p>In der Prüfung darfst du LGS auch durch <b>systematisches Probieren</b> lösen – Werte in eine Tabelle eintragen und prüfen, ob beide Gleichungen stimmen.</p>",
        question: {
          q: "Beim Lösen durch Probieren testest du am besten …",
          options: ["sinnvolle Werte systematisch (z. B. in einer Tabelle)", "nur x = 0", "ganz zufällige Werte ohne Plan"],
          correct: 0,
          why: "<b>Systematisch</b> probieren – z. B. x = 0, 1, 2 … in beide Gleichungen einsetzen.",
          hints: ["Zufällig probieren ist ineffizient.", "Nimm eine Tabelle mit x-Werten.", "Systematisch testen."]
        }
      }
    ]
  },
  {
    id: "kreis-pythagoras",
    part: "teil2",
    ekurs: true,
    version: "v1.0",
    title: "Kreis, Pythagoras & Trigonometrie",
    subtitle: "nur E-Kurs/RS · mit TR",
    keywords: "kreis umfang u=2πr fläche a=πr² pythagoras a²+b²=c² kathete hypotenuse rechtwinkliges dreieck sinus kosinus tangens gegenkathete ankathete trigonometrie sin cos tan",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4"><circle cx="32" cy="32" r="22"/><path d="M32 32L32 10M32 32l19 11"/></svg>',
    sections: [
      {
        id: "kreis-umfang", title: "Kreis: Umfang",
        svg: '<svg viewBox="0 0 220 70"><circle cx="70" cy="35" r="24" fill="#eff6ff" stroke="#3b82f6" stroke-width="3"/><text x="70" y="40" font-size="11" text-anchor="middle" fill="#1e40af">r</text><text x="150" y="30" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">U = 2 · π · r</text><text x="150" y="52" font-size="11" text-anchor="middle" fill="#64748b">r = 5 cm → U ≈ ? (π ≈ 3,14)</text></svg>',
        card: "<h3>Kreisumfang</h3><p><b>U = 2·π·r</b> = π·d. In der Prüfung meist π ≈ 3,14 vorgegeben – mit TR rechnen.</p>",
        question: {
          q: "Kreis mit Radius r = 5 cm (π ≈ 3,14). Umfang U ≈ ?",
          options: ["31,4 cm", "78,5 cm", "15,7 cm"],
          correct: 0,
          why: "U = 2 · 3,14 · 5 = <b>31,4 cm</b>.",
          hints: ["Formel: U = 2πr.", "2 · 3,14 · 5 = 31,4.", "U ≈ 31,4 cm."]
        }
      },
      {
        id: "kreisflaeche", title: "Kreis: Fläche",
        svg: '<svg viewBox="0 0 220 70"><circle cx="70" cy="35" r="24" fill="#eff6ff" stroke="#3b82f6" stroke-width="3"/><text x="150" y="30" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">A = π · r²</text><text x="150" y="52" font-size="11" text-anchor="middle" fill="#64748b">r = 4 cm → A ≈ ? (π ≈ 3,14)</text></svg>',
        card: "<h3>Kreisfläche</h3><p><b>A = π·r²</b>. Achtung: r quadrieren!</p>",
        question: {
          q: "Kreis mit Radius r = 4 cm (π ≈ 3,14). Fläche A ≈ ?",
          options: ["50,24 cm²", "25,12 cm²", "12,56 cm²"],
          correct: 0,
          why: "A = 3,14 · 4² = 3,14 · 16 = <b>50,24 cm²</b>.",
          hints: ["A = πr².", "4² = 16; 3,14 · 16 = 50,24.", "A ≈ 50,24 cm²."]
        }
      },
      {
        id: "pythagoras", title: "Satz des Pythagoras",
        svg: '<svg viewBox="0 0 220 80"><path d="M60 65L60 25l90 40z" fill="#fff7ed" stroke="#f59e0b" stroke-width="3"/><rect x="60" y="57" width="8" height="8" fill="none" stroke="#f59e0b" stroke-width="2"/><text x="110" y="76" font-size="12" text-anchor="middle" fill="#b45309">a² + b² = c² (nur rechtwinklig!)</text></svg>',
        card: "<h3>a² + b² = c²</h3><p>Im <b>rechtwinkligen Dreieck</b>: Summe der Kathetenquadrate = Hypotenusenquadrat. Katheten a, b; Hypotenuse c (längste Seite, gegenüber vom rechten Winkel).</p>",
        question: {
          q: "Rechtwinkliges Dreieck, Katheten a = 3 und b = 4. Hypotenuse c = ?",
          options: ["5", "7", "25"],
          correct: 0,
          why: "c² = 3² + 4² = 9 + 16 = 25 → c = <b>5</b>.",
          hints: ["c² = a² + b².", "9 + 16 = 25.", "c = √25 = 5."]
        }
      },
      {
        id: "trig", title: "Sinus, Kosinus, Tangens",
        svg: '<svg viewBox="0 0 220 80"><path d="M50 65L50 25l100 40z" fill="none" stroke="#0284c7" stroke-width="3"/><text x="40" y="48" font-size="12" fill="#dc2626">α</text><text x="110" y="76" font-size="11" text-anchor="middle" fill="#17324d">sin α = Gegenkathete ÷ Hypotenuse</text></svg>',
        card: "<h3>Winkelfunktionen (rechtwinkliges Dreieck)</h3><p><b>sin α</b> = Gegenkathete ÷ Hypotenuse · <b>cos α</b> = Ankathete ÷ Hypotenuse · <b>tan α</b> = Gegenkathete ÷ Ankathete.</p>",
        question: {
          q: "sin(α) im rechtwinkligen Dreieck ist …",
          options: ["Gegenkathete ÷ Hypotenuse", "Ankathete ÷ Hypotenuse", "Gegenkathete ÷ Ankathete"],
          correct: 0,
          why: "<b>sin α = Gegenkathete ÷ Hypotenuse</b>. (cos = Ankathete/Hypotenuse, tan = Gegenkathete/Ankathete.)",
          hints: ["‚sin‘ kommt von ‚sinus‘ – Gegenkathete.", "Geteilt durch die Hypotenuse.", "sin α = GK ÷ H."]
        }
      }
    ]
  },
  {
    id: "oberflaeche-volumen",
    part: "teil2",
    ekurs: true,
    version: "v1.0",
    title: "Oberfläche & Volumen von Körpern",
    subtitle: "nur E-Kurs/RS · mit TR · Prisma, Zylinder, Pyramide, Kegel, Kugel",
    keywords: "oberfläche volumen prisma zylinder pyramide kegel kugel mantel grundfläche G = πr² V=G*h V=G*h/3 O=2G+M kugel O=4πr² V=4/3πr³ körper mit TR",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"><path d="M32 8l24 12v24L32 56 8 44V20z"/><path d="M32 8v24m0 0L8 20m24 12l24-12M32 32v24"/></svg>',
    sections: [
      {
        id: "zylinder", title: "Zylinder: Volumen",
        svg: '<svg viewBox="0 0 220 80"><g fill="#e0f2fe" stroke="#0284c7" stroke-width="2"><ellipse cx="70" cy="25" rx="26" ry="9"/><path d="M44 25v35c0 5 12 9 26 9s26-4 26-9V25" fill="#e0f2fe"/><ellipse cx="70" cy="60" rx="26" ry="9"/></g><text x="150" y="30" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">V = π · r² · h</text><text x="150" y="52" font-size="11" text-anchor="middle" fill="#64748b">r=3, h=5 → V ≈ ? (π≈3,14)</text></svg>',
        card: "<h3>Zylinder</h3><p>Grundfläche Kreis: G = π·r². <b>Volumen V = G·h = π·r²·h</b>. Mantel M = 2πr·h, Oberfläche O = 2G + M.</p>",
        question: {
          q: "Zylinder mit r = 3 cm, h = 5 cm (π ≈ 3,14). Volumen V ≈ ?",
          options: ["141,3 cm³", "47,1 cm³", "94,2 cm³"],
          correct: 0,
          why: "V = 3,14 · 9 · 5 = <b>141,3 cm³</b>.",
          hints: ["V = π·r²·h.", "r² = 9; 3,14·9 = 28,26; ·5 = 141,3.", "V ≈ 141,3 cm³."]
        }
      },
      {
        id: "pyramide", title: "Pyramide: Volumen",
        svg: '<svg viewBox="0 0 220 80"><path d="M70 20L40 62h60z" fill="#fff7ed" stroke="#f59e0b" stroke-width="3"/><path d="M70 20v42" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/><text x="150" y="30" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">V = G · h ÷ 3</text><text x="150" y="52" font-size="11" text-anchor="middle" fill="#64748b">G=20 cm², h=9 cm → V?</text></svg>',
        card: "<h3>Pyramide & Kegel: ein Drittel</h3><p><b>V = G·h ÷ 3</b> – Volumen der Pyramide/Kegel ist ein Drittel von Grundfläche mal Höhe (Prisma/Zylinder: ohne ÷3).</p>",
        question: {
          q: "Pyramide mit Grundfläche G = 20 cm² und Höhe h = 9 cm. V = ?",
          options: ["60 cm³", "180 cm³", "20 cm³"],
          correct: 0,
          why: "V = 20 · 9 ÷ 3 = <b>60 cm³</b>.",
          hints: ["V = G·h÷3.", "20·9 = 180, ÷3 = 60.", "V = 60 cm³."]
        }
      },
      {
        id: "kegel", title: "Kegel: Volumen",
        svg: '<svg viewBox="0 0 220 80"><path d="M70 18L44 62a26 9 0 0 0 52 0z" fill="#fce7f3" stroke="#db2777" stroke-width="3"/><text x="150" y="30" font-size="15" text-anchor="middle" fill="#075985" font-family="monospace">V = π·r²·h ÷ 3</text><text x="150" y="52" font-size="11" text-anchor="middle" fill="#64748b">r=2, h=6 → V ≈ ? (π≈3,14)</text></svg>',
        card: "<h3>Kegel</h3><p>Wie Pyramide mit Kreis-Grundfläche: <b>V = π·r²·h ÷ 3</b>, Mantel M = π·r·s (s = Seitenlänge).</p>",
        question: {
          q: "Kegel mit r = 2 cm, h = 6 cm (π ≈ 3,14). V ≈ ?",
          options: ["25,12 cm³", "75,36 cm³", "12,56 cm³"],
          correct: 0,
          why: "V = 3,14 · 4 · 6 ÷ 3 = 75,36 ÷ 3 = <b>25,12 cm³</b>.",
          hints: ["V = πr²h÷3.", "3,14·4·6 = 75,36; ÷3 = 25,12.", "V ≈ 25,12 cm³."]
        }
      },
      {
        id: "kugel", title: "Kugel: Oberfläche & Volumen",
        svg: '<svg viewBox="0 0 220 80"><circle cx="70" cy="40" r="26" fill="#eff6ff" stroke="#3b82f6" stroke-width="3"/><ellipse cx="70" cy="40" rx="26" ry="9" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="3 3"/><text x="150" y="30" font-size="14" text-anchor="middle" fill="#075985" font-family="monospace">O = 4πr² · V = 4/3·πr³</text><text x="150" y="52" font-size="11" text-anchor="middle" fill="#64748b">r = 3 → O ≈ ? (π≈3,14)</text></svg>',
        card: "<h3>Kugelformeln</h3><p><b>O = 4·π·r²</b> und <b>V = 4/3 · π · r³</b>.</p>",
        question: {
          q: "Kugel mit Radius r = 3 cm (π ≈ 3,14). Oberfläche O ≈ ?",
          options: ["113,04 cm²", "36 cm²", "339,12 cm²"],
          correct: 0,
          why: "O = 4 · 3,14 · 9 = <b>113,04 cm²</b>. (Volumen wäre 4/3·3,14·27 ≈ 113,04 cm³ – gleicher Zahlenwert hier!)",
          hints: ["O = 4πr².", "r² = 9; 4·3,14·9 = 113,04.", "O ≈ 113,04 cm²."]
        }
      }
    ]
  }
);
