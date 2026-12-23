// Spickzettel: 2 Seiten DIN A4 quer, je 4 Spalten. Seite 1: Kap. 1–3 · Seite 2: Kap. 4–6 + Klausur-Überblick
window.CHEAT = [
`<h3 class="c1">1 · Komplexität</h3>
<p><b>Entscheidungsproblem</b> = Sprache L ⊆ Σ*. Laufzeit = #Schritte der (D)TM, gemessen in der <b>Eingabelänge</b> (Zahl n hat Länge Θ(log n) ⇒ √n-Primtest ist exponentiell!).</p>
<p><b>P</b>: von DTM in Zeit O(n^k) entscheidbar. <b>NP</b>: ∃ Polynom p, Verifizierer V (poly. Zeit): x ∈ L ⇔ ∃y, |y| ≤ p(|x|): V(x,y) akzeptiert. ⇔ NTM in poly. Zeit. P ⊆ NP.</p>
<p><b>L₁ ≤ₚ L₂</b>: f in poly. Zeit berechenbar, ∀x: x ∈ L₁ ⇔ f(x) ∈ L₂. Transitiv. L₂ ∈ P ⇒ L₁ ∈ P; L₁ NP-schwer ⇒ L₂ NP-schwer.</p>
<p><b>NP-schwer</b>: ∀L' ∈ NP: L' ≤ₚ L. <b>NP-vollständig</b>: NP-schwer + ∈ NP. Ein NPC-Problem in P ⇒ P = NP.</p>
<p><b>Cook–Levin</b>: SAT ist NP-vollständig.</p>
<p><b>Landau</b>: f ∈ O(g) ⇔ ∃c, n₀ ∀n ≥ n₀: f(n) ≤ c·g(n); Ω analog ≥; Θ = O ∩ Ω. Graph als Eingabe: Länge poly. in |V| + |E|.</p>
<p class="sm"><b>Probleme</b>: SAT (KNF erfüllbar?) · 3-SAT (≤ 3 Literale/Klausel) · CLIQUE (G,k): ω(G) ≥ k · IS: α(G) ≥ k · VC: τ(G) ≤ k · HK/HP: Hamiltonkreis/-pfad · TSP (G,c,k): Tour mit Kosten ≤ k · k-COLOR: χ(G) ≤ k · SET COVER (S₁…S<sub>ℓ</sub>,k): ≤ k Mengen überdecken ⋃Sᵢ · DOM. SET: D mit N[D] = V, |D| ≤ k.</p>
<p class="box"><b>NPC-Probleme</b> (Ketten): SAT → 3-SAT → CLIQUE ↔ IS ↔ VC → SET COVER, DOM. SET · 3-SAT → 3-COLOR (k-COLOR, k ≥ 3) · VC → HK → HP, HK → TSP · Steinerbaum. <b>In P:</b> 2-SAT, 2-COLOR (bipartit), PRIME, Matching, Max-Flow, LP.</p>
<p><b>IS ↔ VC</b>: S unabhängig ⇔ V∖S Vertex Cover ⇒ α(G) + τ(G) = |V|; (G,k) ↦ (G,|V|−k). <b>CLIQUE ↔ IS</b>: Komplementgraph Ḡ, ω(G) = α(Ḡ).</p>
<p><b>coNP</b> = {Σ*∖L : L ∈ NP}. L NPC ⇒ L̄ coNP-vollständig (dieselbe Reduktion f: x ∈ B̄ ⇔ f(x) ∈ L ⇒ x ∈ B ⇔ f(x) ∈ L̄). <b>P = coP</b>: akzept./verwerf. Zustände tauschen (DTM hält immer). NP ≠ coNP ⇒ P ≠ NP.</p>
<p><b>Graphzahlen</b>: ω ≤ χ (Clique braucht |K| Farben) · χ ≥ |V|/α (Farbklassen unabhängig) · χ ≤ Δ+1 (Greedy) · ν ≤ τ ≤ 2ν.</p>
<p class="sm"><b>Einordnung</b>: P ⊆ NP ⊆ EXP, P ≠ EXP (Zeithierarchie). Jede Sprache in NP ist entscheidbar; H ist NP-schwer (jedes L ∈ NP reduziert darauf), aber nicht in NP. <b>Pseudopolynomiell</b>: poly. im Zahlenwert, nicht in der Bitlänge (Rucksack-DP); stark NP-schwer ⇒ kein pseudopoly. Alg. (außer P = NP).</p>
<div class="rec"><b>Schema L ∈ NP</b> ① Zertifikat (Färbung, Knotenmenge, Indexmenge I …) ② Länge poly. ③ V prüft: Format, Größe ≤ k, jede Bedingung ④ Laufzeit poly. ⑤ „x ∈ L ⇔ ∃ Zert., das V akzeptiert“.</div>
<div class="rec"><b>Schema L NP-schwer</b> ① Bekanntes NPC L' wählen ② f: Instanz L' → Instanz L genau angeben (neue Knoten/Elemente, neues k) ③ poly. Zeit ④ „⇒“ Lösung x ↦ Lösung f(x) ⑤ „⇐“ Lösung f(x) ↦ Lösung x (meist die Punkte!) ⑥ L' ≤ₚ L ⇒ L NP-schwer. <i>Richtung: VOM Bekannten AUF das Neue!</i></div>
<p><b>Tricks</b>: Knoten/Elemente anhängen (SET COVER ≤ₚ SMALL-SC: 4 neue Elemente in 2 Mengen, k+2) · universeller Knoten (alle Kanten) · Kopie/Komplementgraph · k anpassen.</p>
<p class="sm"><b>Standardreduktionen</b>: <b>3-SAT → IS</b>: je Klausel ein Dreieck (Literale), Kanten zwischen x und x̄, k = #Klauseln · <b>VC → SET COVER</b>: U = E, S_v = inzidente Kanten von v, gleiches k · <b>HK → HP</b>: Knoten v verdoppeln (v′ mit gleichen Nachbarn), Pendel s–v, t–v′ · <b>HK → TSP</b>: Kosten 1 für Kanten, 2 sonst, k = |V| · <b>CLIQUE → IS</b>: Ḡ, gleiches k · <b>IS → VC</b>: k ↦ |V| − k.</p>
<p><b>Fehlerhafte Reduktion</b>: f nicht poly. (löst das Problem schon) oder Äquivalenz falsch; f(G,k) = K₂/K₃ je nach ω(G) ≥ k wäre nur bei P = NP poly.</p>

<h3 class="c2">2 · Entscheidbarkeit</h3>
<p><b>TM</b> M = (Q, Σ, Γ, δ, q₀, F), δ: Q × Γ → Q × Γ × {L, R, N}. M berechnet die <b>partielle</b> Funktion f<sub>M</sub> (undefiniert, wenn M nicht hält); <b>total</b> = überall definiert.</p>
<p><b>Church-These</b>: intuitiv berechenbar = TM-berechenbar. <b>Gödelnummer</b> ⟨M⟩ ∈ {0,1}*; <b>universelle TM</b> U simuliert M auf w.</p>
<p><b>Entscheidbar</b> (rekursiv): TM hält auf allen Eingaben, akzeptiert genau L. <b>Semi-entscheidbar</b> (rek. aufzählbar): TM akzeptiert genau L (hält sonst evtl. nie).</p>
<p class="box"><b>L entscheidbar ⇔ L und L̄ semi-entscheidbar.</b> Entscheidbare Sprachen abgeschlossen unter ∪, ∩, Komplement.</p>
<p><b>Diagonalsprache</b> D = {⟨M⟩ : M akzeptiert ⟨M⟩ nicht} – nicht semi-entscheidbar (Cantor). Es gibt überabzählbar viele Funktionen, aber nur abzählbar viele TMs.</p>
<p><b>H</b> = {⟨M⟩w : M hält auf w}, <b>H<sub>ε</sub></b> = {⟨M⟩ : M hält auf ε}, <b>H<sub>T</sub></b> = {⟨M⟩ : M hält auf allen w}. H, H<sub>ε</sub>: semi, nicht entscheidbar. H̄, H̄<sub>ε</sub>: nicht semi. H<sub>T</sub>, H̄<sub>T</sub>: nicht semi.</p>
<p><b>H unentscheidbar</b> (Diagonalisierung): Angenommen M<sub>H</sub> entscheidet H. M<sub>D</sub> auf ⟨M⟩: akzeptiert M<sub>H</sub> ⟨M⟩⟨M⟩ ⇒ Endlosschleife, sonst halten. M<sub>D</sub> auf ⟨M<sub>D</sub>⟩ hält ⇔ M<sub>D</sub> hält nicht ↯. <b>H ≤ H<sub>ε</sub></b>: ⟨M⟩w ↦ ⟨M<sub>w</sub>⟩ (schreibt w, simuliert M).</p>
<p><b>L₁ ≤ L₂</b>: f total berechenbar, x ∈ L₁ ⇔ f(x) ∈ L₂ (⇔ x ∈ L̄₁ ⇔ f(x) ∈ L̄₂). <b>Nach links</b> wandern: entscheidbar, semi. <b>Nach rechts</b>: unentscheidbar, nicht semi.</p>
<p class="box"><b>Satz von Rice</b>: R = Menge der berechenbaren (partiellen) Funktionen, ∅ ≠ S ⊊ R ⇒ L(S) = {⟨M⟩ : M berechnet f ∈ S} unentscheidbar. Nur für Eigenschaften der <b>Funktion</b>, nicht der Maschine (Zustandsanzahl, Laufzeit ≠ Rice!).</p>
<div class="rec"><b>Rice-Schema</b> ① S = {f ∈ R : f auf … definiert} (Halten auf w ⇔ f(w) definiert) ② ⟨M⟩ ∈ L ⇔ f<sub>M</sub> ∈ S ③ S ≠ ∅: Beispiel (konstante 1, oder u = überall undef.) ④ S ≠ R: Gegenbeispiel ⑤ Rice ⇒ unentscheidbar.</div>
<div class="rec"><b>Band-Lösch-Trick</b> (H<sub>ε</sub> ≤ …): M' löscht Eingabe, simuliert M auf ε ⇒ M' hält überall ⇔ M hält auf ε ⇔ M' hält irgendwo. <b>Schrittzähler</b> (H̄<sub>ε</sub> ≤ …): M' simuliert |w| Schritte von M auf ε; hält M darin ⇒ M' läuft endlos, sonst hält M' ⇒ M hält nie ⇔ M' hält überall.</div>
<table class="t"><tr><th>bekannt</th><th>Folgerung für A</th></tr>
<tr><td>A ≤ PRIME (entsch.)</td><td>entsch. J, semi J, unent. N</td></tr>
<tr><td>A ≤ H, A ≤ H<sub>ε</sub></td><td>semi J</td></tr>
<tr><td>A ≤ H̄<sub>ε</sub></td><td>Ā semi; mit A semi ⇒ A entsch.!</td></tr>
<tr><td>H ≤ A, H<sub>ε</sub> ≤ A</td><td>unent. J, entsch. N</td></tr>
<tr><td>H̄<sub>ε</sub> ≤ A, H̄ ≤ A</td><td>semi N</td></tr>
<tr><td>Ā ≤ H, H ≤ A</td><td>A nicht semi (sonst entsch.)</td></tr>
<tr><td>PRIME ≤ A, A ≤ H̄</td><td>– (nichts ableitbar)</td></tr></table>
<p><b>Nicht total ⇒ nicht berechenbar?</b> Falsch (u ist berechenbar). <b>r.a. ⇒ entscheidbar?</b> Falsch (H). <b>L ∈ NP ⇒ entscheidbar</b>: alle Zertifikate ≤ p(n) durchprobieren.</p>
<p class="sm"><b>Rice-Beispiele</b> (unentscheidbar): „hält auf ε“, „hält auf ≤ 5 Wörtern“, „berechnet konstante Funktion“, „f_M total“, „hält nur auf Wörtern ungerader Länge“. <b>Kein Rice</b>: „M hat ≤ 5 Zustände“ (entscheidbar: ⟨M⟩ lesen), „M macht auf ε ≤ 100 Schritte“ (simulieren). <b>Abschluss</b>: semi-entscheidbar unter ∪, ∩, nicht unter Komplement.</p>

<h3 class="c3">3 · Flüsse</h3>
<p><b>Netzwerk</b> (G, s, t, c), c: E → ℝ≥0. <b>Fluss</b> f: 0 ≤ f(e) ≤ c(e) (Kapazität), Zufluss = Abfluss ∀v ≠ s,t (Erhaltung). |f| = Abfluss(s) − Zufluss(s).</p>
<p><b>Schnitt</b> δ(S), s ∈ S, t ∈ T = V∖S: c(S) = Σ c(u,v) mit u ∈ S, v ∈ T (<b>nur S→T!</b>). |f| = f(S→T) − f(T→S) ≤ c(S).</p>
<p><b>Residualgraph</b> G<sub>f</sub>: (u,v) mit Rest c − f &gt; 0 und Rückkante (v,u) mit f &gt; 0. <b>Augmentierender Pfad</b> = s-t-Pfad in G<sub>f</sub>, Engpass = min. Rest.</p>
<p class="box"><b>Max-Flow-Min-Cut</b>: max |f| = min c(S). f maximal ⇔ kein augm. Pfad ⇔ ∃ Schnitt mit c(S) = |f|. S = in G<sub>f</sub> von s erreichbare Knoten.</p>
<p><b>Ford-Fulkerson</b>: augmentieren solange möglich. Ganzzahlige c ⇒ ganzzahliger Max-Fluss (<b>Ganzzahligkeit</b>), ≤ |f*| Runden (nicht poly.). <b>Edmonds-Karp</b>: kürzester augm. Pfad (BFS) ⇒ O(|V||E|) Runden, <b>O(|V||E|²)</b>.</p>
<p class="sm"><b>FF kann langsam sein</b>: 4 Kanten mit M und Mittelkante 1 ⇒ 2M Runden bei schlechter Pfadwahl; irrationale c ⇒ evtl. kein Abbruch. Edmonds-Karp: Abstand d(s,v) in G_f wächst monoton, jede Kante höchstens |V|/2 mal Engpass.</p>
<p><b>Kleinster/größter Min-Schnitt</b>: S<sub>min</sub> = von s in G<sub>f</sub> erreichbar; S<sub>max</sub> = V ∖ {v : t von v in G<sub>f</sub> erreichbar}. Verschieden ⇒ 2 Min-Schnitte.</p>
<p><b>Bipartites Matching</b>: s→a (1), a→b (1 oder ∞), b→t (1) ⇒ |f<sub>max</sub>| = ν(G). <b>Menger</b>: max. #kantendisj. s-t-Pfade = min. #trennende Kanten (alle c = 1). Knotendisjunkt: Knoten v in v<sub>in</sub>→v<sub>out</sub> (1) spalten.</p>
<p><b>Modellieren</b>: mehrere Quellen/Senken ⇒ Superquelle s* (∞) / Supersenke t* · Knotenkapazität c(v) ⇒ v_in → v_out mit c(v) · ungerichtete Kante ⇒ zwei gerichtete Kanten · Kante darf nicht geschnitten werden ⇒ Kapazität ∞ · Zuweisung (Personen → Aufgaben, je Person ≤ k) ⇒ s→Person (k), Person→Aufgabe (1), Aufgabe→t (Bedarf).</p>
<p><b>Flusszerlegung</b>: jeder Fluss = Summe von ≤ |E| Flüssen auf s-t-Pfaden und Kreisen. Ganzzahliger Fluss mit Wert k auf Einheitskapazitäten ⇒ k kantendisjunkte Pfade. <b>Kantenzusammenhang</b> λ(G) = min über t von maxflow(s,t) (|V|−1 Flussberechnungen).</p>
<div class="rec"><b>Max-Fluss rechnen</b> ① Schranken: Σc aus s, Σc in t, Engpassknoten ② kurze Pfade augmentieren, Tabelle ③ kein Pfad mehr: S ablesen ④ <b>Probe c(S) = |f|</b> ⑤ Erhaltung in jedem Knoten prüfen.</div>
<div class="rec"><b>König per Fluss</b> (c(a,b) = |A|+|B|+1) ① ganzz. f ⇒ M = {ab : f(a,b) = 1} Matching ⇒ f<sub>max</sub> ≤ ν ② Min-Schnitt S: keine a→b-Kante S→T (sonst zu teuer) ⇒ K = (A∩T) ∪ (B∩S) Vertex Cover, |K| = c<sub>min</sub> ⇒ τ ≤ c<sub>min</sub> ③ ν ≤ τ ≤ c<sub>min</sub> = f<sub>max</sub> ≤ ν.</div>
<div class="rec"><b>Residualgraph zeichnen</b> ① jede Kante f/c einzeln ② Rest c − f vorwärts (falls &gt; 0) ③ f rückwärts (falls &gt; 0) ④ Kontrolle: beide Richtungen zusammen = c. <b>Ford-Fulkerson-Tabelle</b>: Runde, Pfad, Engpass, |f| nach der Runde.</div>
<p><b>Fehler</b>: T→S-Kanten mitgezählt · Rückkanten vergessen · Erhaltung nicht geprüft · Kanten aus t heraus (helfen nie).</p>`,

`<h3 class="c4">4 · Lineare Programmierung</h3>
<p><b>Standardform</b> (P) max cᵀx, Ax ≤ b, x ≥ 0. <b>Umformen</b>: min ↦ max(−c) · ≥ ↦ ·(−1) · = ↦ ≤ und ≥ · freie x = x⁺ − x⁻.</p>
<p><b>Polyeder</b> {x : Ax ≤ b} – konvex, abgeschlossen. <b>Polytop</b> = beschränktes Polyeder = konvexe Hülle endlich vieler Punkte. P ∩ Q Polyeder (Systeme stapeln). P ∪ Q, P∖Q meist <b>nicht konvex</b> (z. B. [0,1] ∪ [2,3]). P∖(P∖Q) = P ∩ Q.</p>
<p><b>Ecke</b> (Extremalpunkt): keine echte Konvexkombination ⇔ n linear unabhängige straffe Ungleichungen. Polyeder mit Gerade ⇒ keine Ecke. Ist OPT endlich und gibt es Ecken ⇒ Optimum in einer Ecke.</p>
<p><b>Hauptsatz</b>: Ein LP ist entweder unzulässig, unbeschränkt oder hat eine Optimallösung. Polytop ≠ ∅ ⇒ Optimum existiert. <b>Beispiele</b>: Halbraum {aᵀx ≤ β} (Polyeder, unbeschränkt, keine Ecke für n ≥ 2) · Würfel [0,1]ⁿ (Polytop, 2ⁿ Ecken) · L1-Kugel {Σ|xᵢ| ≤ 1} (Polytop, 2n Ecken ±eᵢ, 2ⁿ Ungleichungen) · Kreisscheibe (konvex, aber kein Polyeder).</p>
<p><b>Konvexkombination</b> λx + (1−λ)y (λ ∈ [0,1]) optimaler Lösungen ist zulässig (Konvexität) und optimal (cᵀ linear) ⇒ 2 Optima ⇒ unendlich viele.</p>
<table class="t"><tr><th>(P) max cᵀx</th><th>(D) min bᵀy</th></tr>
<tr><td>Zeile i: ≤ bᵢ</td><td>yᵢ ≥ 0</td></tr><tr><td>Zeile i: = bᵢ</td><td>yᵢ frei</td></tr>
<tr><td>xⱼ ≥ 0</td><td>Spalte j: Σ aᵢⱼyᵢ ≥ cⱼ</td></tr><tr><td>xⱼ frei</td><td>Spalte j: = cⱼ</td></tr></table>
<p class="box"><b>Schwache Dualität</b>: x, y zulässig ⇒ cᵀx ≤ bᵀy; Gleichheit ⇒ beide optimal. <b>Starke Dualität</b>: beide zulässig ⇒ beide optimal, gleicher Wert. (P) unbeschränkt ⇒ (D) unzulässig. Dual des Duals = Primal.</p>
<table class="t"><tr><th>(P) ↓ · (D) →</th><th>optimal</th><th>unbeschr.</th><th>unzulässig</th></tr><tr><td>optimal</td><td>✓ gleicher Wert</td><td>–</td><td>–</td></tr><tr><td>unbeschr.</td><td>–</td><td>–</td><td>✓</td></tr><tr><td>unzulässig</td><td>–</td><td>✓</td><td>✓ möglich</td></tr></table>
<p><b>Kompl. Schlupf</b>: x, y optimal ⇔ yᵢ(bᵢ − Aᵢx) = 0 ∀i und xⱼ((Aᵀy)ⱼ − cⱼ) = 0 ∀j.</p>
<p><b>Farkas</b>: Ax = b, x ≥ 0 lösbar ⇔ ∄y: yᵀA ≥ 0, yᵀb &lt; 0. (Variante: Ax ≤ b lösbar ⇔ ∄y ≥ 0: yᵀA = 0, yᵀb &lt; 0.)</p>
<p class="sm"><b>LP-Dualität in Graphen</b>: Max-Flow-LP ↔ Min-Cut-LP · Matching-LP max Σxₑ, Σ_(e∋v) xₑ ≤ 1 ↔ VC-LP min Σyᵥ, yᵤ + yᵥ ≥ 1 ⇒ ν ≤ ν* = τ* ≤ τ. Bipartit: Inzidenzmatrix total unimodular ⇒ LP-Ecken ganzzahlig ⇒ ν = τ (König). <b>ILP</b>: x ∈ ℤⁿ, NP-schwer; Relaxierung: MAX OPT_LP ≥ OPT, MIN OPT_LP ≤ OPT.</p>
<p><b>Simplex</b>: Ecke → bessere Nachbarecke (Basiswechsel), stoppt im Optimum; worst case exponentiell. LP ∈ P (Ellipsoid, Innere Punkte).</p>
<p class="sm"><b>Simplex-Tableau</b>: Schlupf sᵢ ≥ 0 ⇒ Ax + s = b, Start x = 0 (falls b ≥ 0). ① Pivotspalte: Variable mit positivem Zielkoeffizienten ② Quotiententest min bᵢ/aᵢⱼ über aᵢⱼ &gt; 0 (keins ⇒ unbeschränkt) ③ Pivotieren ④ Stopp, wenn alle reduzierten Kosten ≤ 0. Degeneration ⇒ Kreisen möglich (Bland-Regel).</p>
<div class="rec"><b>Dual aufstellen</b> ① Standardform ② y je Zeile ③ min Σ bᵢyᵢ ④ je Spalte j: Σ aᵢⱼyᵢ ≥ cⱼ (fehlende xⱼ: Koeff. 0!) ⑤ y ≥ 0. <b>LP lösen</b>: Ecken auswerten; Probe mit dualer Lösung gleichen Werts.</div>

<h3 class="c5">5 · Approximation &amp; Matching</h3>
<p><b>Güte</b>: MIN A(I) ≤ c·OPT(I), MAX A(I) ≥ OPT/c (bzw. (1−ε)OPT), poly. Laufzeit. <b>PTAS</b>: ∀ε: (1±ε) in poly(|I|) für festes ε. <b>FPTAS</b>: (1±ε) in poly(|I|, 1/ε).</p>
<div class="rec"><b>Kein FPTAS (außer P = NP)</b>: OPT ganzzahlig, OPT ≤ poly(|I|) (z. B. χ ≤ |V|), Entscheidung NPC. Wähle ε = 1/(|V|+1): A ≤ (1+ε)OPT &lt; OPT + 1 ⇒ A = OPT, Laufzeit poly ⇒ L ∈ P ⇒ P = NP. <b>Exakter poly. Alg. = FPTAS</b> (Max-Flow mit Edmonds-Karp). n⁶·2^{4 log(n/ε)} = n¹⁰/ε⁴ ✓ poly.</div>
<p><b>Rucksack</b> (Gewichte wᵢ, Nutzen pᵢ, Kapazität W): DP über Nutzen O(n²·p_max) pseudopolynomiell · <b>FPTAS</b>: pᵢ′ = ⌊pᵢ/K⌋ mit K = ε·p_max/n, DP auf pᵢ′ ⇒ ≥ (1−ε)·OPT in O(n³/ε). Greedy nach pᵢ/wᵢ + bestes Einzelobjekt ⇒ Güte 2. PTAS ⊋ FPTAS (z. B. Θ(n^(1/ε)) ist PTAS, kein FPTAS).</p>
<p><b>TSP</b> ohne Dreiecksungl.: keine c-Approx. (HK: Nicht-Kanten Kosten c·|V|+1). <b>Tree-TSP</b> (Δ-Ungl.): MST T*, verdoppeln, Eulertour, Short-Cuts ⇒ c ≤ 2c(T*) ≤ 2·OPT. <b>Christofides</b>: 3/2.</p>
<div class="rec"><b>Tree-TSP-Beweis</b> ① opt. Tour minus Kante = Spannbaum ⇒ c(T*) ≤ OPT ② Verdoppeln ⇒ alle Grade gerade ⇒ Eulertour R, c(R) = 2c(T*) ③ Short-Cuts (Δ-Ungl.) verlängern nicht ⇒ c(Tour) ≤ 2·OPT. <b>Christofides</b>: MST + min. perfektes Matching auf ungeraden Knoten (≤ OPT/2) ⇒ 3/2. Eulertour ⇔ zusammenhängend + alle Grade gerade. MST: Kruskal/Prim O(|E| log |V|).</div>
<p><b>Steinerbaum</b> (Terminals T, Blätter ⊆ T), NP-schwer. <b>KMB</b>: Distanzgraph G<sub>T</sub>, MST, Kanten → kürzeste Wege, MST, Nicht-Terminal-Blätter weg ⇒ Güte 2(1 − 1/b), b = #Blätter opt. Baum.</p>
<p class="sm"><b>Spezialfälle</b>: |T| = 2 ⇒ kürzester Weg (Dijkstra); T = V ⇒ MST; beide polynomiell. <b>KMB-Beweis</b>: Eulertour um B_opt (Länge 2c(B_opt)) besucht die b Blätter; längsten Abschnitt weglassen ⇒ Spannbaum in G_T mit ≤ (1 − 1/b)·2c(B_opt).</p>
<p><b>Vertex Cover</b>: Matching-Endpunkte eines maximalen Matchings ⇒ 2-Approx. <b>LP-Rundung</b>: min Σxᵥ, xᵥ + x<sub>w</sub> ≥ 1, x ∈ [0,1]; T = {v : xᵥ* ≥ ½} ⇒ Cover, |T| ≤ 2·OPT<sub>LP</sub> ≤ 2τ. Halbganzzahlig: V₀ (&lt;½), V₁ (&gt;½) ⇒ (S∖V₀) ∪ V₁ Cover, nicht größer (ε-Verschiebung).</p>
<p class="sm"><b>VC-Greedy-Beweis</b>: M maximales Matching, C = V(M) ⇒ Cover (sonst M erweiterbar), |C| = 2|M| ≤ 2ν ≤ 2τ. <b>LP-Rundung-Beweis</b>: Kante uv: xᵤ + xᵥ ≥ 1 ⇒ ein Wert ≥ ½ ⇒ Cover; |T| ≤ Σ 2xᵥ = 2·OPT_LP ≤ 2τ.</p>
<p><b>Matching</b>: ν(G) max. Matching, τ(G) min. Vertex Cover. <b>ν ≤ τ</b> (jede Matchingkante braucht eigenen Coverknoten) · τ ≤ 2ν. Bipartit: <b>König ν = τ</b>. <b>Hall</b>: ∃ A-perfektes Matching ⇔ |N(X)| ≥ |X| ∀X ⊆ A. Beweis via König: τ ≤ |A|−1, K Cover, X = A∖K ⇒ N(X) ⊆ K∩B ⇒ |N(X)| ≤ |X|−1 ↯.</p>
<p class="sm"><b>Berge</b>: M maximum ⇔ kein M-augmentierender (alternierender) Pfad. Bipartit: Suche per BFS/Fluss, O(|V||E|). <b>Folgerungen Hall</b>: k-regulär bipartit (k ≥ 1) ⇒ perfektes Matching; Defekt-Version ν = |A| − max(|X| − |N(X)|). <b>Gallai</b>: α + τ = |V|; ohne isolierte Knoten ν + ρ = |V| (ρ = min. Kantenüberdeckung).</p>
<p><b>k-Matching</b>: Kantenmenge, jeder Knoten Grad ≤ k; ν = ν₁ ≤ ν₂ ≤ ν₃ ≤ … ν₂ ≤ |V|, ν<sub>k</sub> ≤ k·|V|/2, ν₂ ≤ 3ν, ν<sub>k</sub> ≤ k·τ. Inklusionsmax. 2-Matching ≥ ½ν₂. <b>Gegenbeispiele</b>: K₃: ν = 1, ν₂ = 3 (ν₂ = 3ν) · K₁,₃: ν₃ = 3, τ = 1 · Petersen: ν = 5, ν₂ = 10, ν₃ = 15.</p>
<div class="rec"><b>ν, ν₂, τ konkret</b> ① obere Schranke (⌊|V|/2⌋, ⌊Σ min(deg,2)/2⌋) ② Lösung einzeichnen ③ τ unten: disjunkte Strukturen (C₅ → 3, K₄ → 3, Kante → 1, Pendelkante erzwingt Nachbar) ④ Cover angeben ⑤ Probe ν ≤ τ.</div>

<h3 class="c6">6 · Sortieren</h3>
<table class="t"><tr><th>Verfahren</th><th>Best</th><th>Worst</th><th>Mittel</th></tr>
<tr><td>Bubble</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td></tr>
<tr><td>Selection</td><td>Θ(n²)</td><td>Θ(n²)</td><td>Θ(n²)</td></tr>
<tr><td>Insertion</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td></tr>
<tr><td>Merge</td><td colspan="3">Θ(n log n) immer, n−1 merge-Aufrufe</td></tr>
<tr><td>Heapsort</td><td colspan="3">Θ(n log n), in-place</td></tr>
<tr><td>Quick (fester Pivot)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>Θ(n log n)</td></tr>
<tr><td>Random Quick</td><td colspan="3">erwartet ≈ 2n ln n = Θ(n log n)</td></tr></table>
<p><b>Worst Cases</b>: Quick (1. Element Pivot): sortiert 1,…,n oder absteigend · Insertion: absteigend n,…,1 (n(n−1)/2 Vergl.) · Bubble Best: sortiert (n−1 Vergl., Abbruch „active = 0“).</p>
<p><b>Insertion</b> ≈ #Inversionen + n. <b>Bubble</b>: #Phasen = max. Weg eines Elements nach links + 1. <b>Merge</b>: T(n) = 2T(n/2) + n−1.</p>
<p><b>Untere Schranke</b> Vergleichssortierer: Entscheidungsbaum mit ≥ n! Blättern ⇒ Höhe ≥ log₂ n! = Ω(n log n).</p>
<p><b>Heap</b>: Heapify O(log n), Build-Heap O(n), Heapsort n× Max entfernen. <b>Stabil</b>: Insertion, Bubble, Merge; <b>nicht stabil</b>: Selection, Quick, Heap. <b>In-place</b>: alle außer Merge.</p>
<p><b>Quick</b>: größeres Teilproblem auf den Stack ⇒ Stack ≤ log₂ n. <b>Erwartungswert</b>: Indikatoren X<sub>ij</sub> (i, j verglichen), P = 2/(j−i+1), Linearität ⇒ Σ ≈ 2n·H<sub>n</sub>.</p>
<p class="sm"><b>Merge-Beweis</b>: Rekursionsbaum log₂ n Ebenen, je Ebene ≤ n Vergleiche. <b>Quick Partition</b>: Pivot p, links &lt; p, rechts ≥ p, n−1 Vergleiche je Aufruf. <b>Bubble-Beweis Θ(n)</b>: ≥ n−1 Vergleiche in Phase 1 (Ω), sortiert ⇒ keine Vertauschung ⇒ Abbruch (O).</p>

<h3 class="c6">Klausur-Überblick</h3>
<table class="t"><tr><th>Thema</th><th>typisch (≈ Punkte)</th></tr>
<tr><td>Komplexität</td><td>L ∈ NP (2–3), Reduktion (5–8), coNP/Graphzahlen</td></tr>
<tr><td>Entscheidbarkeit</td><td>Rice (6), Tabelle J/N/– (8), Reduktion von H<sub>ε</sub></td></tr>
<tr><td>Flüsse</td><td>Max-Fluss + Min-Schnitt (12–14), König/Menger-Beweis</td></tr>
<tr><td>LP</td><td>Polyeder ∩/∪ (6), Dual (4–6), x*/OPT (3), Konvexkomb. (5)</td></tr>
<tr><td>Approx./Matching</td><td>ν, ν₂, τ (5), Gegenbeispiel (3), FPTAS (8), Hall/König</td></tr>
<tr><td>Sortieren</td><td>Θ-Tabelle (3–6), Worst-Case-Listen (4), Beweis (3)</td></tr>
<tr><td>Basiswissen</td><td>Definitionen NP, ≤ₚ, H<sub>ε</sub>, schwache Dualität, Edmonds-Karp, TSP</td></tr></table>
<div class="rec"><b>Immer</b>: Äquivalenz in beide Richtungen · Laufzeit begründen · Zertifikat + Ablehnung nennen · Schnitt nur S→T · Dual: Koeffizient 0 · Gegenbeispiel konkret nachrechnen · Θ vs. O lesen.</div>
<p class="sm"><b>Formulierungen</b>: „Angenommen …, dann … Widerspruch.“ · „Sei x beliebig …“ (nicht nur Beispiel) · „Also gilt …, was zu zeigen war.“ · Bei „Beweisen oder widerlegen“: erst Urteil, dann Beweis bzw. konkretes Gegenbeispiel mit nachgerechneten Werten.</p>`
];
