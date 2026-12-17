// Themen: Kurzskript + Kochrezepte je Kapitel
window.TOPICS = [
{id:"k1",nr:1,name:"Komplexität",short:"P, NP, NPC, Reduktionen",color:"#c1121f",
 exam:"In jeder Klausur: NP-Zugehörigkeit (2–3 P.), NP-Schwere per Reduktion (5–8 P.), oft eine Graph-Ungleichung (χ, ω, α).",
 summary:`<p>Die Komplexitätstheorie ordnet Entscheidungsprobleme (Sprachen L ⊆ Σ*) nach ihrem Rechenaufwand auf der <b>Turingmaschine</b>. Rechenzeit = Anzahl Zustandsübergänge.</p>
<ul>
<li><b>P</b>: in Polynomialzeit entscheidbar.</li>
<li><b>NP</b>: Ja-Instanzen haben ein polynomiell langes Zertifikat, das in Polynomialzeit geprüft werden kann (äquivalent: NTM in Polynomialzeit). Es gilt P ⊆ NP.</li>
<li><b>Polynomielle Reduktion</b> L₁ ≤ₚ L₂: f in Polynomialzeit berechenbar, x ∈ L₁ ⇔ f(x) ∈ L₂. Transitiv; L₂ ∈ P ⇒ L₁ ∈ P.</li>
<li><b>NP-schwer</b>: alle NP-Probleme reduzieren darauf. <b>NP-vollständig</b>: NP-schwer und in NP.</li>
<li><b>Cook</b>: SAT ist NP-vollständig. Daraus folgen 3-SAT, CLIQUE, IS, VC, HK, HP, 3-COLOR, TSP, SET COVER …</li>
<li>Ist ein NP-vollständiges Problem in P, so ist P = NP.</li>
<li><b>coNP</b> = Komplemente von NP-Sprachen. L NP-vollständig ⇔ L̄ coNP-vollständig. P = coP.</li>
</ul>`,
 recipes:[
 {title:"Beweis „L ∈ NP“",steps:["Zertifikat festlegen (was „beweist“ eine Ja-Instanz? z.B. Färbung, Knotenliste, Indexmenge).","Länge: polynomiell in der Eingabelänge (z.B. |V| Einträge à O(log|V|) Bits).","Verifizierer: genau aufzählen, was geprüft wird (Format, Größe, jede Bedingung).","Laufzeit: jede Prüfung polynomiell (z.B. O(|E|) für alle Kanten, O(n⁴) für alle 4-Teilmengen).","Satz: „x ∈ L ⇔ es gibt ein Zertifikat, das V akzeptiert. Also L ∈ NP.“"]},
 {title:"Beweis „L ist NP-schwer“",steps:["Bekanntes NP-schweres Problem L' wählen (Hinweis in der Aufgabe beachten!).","Konstruktion f: Instanz von L' → Instanz von L präzise angeben (neue Knoten/Kanten, neues k …).","Polynomialzeit: Größe der neuen Instanz und Aufwand der Konstruktion abschätzen.","„⇒“: Lösung von x liefert Lösung von f(x).","„⇐“: Lösung von f(x) liefert Lösung von x – hier stecken meist die Punkte (z.B. „isolierte Knoten können auf keinem Kreis liegen“).","Schluss: L' ≤ₚ L und L' NP-schwer ⇒ L NP-schwer. (Mit L ∈ NP: NP-vollständig.)"]},
 {title:"Graph-Ungleichungen (χ, ω, α)",steps:["ω ≤ χ: Clique braucht paarweise verschiedene Farben.","χ ≥ |V|/α: jede Farbklasse ist unabhängig, also höchstens α groß.","Immer mit einer beliebigen Clique/Färbung argumentieren und am Ende auf die optimale spezialisieren.","„Nicht aus der Vorlesung zitieren“ heißt: das Argument selbst hinschreiben."]}
 ],
 pitfalls:["Reduktionsrichtung verdreht (man muss VOM bekannten Problem AUF das neue reduzieren).","Nur eine Richtung der Äquivalenz gezeigt.","Bei Zahlen: Eingabelänge ist log n, nicht n (Primzahltest √n ist exponentiell!).","Zertifikat gewählt, aber nicht gesagt, wann es abgelehnt wird."]},
{id:"k2",nr:2,name:"Entscheidbarkeit",short:"Halteproblem, Reduktionen, Rice",color:"#7a2e8e",
 exam:"In jeder Klausur ~14–20 P.: Satz von Rice (6 P.), Reduktion H_ε auf etwas (3–5 P.), Tabelle entscheidbar/semi/unentscheidbar (8 P.).",
 summary:`<ul>
<li><b>Church'sche These</b>: intuitiv berechenbar = TM-berechenbar.</li>
<li><b>Diagonalisierung</b> (Cantor): es gibt mehr Funktionen als Turingmaschinen ⇒ nicht berechenbare Funktionen existieren.</li>
<li><b>Entscheidbar</b> (rekursiv): TM hält immer. <b>Semi-entscheidbar</b> (rekursiv aufzählbar): TM hält genau auf L.</li>
<li>L entscheidbar ⇔ L und L̄ rekursiv aufzählbar.</li>
<li><b>Halteproblem</b> H = {⟨M⟩w : M hält auf w} und <b>H_ε</b> = {⟨M⟩ : M hält auf ε}: rekursiv aufzählbar, nicht entscheidbar. H̄, H̄_ε: nicht rekursiv aufzählbar.</li>
<li><b>Reduktion</b> L₁ ≤ L₂: total berechenbares f mit x ∈ L₁ ⇔ f(x) ∈ L₂. Unentscheidbarkeit und Nicht-Aufzählbarkeit „wandern nach rechts“, Entscheidbarkeit und Aufzählbarkeit „nach links“.</li>
<li><b>Satz von Rice</b>: Jede nicht-triviale Eigenschaft der berechneten Funktion ist unentscheidbar.</li>
</ul>`,
 recipes:[
 {title:"Satz von Rice anwenden",steps:["Klasse S (= K) der berechneten Funktionen formulieren: „alle partiell berechenbaren f mit …“ (Halten auf w ⇔ f(w) definiert).","Begründen: ⟨M⟩ ∈ L ⇔ M berechnet ein f ∈ S, d.h. L = L(S).","S ≠ ∅: konkrete Funktion in S (oft u = überall undefiniert, oder konstante 1).","S ≠ F: konkrete berechenbare Funktion nicht in S.","Rice ⇒ L unentscheidbar."]},
 {title:"Reduktion von H_ε (Band-Lösch-Trick)",steps:["Gegeben ⟨M⟩. Konstruiere ⟨M'⟩: M' löscht ihre Eingabe, stellt den Kopf auf Zelle 1 und simuliert M auf ε.","M' verhält sich auf jeder Eingabe wie M auf ε.","Also: M hält auf ε ⇔ M' hält auf allen Eingaben ⇔ M' hält auf mindestens einer Eingabe ⇔ …","Das passt für H_T (hält überall), „hält auf unendlich vielen“, sowie für H̄_ε ≤ „hält nur auf endlich vielen“."]},
 {title:"Reduktion von H̄_ε (Schrittzähler-Trick)",steps:["Gegeben ⟨M⟩. M' simuliert auf Eingabe w genau |w| Schritte von M auf ε.","Hält M innerhalb dieser Schritte: M' läuft endlos. Sonst: M' hält.","M hält nie auf ε ⇒ M' hält auf allen Eingaben.","M hält nach k Schritten ⇒ M' hält auf keinem Wort der Länge ≥ k (nur auf endlich vielen).","Liefert H̄_ε ≤ H_T bzw. H_ε ≤ „hält nur auf endlich vielen“."]},
 {title:"Tabelle entscheidbar / semi / unentscheidbar",steps:["A ≤ (entscheidbar, z.B. PRIME) ⇒ A entscheidbar (also auch semi; unentscheidbar: N).","A ≤ H oder A ≤ H_ε ⇒ A semi-entscheidbar.","A ≤ H̄_ε ⇒ Ā semi-entscheidbar. Zusammen mit A semi ⇒ A entscheidbar!","H ≤ A oder H_ε ≤ A ⇒ A unentscheidbar (entscheidbar: N).","H̄_ε ≤ A ⇒ A nicht semi-entscheidbar (semi: N).","Ā ≤ H und H_ε ≤ A ⇒ A unentscheidbar und nicht semi (sonst wäre A entscheidbar).","PRIME ≤ A sagt nichts (jede nicht-triviale Sprache ist so schwer wie PRIME) → „–“."]}
 ],
 pitfalls:["Rice bei Eigenschaften der Maschine (Zustandszahl, Schrittzahl) angewendet – unzulässig.","Bei Rice nur „nicht trivial“ behauptet statt zwei konkrete Funktionen anzugeben.","Reduktionsrichtung: um L unentscheidbar zu zeigen, H_ε ≤ L (nicht umgekehrt).","Vergessen, dass L₁ ≤ L₂ auch L̄₁ ≤ L̄₂ liefert."]},
{id:"k3",nr:3,name:"Flüsse",short:"Max-Flow, Min-Cut, Edmonds-Karp",color:"#0b4f8a",
 exam:"In jeder Klausur 12–20 P.: Residualgraph, Max-Fluss/Min-Schnitt ablesen, Ford-Fulkerson-Tabelle, ein Beweis mit Flusstheorie (Menger, König).",
 summary:`<ul>
<li><b>Netzwerk</b> (G, s, t, c), <b>Fluss</b>: Kapazitätsbedingung + Flusserhaltung. |f| = Nettoabfluss aus s.</li>
<li><b>Schnitt</b> (S,T), s ∈ S, t ∈ T: c(S,T) = Σ Kapazitäten der Kanten S→T. Für jeden Fluss: |f| ≤ c(S,T).</li>
<li><b>Residualgraph</b> G_f: Vorwärtskanten mit c − f, Rückwärtskanten mit f.</li>
<li><b>Max-Flow/Min-Cut</b>: max |f| = min c(S,T). f maximal ⇔ kein augmentierender Pfad in G_f.</li>
<li><b>Ford-Fulkerson</b>: augmentieren solange möglich; ganzzahlig bei ganzzahligen Kapazitäten; Laufzeit von |f*| abhängig.</li>
<li><b>Edmonds-Karp</b>: kürzeste augmentierende Pfade (BFS) ⇒ O(|V||E|²).</li>
<li><b>Anwendungen</b>: bipartites Matching, kantendisjunkte Pfade (Menger), Zusammenhang, Zuweisungsprobleme (Min-Cut-Modellierung).</li>
</ul>`,
 recipes:[
 {title:"Residualgraph zeichnen",steps:["Jede Kante (u,v) mit f/c einzeln betrachten.","Falls f < c: Kante u→v mit c − f.","Falls f > 0: Kante v→u mit f.","Kanten mit Restkapazität 0 weglassen.","Kontrolle: Summe beider Richtungen = c."]},
 {title:"Max-Fluss + Min-Schnitt bestimmen",steps:["Engpässe suchen: Kapazität aus s heraus und in t hinein sind obere Schranken.","Augmentierende Pfade (kürzeste zuerst) einzeichnen, Engpass addieren, Tabelle führen.","Wenn kein Pfad mehr: S = von s im Residualgraphen erreichbare Knoten.","Kontrolle: c(S,T) = |f|. Stimmt das, ist beides optimal (Max-Flow/Min-Cut)."]},
 {title:"Beweis mit Flusstheorie (Menger/König)",steps:["Graph in Netzwerk umbauen (Kapazitäten 1 bzw. „unendlich“ auf Kanten, die nicht geschnitten werden sollen).","Lösung des kombinatorischen Problems ↦ Fluss (z.B. Pfade/Matchingkanten tragen Fluss 1) ⇒ eine Ungleichung.","Ganzzahliger Max-Fluss ↦ kombinatorische Lösung ⇒ andere Ungleichung.","Schnitt ↦ Cover/Trennmenge.","Max-Flow = Min-Cut schließt die Kette."]}
 ],
 pitfalls:["Kanten T→S zur Schnittkapazität addiert.","Rückwärtskanten im Residualgraphen vergessen.","Bei Ford-Fulkerson die Flusswerte kumuliert statt pro Runde (Aufgabe genau lesen: „Wert des gesamten Flusses“).","Nicht geprüft, ob die Flusserhaltung in jedem Knoten gilt."]},
{id:"k4",nr:4,name:"Lineare Programmierung",short:"Polyeder, Dualität, Simplex",color:"#2a7a3b",
 exam:"In jeder Klausur ~18–20 P.: Polyeder/Polytop erkennen, Ecken ablesen, LP graphisch lösen, Dual aufstellen, Dualitätsargument, Konvexkombination optimaler Lösungen.",
 summary:`<ul>
<li><b>Polyeder</b> {x : Ax ≤ b} (konvex, abgeschlossen); <b>Polytop</b> = beschränktes Polyeder.</li>
<li><b>Extremalpunkte</b>: nicht als echte Konvexkombination darstellbar. Polyeder mit Gerade: keine Ecken.</li>
<li><b>Farkas-Lemma</b>: Ax = b, x ≥ 0 lösbar ⇔ kein y mit yᵀA ≥ 0, yᵀb < 0.</li>
<li><b>Standardform</b> max cᵀx, Ax ≤ b, x ≥ 0; <b>Dual</b> min bᵀy, Aᵀy ≥ c, y ≥ 0.</li>
<li><b>Schwache Dualität</b>: cᵀx ≤ bᵀy. Gleichheit ⇒ beide optimal.</li>
<li><b>Starke Dualität</b>: beide zulässig ⇒ beide optimal mit gleichem Wert.</li>
<li><b>Simplex</b>: von Ecke zu besserer Nachbarecke. Optimum (falls existent) wird in einer Ecke angenommen.</li>
<li>Konvexkombinationen optimaler Lösungen sind optimal.</li>
</ul>`,
 recipes:[
 {title:"Dual aufstellen",steps:["LP in Standardform bringen (max, ≤, x ≥ 0). Freie Variablen splitten, ≥-Zeilen mit −1 multiplizieren.","Je Zeile i eine Variable yᵢ ≥ 0.","Zielfunktion: min Σ bᵢ yᵢ.","Je Variable xⱼ: Σᵢ aᵢⱼ yᵢ ≥ cⱼ (Spalte j von A).","Koeffizient 0 nicht vergessen, wenn xⱼ in Zeile i fehlt."]},
 {title:"„Beide haben Optimallösungen“ zeigen",steps:["Zulässige Lösung für (P) angeben und Nebenbedingungen nachrechnen (x = 0 klappt oft, wenn b ≥ 0).","Zulässige Lösung für (P*) angeben und nachrechnen.","Starker Dualitätssatz (i) ⇒ beide haben Optimallösungen.","Alternativ: gleiche Zielwerte ⇒ beide optimal (Korollar)."]},
 {title:"LP graphisch / per Ecken lösen",steps:["Alle Ecken ablesen (Schnittpunkte der Randgeraden).","Zielfunktion in jeder Ecke auswerten.","Größten (bzw. kleinsten) Wert wählen.","Bei kleinen LPs: Gegenprobe mit dualer Lösung gleichen Werts."]}
 ],
 pitfalls:["Beim Dual Zeilen und Spalten verwechselt.","Freie Variable nicht gesplittet bzw. ≥-Bedingung nicht umgedreht.","Unbeschränkte Menge als Polytop bezeichnet.","Nicht konvexe Menge als Polyeder bezeichnet."]},
{id:"k5",nr:5,name:"Approximation & Matching",short:"TSP, Steiner, Vertex Cover, König, FPTAS",color:"#b35c00",
 exam:"In jeder Klausur ~16–20 P.: ν, τ, ν₂ in einem Graphen bestimmen, ν ≤ τ beweisen, LP-Rundung für Vertex Cover, k-Matching-Gegenbeispiele, FPTAS-Argumente, König/Hall.",
 summary:`<ul>
<li><b>Approximationsalgorithmus</b>: polynomiell, Güte c·OPT (MIN) bzw. (1−ε)OPT (MAX).</li>
<li><b>FPTAS</b>: (1±ε)-Güte in Zeit poly(|I|, 1/ε). Für Probleme mit ganzzahligem, polynomiell beschränktem OPT, deren Entscheidungsvariante NP-vollständig ist, gibt es kein FPTAS (außer P = NP).</li>
<li><b>Tree-TSP</b>: MST verdoppeln, Eulertour, Short-Cuts ⇒ 2-Approximation (mit Dreiecksungleichung). Christofides: 3/2.</li>
<li><b>Steinerbaum, KMB</b>: Distanzgraph, MST, kürzeste Wege ⇒ Güte 2(1 − 1/b).</li>
<li><b>Matching / Vertex Cover</b>: ν ≤ τ immer; <b>König</b>: ν = τ in bipartiten Graphen. <b>Hall</b>: A-überdeckendes Matching ⇔ |N(X)| ≥ |X|.</li>
<li><b>VC-LP-Rundung</b>: T = {v : yᵥ ≥ ½} ⇒ |T| ≤ 2τ* ≤ 2τ.</li>
<li><b>k-Matching</b>: jeder Knoten ≤ k Kanten. ν ≤ ν₂ ≤ ν₃. Inklusionsmaximales 2-Matching ≥ ½ν₂.</li>
</ul>`,
 recipes:[
 {title:"ν, ν₂, τ in einem konkreten Graphen",steps:["Obere Schranke ν ≤ ⌊|V|/2⌋, ν₂ ≤ ⌊Σ min(deg v, 2)/2⌋.","Konkretes Matching bzw. 2-Matching einzeichnen (untere Schranke).","τ: Untere Schranke über disjunkte Teilstrukturen (Kreis C₅ braucht 3, K₄ braucht 3, Kante braucht 1, Pendelkante zwingt Nachbarknoten), dann ein passendes Cover angeben.","Prüfen: ν ≤ τ muss gelten."]},
 {title:"Approximationsgüte über LP",steps:["ILP formulieren, Relaxierung aufschreiben.","OPT_LP ≤ OPT_ILP (MIN), weil jede ILP-Lösung LP-zulässig ist.","Rundung definieren, Zulässigkeit zeigen (Widerspruch: beide Endpunkte < ½).","Kosten der Rundung gegen LP-Wert abschätzen (xᵥ ≤ 2yᵥ)."]},
 {title:"„Kein FPTAS, außer P = NP“",steps:["FPTAS-Definition formal hinschreiben.","ε so klein wählen, dass (1+ε)OPT < OPT + 1, z.B. ε = 1/(n+1), wenn OPT ≤ n.","Laufzeit poly(n, 1/ε) = poly(n).","Ganzzahligkeit ⇒ exakte Lösung ⇒ NP-vollständiges Problem in P ⇒ P = NP."]}
 ],
 pitfalls:["ν mit inklusionsmaximalem Matching verwechselt.","Beim 2-Matching Grad-Grenzen der Blätter (Grad 1) vergessen.","Ungleichung τ* ≤ τ falsch herum (bei Minimierung ist die Relaxierung kleiner oder gleich)."]},
{id:"k6",nr:6,name:"Sortieren",short:"Bubble, Insertion, Merge, Quick, Erwartungswerte",color:"#5c5f66",
 exam:"Jede Klausur 10–20 P.: Laufzeiten auf spezieller Liste, Quicksort-Partition, Anzahl merge-Aufrufe, Θ(n²)-Beweis für Quicksort, Erwartungswert mit Indikatorvariablen.",
 summary:`<table class="stack"><thead><tr><th>Verfahren</th><th>Best</th><th>Worst</th><th>Erwartet</th></tr></thead><tbody>
<tr><td>Bubble Sort</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td></tr>
<tr><td>Selection Sort</td><td>Θ(n²)</td><td>Θ(n²)</td><td>Θ(n²)</td></tr>
<tr><td>Insertion Sort</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td></tr>
<tr><td>Merge Sort</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td></tr>
<tr><td>Heapsort</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td></tr>
<tr><td>Quicksort (fester Pivot)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>Θ(n log n)</td></tr>
<tr><td>Random Quicksort</td><td>–</td><td>Θ(n²)</td><td>Θ(n log n)</td></tr>
</tbody></table>
<p>Untere Schranke für Vergleichssortierer: Ω(n log n). Merge Sort ruft merge genau n−1 mal auf. Quicksort ist in-place; das größere Teilproblem auf den Stack ⇒ Stackhöhe ≤ log₂ n.</p>`,
 recipes:[
 {title:"Laufzeit auf einer speziellen Liste",steps:["Liste ausschreiben (z.B. sᵢ = 3i → sortiert, sᵢ = n+1−i → absteigend, sᵢ = i(n−i) → erst steigend, dann fallend).","Insertion: Anzahl Inversionen + n. Sortiert: Θ(n); viele Inversionen: Θ(n²).","Bubble: Anzahl Phasen ≈ wie weit ein Element nach links muss.","Merge: immer Θ(n log n).","Quicksort mit erstem/letztem Pivot: sortiert oder absteigend ⇒ Θ(n²)."]},
 {title:"Erwartungswert mit Indikatoren",steps:["Xᵢ ∈ {0,1} für das i-te Ereignis definieren.","Zielgröße als Summe schreiben: c = Σ Xᵢ.","E[Xᵢ] = P(Xᵢ = 1) berechnen (Symmetrie!).","Linearität: E[c] = Σ E[Xᵢ].","Summe auswerten (harmonische Zahl ⇒ Θ(log n))."]}
 ],
 pitfalls:["Bubble Sort im Best Case mit Θ(n²) angegeben (das Abbruchkriterium „active = 0“ sorgt für Θ(n)).","Merge-Aufrufe gezählt inklusive Basisfällen.","Θ statt O bzw. umgekehrt – Aufgabe genau lesen."]}
];
