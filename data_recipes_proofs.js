// Kochrezepte zu den wichtigen Beweisen je Kapitel (ref = Nummer im Vorlesungsskript bzw. Herkunft)
window.PROOF_RECIPES = {
k1: [
 {ref: "Satz 1.9, 1.10 · Blatt 2.4", title: "Problem ∈ P zeigen", steps: [
  "Algorithmus angeben (Pseudocode genügt), z.B. BFS, Brute Force über O(nᵏ) Teilmengen bei festem k.",
  "Korrektheit: Ja-Instanz ⇒ akzeptiert, Nein-Instanz ⇒ verworfen (oft über eine Charakterisierung, z.B. 2-färbbar ⇔ kein ungerader Kreis, Spannbaum ⇔ zusammenhängend).",
  "Laufzeit in der Eingabelänge abschätzen, nicht im Zahlenwert: Zahlen sind binär codiert (√n ist exponentiell in log n!).",
  "Schluss: polynomielle Laufzeit ⇒ L ∈ P."]},
 {ref: "Prop. 1.15, 1.16 · Satz 1.17", title: "P ⊆ NP und L ∈ NP über Verifizierer", steps: [
  "P ⊆ NP: Der Entscheider ist ein Verifizierer, der das Zertifikat ignoriert (leeres Zertifikat).",
  "NP-Charakterisierung: NTM rät das Zertifikat (≤ p(n) Schritte, also ≤ p(n) Zeichen) ↔ Verifizierer prüft es deterministisch.",
  "Konkretes L ∈ NP (z.B. CLIQUE): Zertifikat = k Knoten; prüfe Anzahl und alle (k über 2) Kanten in O(n²).",
  "Immer beide Richtungen: Ja-Instanz hat ein gutes Zertifikat, Nein-Instanz hat keins, das akzeptiert wird."]},
 {ref: "Satz 1.19 (i)/(ii)", title: "Reduktionen komponieren", steps: [
  "Gegeben f: L₁ → L₂ in Zeit p und g: L₂ → L₃ bzw. Entscheider für L₂ in Zeit q.",
  "Neue Funktion bzw. neuer Entscheider: g ∘ f.",
  "Kernargument: |f(x)| ≤ p(|x|), weil eine TM in p Schritten höchstens p Zeichen schreibt.",
  "Laufzeit p(|x|) + q(p(|x|)) ist ein Polynom (Abschluss unter Addition und Einsetzen).",
  "Reduktionseigenschaft durchreichen: x ∈ L₁ ⇔ f(x) ∈ L₂ ⇔ g(f(x)) ∈ L₃."]},
 {ref: "Satz 1.21", title: "Folgerungen aus NP-Vollständigkeit", steps: [
  "(a) L NP-vollständig und L ∈ P: jedes A ∈ NP reduziert auf L, mit 1.19 (i) folgt A ∈ P ⇒ P = NP.",
  "(b) L NP-vollständig, L ≤ₚ L′, L′ ∈ NP: jedes A ∈ NP erfüllt A ≤ₚ L ≤ₚ L′, mit Transitivität ⇒ L′ NP-vollständig.",
  "Merksatz: Für NP-Vollständigkeit von L′ genügt L′ ∈ NP + eine Reduktion von einem bekannten NP-vollständigen Problem."]},
 {ref: "Satz 1.23", title: "SAT → 3-SAT (Klauseln umbauen)", steps: [
  "Klausel mit 1 oder 2 Literalen: Literale wiederholen, z.B. (a) ↦ (a ∨ a ∨ a).",
  "Lange Klausel (ℓ₁ ∨ … ∨ ℓ_k), k > 3: mit neuen Variablen y₁, …, y_{k−3} zerlegen: (ℓ₁ ∨ ℓ₂ ∨ y₁)(ȳ₁ ∨ ℓ₃ ∨ y₂) … (ȳ_{k−3} ∨ ℓ_{k−1} ∨ ℓ_k).",
  "„⇒“: Ist ℓᵢ wahr, setze die y vor ℓᵢ auf wahr, die danach auf falsch – alle Teilklauseln erfüllt.",
  "„⇐“: Wären alle ℓᵢ falsch, erzwingt die erste Teilklausel y₁, dann y₂, …, und die letzte bleibt unerfüllt – Widerspruch.",
  "Größe linear in |φ| ⇒ polynomiell; 3-SAT ∈ NP klar."]},
 {ref: "Satz 1.24", title: "3-SAT → CLIQUE", steps: [
  "Formel mit m Klauseln: ein Knoten pro Literal-Vorkommen (Klausel j, Position i).",
  "Kante zwischen zwei Knoten ⇔ verschiedene Klauseln und nicht komplementär (nicht x und x̄). k := m.",
  "„⇒“: Erfüllende Belegung: wähle aus jeder Klausel ein wahres Literal – paarweise verschiedene Klauseln und nie komplementär ⇒ m-Clique.",
  "„⇐“: Eine m-Clique hat je einen Knoten pro Klausel (innerhalb einer Klausel keine Kanten), keine komplementären Paare ⇒ diese Literale wahr setzen ist widerspruchsfrei und erfüllt alle Klauseln.",
  "Graph hat 3m Knoten, O(m²) Kanten ⇒ polynomiell."]},
 {ref: "Satz 1.25 · Blatt 5.1", title: "Gadget-Reduktion 3-SAT → 3-COLOR", steps: [
  "Palette: Dreieck T, F, B erzwingt drei verschiedene Farben.",
  "Variablen-Gadget: xᵢ, x̄ᵢ verbunden und beide mit B ⇒ genau Farben {T, F}; Farbe T heißt „wahr“.",
  "OR-Gadget-Hilfssatz per Fallunterscheidung (FF, TF, TT): Ausgang kann T sein ⇔ ein Eingang ist T.",
  "Klausel = zwei OR-Gadgets hintereinander, Ausgang mit F und B verbunden ⇒ Ausgang muss T sein ⇒ ein Literal ist T.",
  "Beide Richtungen: Färbung ⇒ Belegung (Farbe ablesen), Belegung ⇒ Färbung (Gadgets passend ausfüllen)."]},
 {ref: "Blatt 4.5 · Klausuren", title: "χ, ω oder „kein Hamiltonkreis“ exakt zeigen", steps: [
  "Zwei Teile: (I) Wert wird erreicht – Färbung/Clique konkret angeben. (II) Besser geht nicht – Gegenargument.",
  "χ ≥ 3: ungerader Kreis. χ ≥ k: k-Clique oder |V|/α. ω ≤ 2: keine Dreiecke.",
  "Kein Hamiltonkreis: Annahme, dann Struktur ausnutzen (Grad 2 im Kreis, Speichen gerade oft, kurze Kreise verboten) und Fallunterscheidung bis zum Widerspruch.",
  "Zum Schluss beide Schranken zusammenfügen: „Also χ(G) = k.“"]}
],
k2: [
 {ref: "Satz 2.3–2.5, Lemma 2.8–2.9, Satz 2.11", title: "Abzählbarkeit zeigen", steps: [
  "Ziel: eine Surjektion ℕ → M (oder eine Injektion M → ℕ) angeben.",
  "ℤ: 0, 1, −1, 2, −2, …  ℚ bzw. ℕ×ℕ: Cantor-Diagonalen durchlaufen (Summe i+j = 0, 1, 2, …).",
  "Abzählbare Vereinigung abzählbarer Mengen: Element j der Menge i an Position (i, j) ⇒ wieder ℕ×ℕ.",
  "Σ*: nach Länge, dann lexikographisch aufzählen (je Länge endlich viele Wörter).",
  "Turingmaschinen: Gödelnummer ⟨M⟩ ∈ Σ*, also höchstens so viele wie Σ* ⇒ abzählbar."]},
 {ref: "Satz 2.6, Lemma 2.13, Satz 2.14", title: "Überabzählbarkeit per Diagonalisierung", steps: [
  "Annahme: Die Menge ist abzählbar, also aufzählbar als a₁, a₂, a₃, … (unendliche 0-1-Folgen, Dezimalbrüche, Sprachen).",
  "Diagonalobjekt d bauen: an Stelle i genau anders als aᵢ (z.B. dᵢ = 1 − aᵢ(i)); bei Dezimalzahlen Ziffern 0/9 vermeiden.",
  "d steht in der Liste, etwa d = a_k – aber d unterscheidet sich von a_k an Stelle k. Widerspruch.",
  "Sprachen ⊆ Σ* ↔ 0-1-Folgen (charakteristische Funktion) ⇒ überabzählbar viele Sprachen.",
  "Satz 2.15: überabzählbar viele Sprachen, aber nur abzählbar viele TMs ⇒ es gibt nicht entscheidbare Sprachen."]},
 {ref: "Satz 2.17", title: "Halteproblem unentscheidbar (Diagonalmaschine)", steps: [
  "Annahme: Eine TM M_H entscheidet H.",
  "Baue D: Eingabe ⟨M⟩; frage M_H, ob M auf ⟨M⟩ hält. Falls ja: Endlosschleife, falls nein: halte.",
  "Setze D auf sich selbst an: D hält auf ⟨D⟩ ⇔ M_H sagt „D hält nicht auf ⟨D⟩“ ⇔ D hält nicht auf ⟨D⟩.",
  "Widerspruch ⇒ H unentscheidbar. (H ist aber r.a. per universeller TM, Satz 2.18.)"]},
 {ref: "Prop. 2.21 · Satz 2.25 · Blatt 6", title: "Unentscheidbarkeit per Reduktion", steps: [
  "Richtung festlegen: bekannt unentscheidbares Problem (H, H_ε) ≤ neues Problem L.",
  "Totale, berechenbare Abbildung ⟨M⟩w ↦ ⟨M′⟩ angeben – M′ als kleines Programm beschreiben (Eingabe löschen, w schreiben, M simulieren, danach …).",
  "Begründen, dass die Konstruktion endlich und berechenbar ist (feste Umbauregel).",
  "Korrektheit in beiden Richtungen: M hält auf w ⇒ ⟨M′⟩ ∈ L; M hält nicht ⇒ ⟨M′⟩ ∉ L.",
  "Schluss: Wäre L entscheidbar, wäre auch H entscheidbar (Entscheider für L ∘ Reduktion). Widerspruch."]},
 {ref: "Satz 2.26 (Rice)", title: "Beweis des Satzes von Rice", steps: [
  "Gegeben ∅ ≠ S ≠ R (nicht-triviale Funktionsklasse). O.B.d.A. liegt die überall undefinierte Funktion u nicht in S (sonst S durch das Komplement ersetzen – Entscheidbarkeit überträgt sich).",
  "Wähle g ∈ S, berechnet von einer TM M_g.",
  "Reduktion H_ε ≤ L(S): ⟨M⟩ ↦ ⟨M′⟩, M′ simuliert zuerst M auf ε und rechnet danach M_g auf der eigentlichen Eingabe.",
  "M hält auf ε ⇒ M′ berechnet g ∈ S. M hält nicht ⇒ M′ berechnet u ∉ S.",
  "Also ist L(S) unentscheidbar."]},
 {ref: "Blatt 5.3, 7.2 · Kor. 2.19", title: "Nicht rekursiv aufzählbar zeigen", steps: [
  "Werkzeug: L entscheidbar ⇔ L und L̄ r.a. (abwechselnd je einen Schritt simulieren).",
  "Zeige: L̄ ist r.a. (Simulation, Dovetailing über Wörter und Schrittzahlen).",
  "Zeige: L ist unentscheidbar (Reduktion oder Rice).",
  "Schluss: Wäre L r.a., wären L und L̄ r.a. ⇒ L entscheidbar. Widerspruch.",
  "Alternativ: H̄ ≤ L (bzw. H̄_ε ≤ L) mit totaler Reduktion ⇒ L nicht r.a."]},
 {ref: "Satz 2.18 · Blatt 7.1, 7.4", title: "Semi-Entscheidbarkeit zeigen (Dovetailing)", steps: [
  "Maschine angeben, die genau auf Ja-Instanzen akzeptiert; auf Nein-Instanzen darf sie endlos laufen.",
  "Muss man mehrere Kandidaten prüfen (Zerlegungen, Eingaben, Zertifikate), nie einen komplett simulieren – er könnte nie halten.",
  "Stattdessen: Für n = 1, 2, 3, …: alle Kandidaten der Größe ≤ n je n Schritte simulieren.",
  "Korrektheit: Gibt es einen Erfolg nach t Schritten bei Kandidat der Größe ℓ, wird er spätestens bei n = max(t, ℓ) gefunden."]}
],
k3: [
 {ref: "Prop. 3.2 · Lemma 3.7 · Satz 3.8", title: "|f| über jeden Schnitt und schwache Dualität", steps: [
  "Flusserhaltung für alle v ∈ S ∖ {s} aufschreiben: Nettofluss ∂f(v) = 0.",
  "Über alle v ∈ S summieren: Kanten innerhalb von S heben sich auf (einmal +, einmal −).",
  "Übrig bleibt: |f| = ∂f(s) = f(S → T) − f(T → S).",
  "Abschätzen: f(S → T) ≤ c(S, T) und f(T → S) ≥ 0 ⇒ |f| ≤ c(S, T) für jeden Fluss und jeden Schnitt.",
  "Mit S = V ∖ {t} folgt auch ∂f(s) = −∂f(t)."]},
 {ref: "Lemma 3.12", title: "Augmentieren liefert wieder einen Fluss", steps: [
  "Augmentierender Pfad P, ε_P = Minimum der Restkapazitäten auf P.",
  "Vorwärtskante: f + ε_P ≤ c, weil ε_P ≤ c − f. Rückwärtskante: f − ε_P ≥ 0, weil ε_P ≤ f.",
  "Flusserhaltung für innere Knoten von P: vier Fälle (rein vorwärts/rückwärts, raus vorwärts/rückwärts) – Zu- und Abfluss ändern sich jeweils um dasselbe.",
  "An s: die erste Kante erhöht den Nettoabfluss um ε_P ⇒ |f′| = |f| + ε_P."]},
 {ref: "Satz 3.17", title: "Max-Flow-Min-Cut (Ringschluss)", steps: [
  "Drei Aussagen: (i) f ist maximal, (ii) G_f hat keinen s-t-Pfad, (iii) |f| = c(S, T) für einen Schnitt.",
  "(i) ⇒ (ii): Gäbe es einen augmentierenden Pfad, ließe sich f mit Lemma 3.12 vergrößern.",
  "(ii) ⇒ (iii): S = in G_f von s erreichbare Knoten, t ∉ S. Jede Kante S → T ist voll, jede T → S leer (sonst wäre ihr Endpunkt erreichbar) ⇒ mit Lemma 3.7 |f| = c(S, T).",
  "(iii) ⇒ (i): Schwache Dualität: kein Fluss ist größer als c(S, T) = |f|.",
  "Daraus: max |f| = min c(S, T); der Schnitt aus (ii) ist minimal."]},
 {ref: "Prop. 3.4, 3.16 · Kor. 3.18", title: "Existenz, Terminierung, Ganzzahligkeit", steps: [
  "Existenz (3.4): Die Menge der Flüsse ist kompakt (abgeschlossen, beschränkt), |f| stetig ⇒ Maximum existiert.",
  "Terminierung bei ganzzahligen Kapazitäten: jeder Schritt erhöht |f| um ≥ 1, |f| ≤ c(δ(s)) ⇒ höchstens c(δ(s)) Schritte.",
  "Rationale Kapazitäten: mit dem Hauptnenner multiplizieren ⇒ ganzzahliger Fall.",
  "Ganzzahligkeit (3.18): Alle Restkapazitäten bleiben ganzzahlig ⇒ ε_P ganzzahlig ⇒ der gefundene Max-Fluss ist ganzzahlig.",
  "Achtung: Bei irrationalen Kapazitäten muss Ford-Fulkerson nicht terminieren."]},
 {ref: "Lemma 3.20 · Satz 3.21", title: "Edmonds-Karp in O(n·m²)", steps: [
  "d_f(v) = Länge eines kürzesten s-v-Pfades in G_f (BFS).",
  "Lemma: Beim Augmentieren entlang kürzester Pfade fällt d_f(v) nie (neue Rückkanten gehen von Ebene i+1 nach i und verkürzen nichts).",
  "Kritische Kante (u,v) (die mit Rest ε_P) verschwindet. Taucht sie wieder auf, muss (v,u) benutzt worden sein ⇒ d(u) ist um ≥ 2 gestiegen.",
  "d(u) ≤ n ⇒ jede Kante ist höchstens n/2-mal kritisch ⇒ höchstens O(n·m) Augmentierungen.",
  "Jede Augmentierung (BFS) kostet O(m) ⇒ O(n·m²)."]},
 {ref: "Prop. 3.23, 3.24", title: "Flusszerlegung in Pfade (und Kreise)", steps: [
  "Kreise entfernen: Gibt es einen gerichteten Kreis mit positivem Fluss, ziehe sein Minimum überall ab – |f| bleibt gleich, eine Kante wird 0.",
  "Kreisfreien Fluss zerlegen: Von s aus nur Kanten mit f > 0 folgen; wegen Flusserhaltung und Kreisfreiheit endet man in t.",
  "Ziehe das Minimum δ des Pfades ab ⇒ Fluss mit Wert |f| − δ und einer Null-Kante mehr.",
  "Induktion über die Anzahl der Kanten mit f > 0 ⇒ höchstens m Pfade.",
  "Bei ganzzahligem f und c = 1: die Pfade sind kantendisjunkt (wichtig für Menger)."]},
 {ref: "Satz 3.26 (Menger) · Blatt 8.4, 9.1", title: "Menger und Anwendungen", steps: [
  "Kanten mit Kapazität 1 versehen, s und t festlegen.",
  "k kantendisjunkte Pfade ⇒ Fluss vom Wert k ⇒ Max-Fluss ≥ k.",
  "Ganzzahliger Max-Fluss vom Wert k ⇒ Flusszerlegung liefert k kantendisjunkte Pfade.",
  "Min-Cut = minimale Anzahl Kanten, deren Entfernen s und t trennt ⇒ max. Anzahl disjunkter Pfade = min. trennende Kantenmenge.",
  "Für Knotendisjunktheit: jeden Knoten v in v_in → v_out mit Kapazität 1 aufspalten."]}
],
k4: [
 {ref: "Satz 4.4–4.7 (Farkas)", title: "Farkas-Lemma anwenden", steps: [
  "Passende Variante wählen: Ax = b, x ≥ 0 (I) · Ax ≤ b (II) · Ax ≤ b, x ≥ 0 (III).",
  "„Nicht beide zugleich“ ist immer der leichte Teil: Gleichung mit yᵀ multiplizieren und Vorzeichen vergleichen, z.B. 0 ≤ yᵀAx = yᵀb < 0.",
  "„Eine von beiden gilt“: genau das liefert das Lemma (geometrisch: b liegt im Kegel der Spalten oder eine Hyperebene trennt).",
  "Varianten auseinander herleiten: Ungleichungen mit Schlupfvariablen zu Gleichungen machen, freie Variablen als x⁺ − x⁻ schreiben.",
  "In Beweisen: Unlösbarkeit des einen Systems ⇒ Existenz eines Zertifikats y für das andere."]},
 {ref: "Satz 4.9 · Satz 4.11", title: "LP-Formen umrechnen, Dual des Duals", steps: [
  "min cᵀx ⇔ max −cᵀx. Gleichung = zwei Ungleichungen. ≥-Zeile mit −1 multiplizieren. Freie Variable x = x⁺ − x⁻.",
  "Dual des Duals: min bᵀy, Aᵀy ≥ c, y ≥ 0 umschreiben zu max −bᵀy, −Aᵀy ≤ −c, y ≥ 0.",
  "Davon das Dual bilden: min −cᵀx, (−Aᵀ)ᵀx ≥ −b, x ≥ 0.",
  "Vorzeichen zurückdrehen: max cᵀx, Ax ≤ b, x ≥ 0 – das Primal."]},
 {ref: "Satz 4.12 · Kor. 4.13", title: "Schwache Dualität", steps: [
  "x zulässig für (P): Ax ≤ b, x ≥ 0. y zulässig für (D): Aᵀy ≥ c, y ≥ 0.",
  "Kette: cᵀx ≤ (Aᵀy)ᵀx = yᵀAx ≤ yᵀb.",
  "Erste Ungleichung braucht x ≥ 0, zweite braucht y ≥ 0 – genau begründen!",
  "Folgerung 4.13: Gilt cᵀx = bᵀy, sind beide optimal (keine Lösung kann die Schranke überschreiten).",
  "Folgerung: (P) unbeschränkt ⇒ (D) unzulässig, und umgekehrt."]},
 {ref: "Satz 4.15", title: "Starke Dualität", steps: [
  "Voraussetzung: (P) und (D) zulässig. Schwach: max ≤ min.",
  "Zu zeigen: Es gibt x, y mit cᵀx ≥ bᵀy. Ein System aufschreiben: Ax ≤ b, −Aᵀy ≤ −c, −cᵀx + bᵀy ≤ 0, x, y ≥ 0.",
  "Angenommen unlösbar ⇒ Farkas III liefert Multiplikatoren (u, v, λ) ≥ 0.",
  "Fall λ > 0: führt direkt zum Widerspruch mit der schwachen Dualität. Fall λ = 0: widerspricht der Zulässigkeit von (P) bzw. (D).",
  "Also lösbar ⇒ cᵀx = bᵀy ⇒ beide optimal mit gleichem Wert."]},
 {ref: "Satz 4.16 · Kor. 4.17 · Lemma 4.20", title: "Komplementärer Schlupf anwenden", steps: [
  "Aus der Kette der schwachen Dualität: x, y optimal ⇔ beide Ungleichungen sind Gleichungen.",
  "Da alle Summanden ≥ 0: xⱼ > 0 ⇒ (Aᵀy)ⱼ = cⱼ und yᵢ > 0 ⇒ (Ax)ᵢ = bᵢ.",
  "Rechenrezept: x* einsetzen, lockere Zeilen (Ax)ᵢ < bᵢ ⇒ yᵢ = 0.",
  "Für jedes xⱼ* > 0 die duale Zeile als Gleichung nehmen, Gleichungssystem lösen.",
  "Kontrolle: y ≥ 0, alle dualen Zeilen erfüllt, bᵀy = cᵀx* ⇒ beide optimal."]},
 {ref: "Kor. 4.14 · Blatt 10.3", title: "ν ≤ τ über LP-Dualität", steps: [
  "Matching als ILP: max Σ x_e, Σ_{e ∋ v} x_e ≤ 1, x ∈ {0,1}.",
  "Relaxierung x ≥ 0; ihr Dual: min Σ y_v, y_u + y_v ≥ 1 für jede Kante, y ≥ 0 – die Relaxierung von Vertex Cover.",
  "Kette: ν ≤ ν* = τ* ≤ τ (Relaxierung vergrößert bzw. verkleinert, starke Dualität in der Mitte).",
  "Gleiches Muster für jedes Paar „Packen vs. Überdecken“."]},
 {ref: "Satz 4.21–4.24 · Blatt 9.2, 9.3", title: "Polyeder, Konvexität, Ecken", steps: [
  "Polyeder zeigen: als endlichen Durchschnitt von Halbräumen aᵀx ≤ β schreiben (Beträge in Vorzeichenkombinationen auflösen).",
  "Konvex zeigen: λx + (1 − λ)y in jede Ungleichung einsetzen. Nicht konvex: zwei Punkte, deren Mittelpunkt fehlt.",
  "Ecke zeigen: Punkt mit n linear unabhängigen aktiven Ungleichungen (bzw. keine echte Konvexkombination).",
  "Optimum in einer Ecke (4.24): Polyeder ohne Gerade, beschränktes Optimum ⇒ eine optimale Ecke existiert.",
  "Mehrere Optima ⇒ die ganze Strecke ist optimal ⇒ unendlich viele."]}
],
k5: [
 {ref: "Prop. 5.1", title: "Optimierungsproblem ist NP-schwer", steps: [
  "Entscheidungsvariante formulieren: „Gibt es eine Lösung mit Wert ≤ k (MIN) bzw. ≥ k (MAX)?“",
  "Diese ist NP-vollständig (bekannt oder per Reduktion).",
  "Ein Polynomialzeit-Algorithmus für das Optimum entscheidet die Variante (Wert mit k vergleichen) ⇒ P = NP.",
  "Also: Optimierung NP-schwer ⇒ man sucht Approximationen."]},
 {ref: "Satz 5.3", title: "Tree-TSP ist eine 2-Approximation", steps: [
  "Untere Schranke: Optimale Tour minus eine Kante ist ein Spannbaum ⇒ c(MST) ≤ OPT.",
  "MST verdoppeln ⇒ Eulergraph, Eulertour mit Kosten 2·c(MST).",
  "Short-Cuts: schon besuchte Knoten überspringen; wegen Dreiecksungleichung wird nichts teurer.",
  "Ergebnis: Hamiltonkreis mit Kosten ≤ 2·c(MST) ≤ 2·OPT; Laufzeit polynomiell.",
  "Ohne Dreiecksungleichung bricht der Short-Cut-Schritt zusammen (allgemeines TSP: gar keine konstante Güte)."]},
 {ref: "Lemma 5.7 · Satz 5.8", title: "Steinerbaum: KMB mit Güte 2(1 − 1/b)", steps: [
  "Algorithmus: Distanzgraph auf den b Terminalen, MST darin, Kanten durch kürzeste Wege ersetzen, Kreise und überflüssige Blätter entfernen.",
  "Optimalen Steinerbaum verdoppeln ⇒ Eulertour der Länge 2·OPT, die alle Terminale besucht.",
  "Short-Cut auf die Terminale ⇒ Kreis im Distanzgraphen mit Länge ≤ 2·OPT und b Kanten.",
  "Teuerste der b Kanten weglassen (≥ Durchschnitt) ⇒ Spannbaum mit Länge ≤ (1 − 1/b)·2·OPT ⇒ MST ist höchstens so lang.",
  "Rückübersetzung in G vergrößert nichts ⇒ Güte 2(1 − 1/b)."]},
 {ref: "Kapitel 5 · Blatt 10", title: "ν ≤ τ ≤ 2ν und VC über maximales Matching", steps: [
  "ν ≤ τ: Die Kanten eines Matchings sind disjunkt, jede braucht einen eigenen Überdeckungsknoten.",
  "τ ≤ 2ν: Endpunkte eines inklusionsmaximalen Matchings M überdecken alle Kanten (sonst ließe sich M erweitern), das sind 2|M| ≤ 2ν Knoten.",
  "Algorithmus: greedy maximales Matching, beide Endpunkte nehmen ⇒ 2-Approximation für Vertex Cover.",
  "Scharf: K₂ₖ₊₁ bzw. perfekte Matchings zeigen, dass der Faktor 2 erreicht werden kann."]},
 {ref: "Kapitel 5", title: "VC-Approximation per LP-Rundung", steps: [
  "ILP: min Σ y_v, y_u + y_v ≥ 1, y ∈ {0,1}. Relaxierung y ∈ [0,1] in Polynomialzeit lösen ⇒ τ* ≤ τ.",
  "Rundung T = {v : y_v ≥ ½}.",
  "Zulässig: Für jede Kante ist y_u + y_v ≥ 1, also mindestens einer ≥ ½.",
  "Kosten: |T| ≤ Σ 2y_v = 2τ* ≤ 2τ ⇒ Güte 2."]},
 {ref: "Hall · König", title: "Satz von Hall (und König)", steps: [
  "Aussage: Bipartit (A, B) hat ein A-überdeckendes Matching ⇔ |N(X)| ≥ |X| für alle X ⊆ A.",
  "„⇒“: Das Matching bildet X injektiv in N(X) ab.",
  "„⇐“ per König: Angenommen ν < |A|. Dann gibt es ein Vertex Cover C mit |C| < |A|. Setze X = A ∖ C.",
  "Alle Nachbarn von X liegen in C ∩ B ⇒ |N(X)| ≤ |C ∩ B| = |C| − |C ∩ A| < |A| − |C ∩ A| = |X|. Widerspruch zur Hall-Bedingung.",
  "Widerlegen in Aufgaben: ein X mit |N(X)| < |X| angeben."]},
 {ref: "Cheat-Sheet · Kapitel 5", title: "ν₂ ≤ 2τ und ν ≤ ν₂", steps: [
  "ν ≤ ν₂: Jedes Matching ist ein 2-Matching.",
  "ν₂ ≤ 2τ: Sei C ein Vertex Cover. Jede Kante des 2-Matchings hat einen Endpunkt in C.",
  "Jeder Knoten aus C ist in höchstens 2 Kanten des 2-Matchings ⇒ |M₂| ≤ 2|C| = 2τ.",
  "Analog allgemein: ν_k ≤ k·τ."]},
 {ref: "Kapitel 5", title: "Allgemeines TSP ist nicht approximierbar", steps: [
  "Annahme: c-Approximation A für TSP ohne Dreiecksungleichung.",
  "Reduktion von HK: Kante in G ↦ Gewicht 1, Nicht-Kante ↦ Gewicht c·n + 1.",
  "G hat Hamiltonkreis ⇒ OPT = n ⇒ A liefert ≤ c·n, also nur Kanten aus G.",
  "G hat keinen ⇒ jede Tour benutzt eine schwere Kante ⇒ Kosten > c·n.",
  "A entscheidet also HK in Polynomialzeit ⇒ P = NP."]}
],
k6: [
 {ref: "Sortieren", title: "Untere Schranke Ω(n log n) für Vergleichssortierer", steps: [
  "Vergleichsbaum: innere Knoten = Vergleiche, Blätter = Ausgaben.",
  "Korrekt sortieren ⇒ jede der n! Permutationen braucht ein eigenes Blatt.",
  "Binärbaum der Höhe h hat ≤ 2ʰ Blätter ⇒ h ≥ log₂(n!).",
  "log₂(n!) ≥ log₂((n/2)^(n/2)) = (n/2)·log₂(n/2) = Ω(n log n).",
  "Worst-Case-Vergleiche = Höhe ⇒ Ω(n log n)."]},
 {ref: "Merge Sort · Quicksort", title: "Rekursionsgleichung lösen", steps: [
  "Gleichung aufstellen, z.B. T(n) = 2T(n/2) + (n − 1) (Merge) oder T(n) = T(n − 1) + (n − 1) (Quicksort, schlechtester Pivot).",
  "Abwickeln/Rekursionsbaum: je Ebene Kosten summieren, Anzahl Ebenen bestimmen (log₂ n bzw. n).",
  "Ergebnis: Merge Θ(n log n); Quicksort worst Σ(n − i) = n(n − 1)/2 = Θ(n²).",
  "Per Induktion bestätigen, wenn ein exaktes Ergebnis verlangt ist."]},
 {ref: "Random Quicksort", title: "Erwartete Vergleiche von Quicksort", steps: [
  "Sortierte Ordnung z₁ < … < z_n. Indikator X_ij = 1 ⇔ zᵢ und zⱼ werden verglichen.",
  "zᵢ, zⱼ werden genau dann verglichen, wenn einer von beiden als erstes Pivot aus {zᵢ, …, zⱼ} gewählt wird ⇒ P = 2/(j − i + 1).",
  "E[Vergleiche] = Σ_{i<j} 2/(j − i + 1) ≤ 2n·H_n.",
  "H_n = Θ(log n) ⇒ erwartet Θ(n log n)."]},
 {ref: "Insertion · Bubble · Selection", title: "Korrektheit per Schleifeninvariante", steps: [
  "Invariante formulieren, z.B. „nach Runde i sind die ersten i Elemente sortiert“ (Insertion) bzw. „die i größten stehen am Ende“ (Bubble).",
  "Initialisierung: gilt vor der ersten Runde (trivial).",
  "Erhaltung: zeigen, dass eine Runde die Invariante von i auf i + 1 bringt.",
  "Terminierung: nach n Runden besagt die Invariante „alles sortiert“.",
  "Laufzeit gleich mitnehmen: Insertion = n + #Inversionen."]}
]
};
