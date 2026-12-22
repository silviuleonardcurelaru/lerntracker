// Altklausuren WiSe 2025/26 – mit den offiziellen Lösungsskizzen abgeglichen
window.EXAMS = window.EXAMS || [];
window.EXAMS.push({
id:"e2602",title:"Erstklausur 24.02.2026",sem:"WiSe 2025/26",total:100,minutes:180,source:"offizielle Lösungsskizze, ausführlich ergänzt (Aufgaben 3 und 8 nach der Version der Lösungsskizze)",
tasks:[
{id:"1",title:"Sortieren",topic:"k6",parts:[
 {id:"a",pts:3,q:"Anzahl Vergleiche im Worst Case für Insertion Sort, Merge Sort, Quicksort?",
  steps:["Insertion Sort: Element i+1 wird mit bis zu i Elementen verglichen ⇒ Σ i = n(n−1)/2 = Θ(n²).","Merge Sort: Rekursion T(n) = 2T(n/2) + (n−1) ⇒ Θ(n log n) (genauer ≤ n⌈log₂ n⌉).","Quicksort: Pivot immer Extremwert ⇒ Σ (n−i) = n(n−1)/2 = Θ(n²)."],
  answer:"Insertion n(n−1)/2 = Θ(n²), Merge Θ(n log n), Quick n(n−1)/2 = Θ(n²)"},
 {id:"b",pts:4,q:"Worst-Case-Liste S₁ für Quicksort (Pivot = erstes Element) und S₂ für Insertion Sort.",
  steps:["Quicksort: Das erste Element soll immer Minimum (oder Maximum) sein ⇒ S₁ = 1, 2, …, n (aufsteigend). Dann bleibt in jeder Runde eine Partition leer.","Insertion Sort: Jedes neue Element muss ganz nach vorne ⇒ S₂ = n, n−1, …, 1 (absteigend)."],
  answer:"S₁ = 1, 2, …, n;  S₂ = n, n−1, …, 1"},
 {id:"c",pts:3,q:"Beweisen Sie: Bubble Sort braucht im Best Case Θ(n) Vergleiche.",
  steps:["Untere Schranke: In Phase 1 vergleicht Bubble Sort jedes Nachbarpaar (j = 1 … n−1) – für jede Eingabe mindestens n−1 Vergleiche ⇒ Ω(n).","Obere Schranke im Best Case: Ist die Liste sortiert, findet Phase 1 keine Vertauschung, active bleibt 0 und der Algorithmus bricht nach Phase 1 ab ⇒ genau n−1 Vergleiche ⇒ O(n).","Zusammen Θ(n)."],answer:"Sortierte Eingabe: genau n−1 Vergleiche; jede Eingabe: mindestens n−1."}
]},
{id:"2",title:"NP",topic:"k1",intro:"SET-COVER: Mengen S₁ … S_l, k ∈ ℕ. Gibt es I mit |I| ≤ k und ⋃_{i∈I} Sᵢ = ⋃ Sᵢ = U? SMALL-SET-COVER: zusätzlich |Sⱼ| ≤ |U| − 2 für alle j.",parts:[
 {id:"a",pts:2,q:"Zeigen Sie SET-COVER ∈ NP.",
  steps:["Zertifikat: Indexmenge I ⊆ {1,…,l} – Länge O(l log l), polynomiell.","Verifizierer: prüft |I| ≤ k und ob jedes Element von U = ⋃ Sᵢ in einem Sᵢ mit i ∈ I liegt.","Laufzeit: Vereinigungen bilden und vergleichen in O((Σ|Sᵢ|)²) – polynomiell."],answer:"Zertifikat = Indexmenge I."},
 {id:"b",pts:6,q:"Beweisen Sie SET-COVER ≤ₚ SMALL-SET-COVER.",
  hint:"Füge zwei neue Elemente hinzu, die nur in eigenen Mengen vorkommen.",
  steps:["Konstruktion: Neue Elemente a, b ∉ U. Instanz (S₁, …, S_l, {a}, {b}; k' = k + 2). Neues Universum U' = U ∪ {a, b}. Polynomiell (zwei Mengen anhängen).","Größenbedingung: |U'| − 2 = |U|. Jede alte Menge hat |Sⱼ| ≤ |U| ✓; die neuen Mengen haben Größe 1 ≤ |U| (falls U ≠ ∅; den trivialen Fall U = ∅ – immer eine Ja-Instanz – bildet man auf eine feste Ja-Instanz ab).","„⇒“: I überdeckt U mit |I| ≤ k ⇒ I ∪ {l+1, l+2} überdeckt U' mit ≤ k + 2 Mengen.","„⇐“: Eine Überdeckung I' von U' muss {a} und {b} enthalten (nur sie enthalten a, b). Die übrigen ≤ k Mengen sind alte Mengen und überdecken U.","Also: (S, k) ∈ SET-COVER ⇔ (S', k+2) ∈ SMALL-SET-COVER.","Variante der offiziellen Lösungsskizze: vier neue Elemente s₁ … s₄ und zwei Zweiermengen {s₁,s₂}, {s₃,s₄}. Dann ist |U'| − 2 = |U| + 2 und die Größenbedingung gilt immer – auch der Sonderfall U = ∅ entfällt."],
  answer:"Zwei neue Singleton-Mengen {a}, {b}, k' = k + 2."}
]},
{id:"3",title:"Netzwerkfluss",topic:"k3",img:"img/k26a_fluss.png",intro:"Kanten (wie in der Lösungsskizze): s→1 (7), s→4 (5), 1→2 (9), 2→3 (3), 3→t (6), t→1 (11), 1→6 (4), 4→t (7), 4→6 (8), 5→4 (3), 6→5 (2), t→6 (8). Achtung: In der gedruckten Klausur (Version 0001) zeigten die Kanten 1–t, 5–6 und 6–t in die andere Richtung; die offizielle Lösung gehört zur hier abgebildeten Version.",parts:[
 {id:"a",pts:6,q:"Geben Sie einen maximalen Fluss an.",
  steps:["Kanten in t hinein: nur 3→t (6) und 4→t (7). Die Kanten t→1 und t→6 starten in t und helfen nie (Fluss aus t heraus wäre sinnlos).","Weg über 1: s→1→2→3→t – Engpass 2→3 mit 3 ⇒ 3 Einheiten.","Weg über 4: s→4→t – 4→t hat 7, s→4 aber nur 5 ⇒ 5 Einheiten. Damit hat 4→t noch 2 frei.","Diese 2 bekommt 4 über 1→6→5→4: s→1→6→5→4→t, Engpass 6→5 mit 2 ⇒ 2 Einheiten.","Fluss: s→1 5, 1→2 3, 2→3 3, 3→t 3, 1→6 2, 6→5 2, 5→4 2, s→4 5, 4→t 7; alle übrigen Kanten (t→1, 4→6, t→6) 0.","Wert |f| = 3 + 7 = 10. Erhaltung: 1: 5 = 3 + 2 ✓, 4: 5 + 2 = 7 ✓, 6: 2 = 2 ✓, 5: 2 = 2 ✓.","Maximalität: Der Schnitt {s,1,2,6} hat Kapazität 10 (siehe b) ⇒ kein Fluss kann größer sein."],
  answer:"|f| = 10: s→1 5, 1→2 3, 2→3 3, 3→t 3, 1→6 2, 6→5 2, 5→4 2, s→4 5, 4→t 7, Rest 0"},
 {id:"b",pts:6,q:"Geben Sie zwei verschiedene minimale s-t-Schnitte an.",
  hint:"Kleinster minimaler Schnitt: im Residualgraphen von s erreichbare Knoten. Größter: alle Knoten, von denen t im Residualgraphen nicht erreichbar ist.",
  steps:["Residualgraph zum Fluss aus a): Von s erreichbar sind 1 (s→1 hat Rest 2), 2 (1→2 hat Rest 6) und 6 (1→6 hat Rest 2). 2→3 ist voll, 6→5 ist voll, s→4 ist voll ⇒ S₁ = {s, 1, 2, 6}.","Kapazität δ(S₁): s→4 (5) + 2→3 (3) + 6→5 (2) = 10 ✓. (t→1 und t→6 laufen von T nach S und zählen nicht.)","Zweiter Schnitt: Nimm zusätzlich 4 und 5 dazu: S₂ = {s, 1, 2, 4, 5, 6}. Kanten nach außen: 2→3 (3) + 4→t (7) = 10 ✓.","Beide haben Kapazität 10 = |f| ⇒ beide minimal (Max-Flow-Min-Cut). Per Durchprobieren aller 64 Teilmengen: genau diese zwei Schnitte sind minimal."],
  answer:"S₁ = {s, 1, 2, 6}, S₂ = {s, 1, 2, 4, 5, 6} (jeweils Kapazität 10)",
  pitfall:"Kanten von T nach S (hier t→1, t→6) zählen bei der Schnittkapazität nicht mit."}
]},
{id:"4",title:"Satz von König",topic:"k5",intro:"G = (A ∪ B, E) bipartit. Netzwerk N: s→a (Kapazität 1) für a ∈ A, a→b (Kapazität |A|+|B|+1) für {a,b} ∈ E, b→t (Kapazität 1) für b ∈ B. Der Satz von König darf nicht verwendet werden.",parts:[
 {id:"a",pts:4,q:"Beweisen Sie f_max ≤ ν(G).",
  steps:["Alle Kapazitäten sind ganzzahlig ⇒ es gibt einen ganzzahligen maximalen Fluss f.","In jeden Knoten a ∈ A fließt höchstens 1 (einzige Eingangskante s→a mit Kapazität 1) ⇒ höchstens eine Kante a→b trägt Fluss 1. Analog verlässt jeden b ∈ B höchstens 1 ⇒ höchstens eine Kante a→b in b trägt Fluss.","M = {{a,b} : f(a,b) = 1} ist also ein Matching.","|f| = Fluss über den Schnitt ({s} ∪ A, B ∪ {t}) = Anzahl Kanten a→b mit Fluss 1 = |M| ≤ ν(G)."],answer:"Ganzzahliger Fluss ⇒ Matching gleicher Größe."},
 {id:"b",pts:4,q:"Beweisen Sie c_min ≥ τ(G).",
  steps:["Sei (S,T) ein minimaler Schnitt. Der Schnitt ({s}, Rest) hat Kapazität |A| < |A|+|B|+1 ⇒ c_min < |A|+|B|+1 ⇒ <b>keine</b> Kante a→b läuft von S nach T.","Setze K = (A ∩ T) ∪ (B ∩ S).","Kapazität: Kanten s→a mit a ∈ T liefern |A ∩ T|, Kanten b→t mit b ∈ S liefern |B ∩ S| ⇒ c(S,T) = |K|.","K ist Vertex Cover: Für {a,b} ∈ E gilt entweder a ∈ T (⇒ a ∈ K) oder a ∈ S; dann muss b ∈ S sein (sonst läge a→b im Schnitt) ⇒ b ∈ K.","Also c_min = |K| ≥ τ(G)."],answer:"K = (A ∩ T) ∪ (B ∩ S) ist ein Vertex Cover der Größe c_min."},
 {id:"c",pts:2,q:"Beweisen Sie ν(G) = τ(G).",steps:["ν ≤ τ gilt immer (jede Matchingkante braucht einen eigenen Cover-Knoten).","Max-Flow/Min-Cut: f_max = c_min.","Kette: ν ≤ τ ≤ c_min = f_max ≤ ν ⇒ überall Gleichheit."],answer:"ν ≤ τ ≤ c_min = f_max ≤ ν"}
]},
{id:"5",title:"Entscheidbarkeit",topic:"k2",parts:[
 {id:"a",pts:6,q:"Rice: L = {⟨M⟩ : M hält auf allen Eingaben der Länge höchstens 5} ist unentscheidbar.",
  steps:["S = {f partiell berechenbar : f ist auf allen Wörtern w mit |w| ≤ 5 definiert}.","M hält auf w ⇔ f_M(w) definiert ⇒ ⟨M⟩ ∈ L ⇔ f_M ∈ S, also L = L(S).","S ≠ ∅: Die konstante Funktion 1 (überall definiert) liegt in S.","S ≠ F: Die überall undefinierte Funktion u ist berechenbar (TM hält nie), liegt aber nicht in S.","Satz von Rice ⇒ L ist nicht entscheidbar."],answer:"S = {f : f auf allen Wörtern der Länge ≤ 5 definiert}; konst. 1 ∈ S, u ∉ S."},
 {id:"b",pts:8,q:"(1) L₄ ≤ H̄_ε ≤ L₅ (2) L₁ ≤ PRIME ≤ L₃ ≤ H (3) L₂ ≤ H ≤ H_ε (4) L₄ ≤ H_ε ≤ L₅. Tabelle ausfüllen (J/N/– mit Begründung).",
  steps:["L₁: L₁ ≤ PRIME, PRIME entscheidbar ⇒ entscheidbar J(2), semi J(2), unentscheidbar N(2).","L₂: L₂ ≤ H ⇒ semi-entscheidbar J(3). Entscheidbar? Nicht ableitbar: –. Unentscheidbar: –.","L₃ (vorgegeben): semi J(2) wegen L₃ ≤ H. PRIME ≤ L₃ sagt nichts ⇒ entscheidbar –, unentscheidbar –.","L₄: Aus (4) L₄ ≤ H_ε ⇒ L₄ semi. Aus (1) L₄ ≤ H̄_ε ⇒ L̄₄ ≤ H_ε ⇒ L̄₄ semi. Beide semi ⇒ <b>L₄ entscheidbar</b>: entscheidbar J(1,4), semi J(4), unentscheidbar N(1,4).","L₅: H_ε ≤ L₅ ⇒ unentscheidbar J(4), entscheidbar N(4). H̄_ε ≤ L₅ ⇒ nicht semi: semi N(1)."],
  answer:"L₁: J J N (2) | L₂: – J – (3) | L₃: – J – (2) | L₄: J J N (1,4) | L₅: N N J (1,4)"}
]},
{id:"6",title:"coNP",topic:"k1",parts:[
 {id:"a",pts:5,q:"Zeigen Sie: L NP-vollständig ⇒ L̄ = Σ*∖L ist coNP-vollständig.",
  steps:["L̄ ∈ coNP: L ∈ NP, also ist L̄ nach Definition in coNP.","Sei B ∈ coNP beliebig. Dann B̄ ∈ NP, also B̄ ≤ₚ L via f (L ist NP-schwer): x ∈ B̄ ⇔ f(x) ∈ L.","Negieren: x ∈ B ⇔ f(x) ∉ L ⇔ f(x) ∈ L̄. Also B ≤ₚ L̄ mit demselben f (polynomiell).","Damit ist L̄ coNP-vollständig."],answer:"Dieselbe Reduktion funktioniert für die Komplemente."}
]},
{id:"7",title:"Basiswissen und Definitionen",topic:"k1",parts:[
 {id:"a",pts:2,q:"Definieren Sie NP.",steps:["L ∈ NP ⇔ es gibt ein Polynom p und einen deterministischen Polynomialzeit-Verifizierer V, sodass für alle x: x ∈ L ⇔ ∃y, |y| ≤ p(|x|): V(x,y) akzeptiert.","Äquivalent: L wird von einer nichtdeterministischen TM in polynomieller Zeit entschieden."],answer:"Polynomiell verifizierbare Zertifikate."},
 {id:"b",pts:2,q:"Beweisen oder widerlegen: Ist eine Funktion nicht total, so ist sie nicht berechenbar.",steps:["Widerlegung: Die überall undefinierte Funktion u ist nicht total.","Sie wird von einer TM berechnet, die auf keiner Eingabe hält – sie ist also (partiell) berechenbar.","(Hinweis: „total rekursiv“ verlangt Totalität; im Sinne partieller Berechenbarkeit aus Kapitel 2 ist die Aussage falsch.)"],answer:"Falsch – Gegenbeispiel u."},
 {id:"c",pts:1,q:"Nennen Sie einen Polynomialzeitalgorithmus für Max-Flow.",steps:["Edmonds-Karp (kürzeste augmentierende Pfade per BFS)."],answer:"Edmonds-Karp, O(|V|·|E|²)"},
 {id:"d",pts:2,q:"Formulieren Sie den schwachen Dualitätssatz.",steps:["(P) max cᵀx, Ax ≤ b, x ≥ 0; (P*) min bᵀy, Aᵀy ≥ c, y ≥ 0."],answer:"Ist x zulässig für (P) und y zulässig für (P*), so gilt cᵀx ≤ bᵀy."}
]},
{id:"8",title:"Lineare Programmierung",topic:"k4",parts:[
 {id:"a",pts:6,q:"P = {x ≥ 0 : Ax ≤ b}, Q = {x ≥ 0 : Bx ≤ c}. Beweisen: P ∩ Q ist ein Polyeder. Widerlegen: P ∪ Q ist ein Polyeder.",
  steps:["P ∩ Q = {x ≥ 0 : (A over B) x ≤ (b over c)} – Matrizen untereinander schreiben ⇒ wieder ein Ungleichungssystem ⇒ Polyeder.","Gegenbeispiel für ∪ (n = 1): P = {x ≥ 0 : x ≤ 1} = [0,1], Q = {x ≥ 0 : −x ≤ −2} = [2,∞).","P ∪ Q enthält 1 und 2, aber nicht 1,5 ⇒ nicht konvex ⇒ kein Polyeder (Polyeder sind konvex)."],answer:"∩: Systeme stapeln. ∪: [0,1] ∪ [2,∞) ist nicht konvex."},
 {id:"b",pts:4,q:"Dual zu (LP₁): max 5x₁ − 3x₂ + 4x₃; x₁ + 2x₂ + x₃ ≤ 8; x₁ − 3x₃ ≤ 0; x ≥ 0. (Version der Lösungsskizze – in der gedruckten Klausur fehlte x₁ in der zweiten Zeile.)",
  steps:["A = ((1, 2, 1), (1, 0, −3)), b = (8, 0), c = (5, −3, 4).","min 8y₁ + 0·y₂ = min 8y₁.","Spalte x₁ (1, 1): y₁ + y₂ ≥ 5. Spalte x₂ (2, 0): 2y₁ ≥ −3. Spalte x₃ (1, −3): y₁ − 3y₂ ≥ 4.","y₁, y₂ ≥ 0."],answer:"min 8y₁ s.d. y₁ + y₂ ≥ 5, 2y₁ ≥ −3, y₁ − 3y₂ ≥ 4, y₁, y₂ ≥ 0"},
 {id:"c",pts:3,q:"Optimale Lösung x* von (LP₁) und OPT von (DP₁).",
  steps:["x₂ hat negativen Zielkoeffizienten und belastet nur Zeile 1 ⇒ x₂ = 0.","Zeile 2: x₁ ≤ 3x₃. Zeile 1: x₁ + x₃ ≤ 8. x₁ bringt mehr (5 > 4), darf aber höchstens 3x₃ sein.","Beide Bedingungen straff: x₁ = 3x₃ und 4x₃ = 8 ⇒ x₃ = 2, x₁ = 6. Wert 5·6 + 4·2 = 38.","Kontrolle Ecken: (0,0,8) liefert 32, (6,0,2) liefert 38, (0,0,0) liefert 0 ⇒ (6,0,2) ist optimal.","Dualer Nachweis: Beide Zeilen straff ⇒ y₁ + y₂ = 5 und y₁ − 3y₂ = 4 ⇒ y₂ = 1/4, y₁ = 19/4. Zulässig (2y₁ = 9,5 ≥ −3) mit Wert 8·19/4 = 38 ⇒ starke Dualität bestätigt OPT = 38.","Gedruckte Version (ohne x₁ in Zeile 2): dort wäre x* = (8, 0, 0) mit Wert 40."],
  answer:"x* = (6, 0, 2), OPT = 38"},
 {id:"d",pts:5,q:"x* optimal für die VC-LP-Relaxierung, V₀ = {x*ᵥ < 0,5}, V₁ = {x*ᵥ > 0,5}, S Vertex Cover, S' = (S∖V₀) ∪ V₁. Zeigen: S' ist Vertex Cover und |S'| ≤ |S|.",
  hint:"Für |S'| ≤ |S|: Verschiebe x* auf V₁∖S um −ε und auf V₀ ∩ S um +ε.",
  steps:["Cover: Sei {v,w} ∈ E. Beide in V₀ ist unmöglich (x*ᵥ + x*_w < 1). Liegt ein Endpunkt in V₁, ist er in S'. Sonst liegt keiner in V₁ und höchstens einer in V₀; wäre einer in V₀ (< ½), müsste der andere > ½ sein, also in V₁ – Widerspruch. Also liegt keiner in V₀; S überdeckt die Kante, und der überdeckende Knoten wird nicht entfernt ⇒ in S'.","Größe: |S'| = |S| − |S ∩ V₀| + |V₁ ∖ S|. Zu zeigen: |V₁ ∖ S| ≤ |S ∩ V₀|.","Indirekt: Annahme |V₁ ∖ S| > |S ∩ V₀|. Wähle ε > 0 klein (kleiner als alle Abstände |x*ᵥ − ½| auf V₀ ∪ V₁) und setze yᵥ = x*ᵥ − ε auf V₁∖S, yᵥ = x*ᵥ + ε auf V₀ ∩ S, sonst yᵥ = x*ᵥ.","Laut Hinweis ist y zulässig. Zielwert: Σyᵥ = Σx*ᵥ − ε(|V₁∖S| − |S∩V₀|) < Σx*ᵥ – Widerspruch zur Optimalität von x*.","Also |S'| ≤ |S|."],answer:"S' ist Cover (Fallunterscheidung); |S'| ≤ |S| per ε-Verschiebung."}
]},
{id:"9",title:"FPTAS",topic:"k5",parts:[
 {id:"a",pts:2,q:"Formulieren Sie: Es existiert ein FPTAS für die chromatische Zahl.",steps:["Minimierungsproblem ⇒ Güte (1+ε)."],answer:"Es gibt einen Algorithmus A, der zu jedem Graphen G und jedem ε > 0 eine gültige Färbung mit A(G) ≤ (1+ε)·χ(G) Farben berechnet, in Laufzeit polynomiell in |G| und 1/ε."},
 {id:"b",pts:1,q:"Geben Sie das Entscheidungsproblem L_χ an.",steps:["Eingabe (G, k)."],answer:"L_χ = {(G,k) : χ(G) ≤ k}, d.h. ist G k-färbbar?"},
 {id:"c",pts:5,q:"Zeigen Sie: FPTAS für χ ⇒ P = NP (ε = 1/(|V|+1)).",
  steps:["Sei n = |V(G)| und ε = 1/(n+1). Laufzeit von A: polynomiell in |G| und 1/ε = n+1 ⇒ polynomiell in |G|.","Güte: A(G) ≤ (1 + 1/(n+1))·χ = χ + χ/(n+1) < χ + 1, da χ ≤ n.","A liefert eine gültige Färbung ⇒ A(G) ≥ χ. A(G) ist ganzzahlig ⇒ A(G) = χ(G).","Entscheide L_χ: berechne A(G) und vergleiche mit k – polynomiell ⇒ L_χ ∈ P.","L_χ ist NP-vollständig ⇒ P = NP."],answer:"ε = 1/(n+1) erzwingt die exakte Lösung."}
]},
{id:"10",title:"k-Matching",topic:"k5",img:"img/k26a_graph.png",parts:[
 {id:"a",pts:3,q:"Widerlegen: Für alle G gilt ν₃(G) ≤ 2τ(G).",steps:["Stern K₁,₃ (Zentrum z, Blätter a, b, c).","ν₃ = 3: alle drei Kanten, z hat Grad 3 ≤ 3.","τ = 1: {z} überdeckt alles.","3 ≤ 2·1 ist falsch."],answer:"K₁,₃: ν₃ = 3 > 2 = 2τ"},
 {id:"b",pts:5,q:"ν, ν₂, ν₃ im abgebildeten Graphen (Petersen-Graph).",
  steps:["Der Graph ist der Petersen-Graph: 10 Knoten, 15 Kanten, 3-regulär.","ν = 5: perfektes Matching, z.B. die 5 „Speichen“ zwischen äußerem Fünfeck und innerem Stern.","ν₂ = 10: äußeres Fünfeck + innerer Fünfstern sind zwei disjunkte 5-Kreise; jeder Knoten Grad 2. Mehr geht nicht (≤ 2·10/2).","ν₃ = 15: alle Kanten, da jeder Knoten Grad 3 hat."],answer:"ν = 5, ν₂ = 10, ν₃ = 15"}
]}
]});

window.EXAMS.push({
id:"e2603",title:"Zweitklausur 27.03.2026",sem:"WiSe 2025/26",total:100,minutes:180,source:"offizielle Lösungsskizze, ausführlich ergänzt",
tasks:[
{id:"1",title:"Netzwerkfluss",topic:"k3",img:"img/k26b_fluss.png",intro:"Kanten: s→a 50, s→b 30, a→c 30, a→d 10, b→e 50, e→d 10, h→e 13, c→f 18, d→g 20, f→i 7, f→j 15, i→l 5, j→c 5, g→l 25, g→h 22, k→g 10, j→m 3, j→k 30, l→m 17, h→k 20, m→t 20, k→t 20.",parts:[
 {id:"a",pts:1,q:"Kapazität von δ(S₁), S₁ = {s,a,b,c,d,e,f,g,h}.",steps:["Nur Kanten von S₁ nach außen zählen: f→i (7), f→j (15), g→l (25), h→k (20).","k→g und j→c laufen in S₁ hinein – zählen nicht."],answer:"c(δ(S₁)) = 67"},
 {id:"b",pts:8,q:"Maximalen Fluss angeben.",
  steps:["Engpässe: Von b geht es nur über e→d (10) weiter ⇒ s→b ≤ 10. Von c geht es nur über c→f (18). In d kommen a→d (10) + e→d (10), heraus nur d→g (20).","Also verlässt höchstens 18 (über c) + 20 (über d) = 38 den linken Teil.","Verteilung: f bekommt 18: f→i 5 (mehr geht nicht wegen i→l 5), f→j 13. j: j→m 3, j→k 10. g bekommt 20: g→l 12, g→h 8, h→k 8.","l: 5 + 12 = 17 = l→m. m: 17 + 3 = 20 = m→t. k: 10 + 8 = 18 ≤ 20 = k→t.","Links: s→a 28 (a→c 18, a→d 10), s→b 10 (b→e 10, e→d 10), d→g 20. Alle übrigen Kanten (j→c, h→e, k→g) 0."],
  answer:"s→a 28, s→b 10, a→c 18, a→d 10, b→e 10, e→d 10, c→f 18, d→g 20, f→i 5, i→l 5, f→j 13, j→m 3, j→k 10, g→l 12, g→h 8, h→k 8, l→m 17, m→t 20, k→t 18; Rest 0"},
 {id:"c",pts:1,q:"Flusswert |f|?",steps:["Zufluss in t: 20 + 18."],answer:"|f| = 38"},
 {id:"d",pts:4,q:"Minimalen Schnitt δ(S₂) und Kapazität.",steps:["S₂ = {s, a, b, c, e}: Kanten nach außen a→d (10), e→d (10), c→f (18) = 38.","Gleich |f| ⇒ minimal (Max-Flow/Min-Cut). Ebenso möglich: {s,a,b,c,d,e} mit c→f 18 + d→g 20."],answer:"S₂ = {s, a, b, c, e}, c(δ(S₂)) = 38"}
]},
{id:"2",title:"Entscheidbarkeit",topic:"k2",parts:[
 {id:"a",pts:6,q:"Rice: L = {⟨M⟩ : M hält nur auf Wörtern mit ungerader Länge}.",
  steps:["S = {f partiell berechenbar : f ist höchstens auf Wörtern ungerader Länge definiert} (Definitionsbereich ⊆ {w : |w| ungerade}).","M hält auf w ⇔ f_M(w) definiert ⇒ L = L(S).","S ≠ ∅: Die Funktion, die genau auf Wörtern ungerader Länge 1 ausgibt (sonst Endlosschleife), ist berechenbar und in S. (Auch u liegt in S.)","S ≠ F: Die konstante 1-Funktion ist auf ε (Länge 0, gerade) definiert ⇒ nicht in S.","Rice ⇒ L unentscheidbar."],answer:"S = {f : dom f ⊆ Wörter ungerader Länge}; konst. 1 ∉ S."},
 {id:"b",pts:8,q:"(1) L₂ ≤ H ≤ L₄ (2) L̄₂ ≤ H_ε ≤ L₁ (3) L₅ ≤ PRIME ≤ L̄₃ ≤ L₄ (4) L̄₁ ≤ H ≤ L₃. Tabelle ausfüllen.",
  steps:["L₁: H_ε ≤ L₁ ⇒ unentscheidbar J(2), entscheidbar N(2). L̄₁ ≤ H ⇒ L̄₁ semi. Wäre L₁ semi, wäre L₁ entscheidbar ⇒ semi N(2,4).","L₂: L₂ ≤ H ⇒ semi J(1). L̄₂ ≤ H_ε ⇒ L̄₂ semi ⇒ L₂ entscheidbar J(1,2), unentscheidbar N(1,2).","L₃: H ≤ L₃ ⇒ unentscheidbar J(4), entscheidbar N(4). Semi: nicht ableitbar –.","L₄ (vorgegeben): entscheidbar N(1), unentscheidbar J(1); semi –.","L₅: L₅ ≤ PRIME ⇒ entscheidbar J(3), semi J(3), unentscheidbar N(3)."],
  answer:"L₁: N N J (2,4) | L₂: J J N (1,2) | L₃: N – J (4) | L₄: N – J (1) | L₅: J J N (3)"}
]},
{id:"3",title:"Sortieren und Komplexität",topic:"k6",parts:[
 {id:"a",pts:6,q:"S: sᵢ = i(n−i). Laufzeit von Insertion Sort, Merge Sort, Bubble Sort (asymptotisch exakt).",
  steps:["Form der Liste: sᵢ = i(n−i) steigt bis i ≈ n/2 und fällt dann symmetrisch (sᵢ = s_{n−i}), s_n = 0 ist das Minimum am Ende.","Insertion Sort: Die zweite Hälfte ist fallend; Element sᵢ (i > n/2) ist kleiner als etwa 2i − n schon sortierte Elemente ⇒ Σ (2i − n) über i = n/2 … n ≈ n²/4 Verschiebungen ⇒ Θ(n²).","Merge Sort: immer Θ(n log n).","Bubble Sort: Das Minimum 0 steht ganz rechts und wandert pro Phase nur eine Position nach links ⇒ n − 1 Phasen; die ersten n/2 Phasen haben je ≥ n/2 Vergleiche ⇒ Θ(n²)."],
  answer:"Insertion Θ(n²), Merge Θ(n log n), Bubble Θ(n²)"},
 {id:"b",pts:4,q:"coP = {Σ*∖L : L ∈ P}. Beweisen Sie P = coP.",
  steps:["Lemma: L ∈ P ⇒ L̄ ∈ P. Denn eine Polynomialzeit-TM M für L hält immer; vertauscht man akzeptierende und verwerfende Endzustände, entscheidet sie L̄ in derselben Zeit.","P ⊆ coP: L ∈ P ⇒ L̄ ∈ P ⇒ L = Σ*∖L̄ ∈ coP.","coP ⊆ P: L ∈ coP ⇒ L = Σ*∖L' mit L' ∈ P ⇒ nach Lemma L ∈ P."],answer:"Akzeptieren/Verwerfen vertauschen."}
]},
{id:"4",title:"Lineare Programmierung",topic:"k4",parts:[
 {id:"a",pts:6,q:"P = {x ∈ ℝ²≥0 : Ax ≤ b}, Q = {x ∈ ℝ²≥0 : Bx ≤ c}. Widerlegen: P∖Q ist immer ein Polyeder. Beweisen: P∖(P∖Q) ist immer ein Polyeder.",
  steps:["Gegenbeispiel: P = [0,2]² (x₁ ≤ 2, x₂ ≤ 2), Q = [0,1]² (x₁ ≤ 1, x₂ ≤ 1).","P∖Q ist „L-förmig“: (2,0) und (0,2) liegen darin, der Mittelpunkt (1,1) liegt in Q, also nicht in P∖Q ⇒ nicht konvex ⇒ kein Polyeder (zudem nicht abgeschlossen).","P∖(P∖Q) = P ∩ Q (Elemente von P, die nicht „in P aber nicht in Q“ sind, liegen in Q).","P ∩ Q = {x ≥ 0 : Ax ≤ b, Bx ≤ c} ist ein Polyeder."],answer:"P∖Q kann L-förmig sein; P∖(P∖Q) = P ∩ Q."},
 {id:"b",pts:6,q:"Dual zu (LP₁): max x₁ − 8x₂ + 3x₃ + 7x₄; 6x₁+2x₂+x₃+3x₄ ≤ 17; −x₂+x₃+x₄ ≤ 2; 9x₁+5x₂+4x₃+x₄ ≤ 11; x ≥ 0.",
  steps:["Drei Zeilen ⇒ y₁, y₂, y₃ ≥ 0, Ziel min 17y₁ + 2y₂ + 11y₃.","Spalte x₁ (6, 0, 9): 6y₁ + 9y₃ ≥ 1.","Spalte x₂ (2, −1, 5): 2y₁ − y₂ + 5y₃ ≥ −8.","Spalte x₃ (1, 1, 4): y₁ + y₂ + 4y₃ ≥ 3.","Spalte x₄ (3, 1, 1): 3y₁ + y₂ + y₃ ≥ 7."],
  answer:"min 17y₁+2y₂+11y₃ s.d. 6y₁+9y₃ ≥ 1, 2y₁−y₂+5y₃ ≥ −8, y₁+y₂+4y₃ ≥ 3, 3y₁+y₂+y₃ ≥ 7, y ≥ 0"},
 {id:"c",pts:3,q:"Optimale Lösung x* von (LP₁) und OPT von (DP₁).",
  steps:["x₄ hat den größten Gewinn; Zeile 2 begrenzt x₄ ≤ 2 (bei x₂ = x₃ = 0).","Mit x₄ = 2: Zeile 1 erlaubt x₁ ≤ 11/6, Zeile 3 erlaubt 9x₁ ≤ 9 ⇒ x₁ = 1.","x* = (1, 0, 0, 2): Zeile 1: 6 + 6 = 12 ≤ 17, Zeile 2: 2 ≤ 2, Zeile 3: 9 + 2 = 11 ≤ 11. Wert 1 + 14 = 15.","Optimalitätsnachweis: y = (0, 62/9, 1/9) ist dual zulässig (1 ≥ 1; −57/9 ≥ −8; 66/9 ≥ 3; 63/9 = 7 ≥ 7) mit Wert 2·62/9 + 11/9 = 15 ⇒ beide optimal."],
  answer:"x* = (1, 0, 0, 2), OPT = 15"},
 {id:"d",pts:5,q:"x*, y* optimal für max cᵀx über P, λ ∈ [0,1]. Zeigen: z = λx* + (1−λ)y* ist zulässig und optimal.",
  steps:["Zulässig: Az = λAx* + (1−λ)Ay* ≤ λb + (1−λ)b = b (λ, 1−λ ≥ 0). z ≥ 0 als nichtnegative Kombination nichtnegativer Vektoren.","Optimal: cᵀz = λcᵀx* + (1−λ)cᵀy* = λ·OPT + (1−λ)·OPT = OPT."],answer:"Konvexität + Linearität."}
]},
{id:"5",title:"Basiswissen und Definitionen",topic:"k2",parts:[
 {id:"a",pts:2,q:"Definieren Sie polynomielle Reduktion.",steps:["Funktion zwischen Instanzen, polynomiell berechenbar, erhält Ja/Nein."],answer:"A ≤ₚ B, falls es ein in Polynomialzeit berechenbares f gibt mit x ∈ A ⇔ f(x) ∈ B für alle x."},
 {id:"b",pts:2,q:"Beweisen oder widerlegen: Jede rekursiv aufzählbare Sprache ist entscheidbar.",steps:["H (bzw. H_ε) ist rekursiv aufzählbar: Simuliere M auf w mit der universellen TM und akzeptiere, wenn sie hält.","H ist nicht entscheidbar (Halteproblem)."],answer:"Falsch – Gegenbeispiel H."},
 {id:"c",pts:2,q:"Definieren Sie das spezielle Halteproblem H_ε.",steps:["Sprache der Gödelnummern."],answer:"H_ε = {⟨M⟩ : M ist eine TM, die auf dem leeren Wort ε hält}"},
 {id:"d",pts:1,q:"Nennen Sie ein Optimierungsproblem ohne polynomiellen Approximationsalgorithmus (falls P ≠ NP).",steps:["Allgemeines TSP: Mit einer c-Approximation könnte man HAMILTONKREIS entscheiden (Nicht-Kanten Gewicht c·n + 1)."],answer:"Allgemeines TSP (ohne Dreiecksungleichung)"}
]},
{id:"6",title:"Satz von Hall",topic:"k5",intro:"G = (A ∪ B, E) bipartit, |A| = |B|, Hall-Bedingung |N(X)| ≥ |X| für alle X ⊆ A. Zu zeigen: ν(G) = |A|. König (ν = τ) darf verwendet werden.",parts:[
 {id:"a",pts:1,q:"Zeigen Sie ν(G) ≤ |A|.",steps:["Jede Matchingkante hat genau einen Endpunkt in A, und verschiedene Kanten haben verschiedene Endpunkte."],answer:"|M| ≤ |A|"},
 {id:"b",pts:1,q:"Annahme τ(G) ≤ |A| − 1, K Vertex Cover mit |K| = τ. Zeigen Sie |K| ≤ |A| − 1.",steps:["|K| = τ(G) ≤ |A| − 1 nach Annahme."],answer:"Direkt aus der Annahme."},
 {id:"c",pts:2,q:"K_A = K ∩ A, K_B = K ∩ B, X = A ∖ K_A. Zeigen Sie |N(X)| ≤ |K_B|.",steps:["Sei b ∈ N(X), also {a,b} ∈ E mit a ∈ X, d.h. a ∉ K.","K überdeckt die Kante {a,b} ⇒ b ∈ K, also b ∈ K_B.","N(X) ⊆ K_B ⇒ |N(X)| ≤ |K_B|."],answer:"N(X) ⊆ K_B"},
 {id:"d",pts:5,q:"Zeigen Sie |N(X)| ≤ |X| − 1.",steps:["|K_B| = |K| − |K_A| ≤ (|A| − 1) − |K_A|.","|X| = |A| − |K_A| ⇒ |K_B| ≤ |X| − 1.","Mit c): |N(X)| ≤ |K_B| ≤ |X| − 1."],answer:"|N(X)| ≤ |K_B| = |K| − |K_A| ≤ |X| − 1"},
 {id:"e",pts:1,q:"Folgern Sie den Satz von Hall.",steps:["d) widerspricht der Hall-Bedingung |N(X)| ≥ |X| ⇒ Annahme falsch ⇒ τ(G) ≥ |A|.","König: ν = τ ≥ |A|; mit a): ν(G) = |A|."],answer:"Widerspruch ⇒ τ ≥ |A| ⇒ ν = |A|."}
]},
{id:"7",title:"k-Matching",topic:"k5",img:"img/k26b_graph.png",parts:[
 {id:"a",pts:3,q:"Widerlegen: Es gibt ε > 0 mit ν₂(G) ≤ (3 − ε)ν(G) für alle G.",steps:["G = K₃ (Dreieck): ν = 1 (zwei Kanten teilen immer einen Knoten), ν₂ = 3 (ganzes Dreieck, jeder Knoten Grad 2).","Für jedes ε > 0: 3 ≤ (3 − ε)·1 ist falsch."],answer:"K₃: ν₂ = 3 = 3ν"},
 {id:"b",pts:5,q:"ν, ν₂, τ im abgebildeten Graphen (Fünfeck mit zwei Pendelknoten, innen ein K₄ mit Verbindung zum Fünfeck).",
  steps:["11 Knoten ⇒ ν ≤ 5. Matching: beide Pendelkanten, eine Fünfeckkante unten, zwei disjunkte K₄-Kanten ⇒ ν = 5.","ν₂: Gradsumme ≤ 2·9 + 1 + 1 = 20 ⇒ ν₂ ≤ 10. 10 würde verlangen, dass beide Pendelkanten genutzt werden und alle 9 anderen Knoten Grad 2 haben – dann sind die beiden Fünfeckknoten mit Pendel voll, die Spitze muss beide nutzen, und der untere linke Knoten bekommt keinen zweiten Partner ⇒ unmöglich. 9 ist erreichbar (z.B. Pendelkanten, Spitze an beide, untere Kante, 4-Kreis im K₄) ⇒ ν₂ = 9.","τ: Der K₄ braucht 3 Knoten, das (zum K₄ disjunkte) Fünfeck braucht 3 ⇒ τ ≥ 6. Cover der Größe 6: beide Knoten mit Pendel, der untere rechte Fünfeckknoten, 3 Knoten des K₄ ⇒ τ = 6.","(Per Computer-Durchsuchung bestätigt.)"],
  answer:"ν = 5, ν₂ = 9, τ = 6"}
]},
{id:"8",title:"FPTAS",topic:"k5",parts:[
 {id:"a",pts:3,q:"Kann ein FPTAS die Laufzeit O(n⁶ · 2^{4 log(n/ε)}) haben?",steps:["2^{4 log₂(n/ε)} = (2^{log₂(n/ε)})⁴ = (n/ε)⁴.","Laufzeit O(n⁶ · n⁴/ε⁴) = O(n¹⁰ · (1/ε)⁴) – polynomiell in n und 1/ε.","Das passt zur FPTAS-Definition – die Behauptung kann stimmen."],answer:"Ja: O(n¹⁰/ε⁴) ist polynomiell in n und 1/ε."},
 {id:"b",pts:5,q:"Zeigen Sie: Es gibt ein FPTAS für Max-Flow.",steps:["Der Algorithmus ignoriert ε und berechnet mit Edmonds-Karp einen maximalen Fluss exakt.","Güte: |f| = OPT ≥ (1−ε)·OPT für jedes ε > 0.","Laufzeit: O(|V|·|E|²), polynomiell in der Eingabelänge und (trivial) in 1/ε."],answer:"Exakter Polynomialzeitalgorithmus = FPTAS."}
]},
{id:"9",title:"NP-Vollständigkeit",topic:"k1",parts:[
 {id:"a",pts:2,q:"Zeigen Sie: S unabhängig ⇔ S̄ = V∖S ist Knotenüberdeckung.",steps:["S unabhängig ⇔ keine Kante hat beide Endpunkte in S ⇔ jede Kante hat mindestens einen Endpunkt in V∖S ⇔ V∖S ist ein Vertex Cover."],answer:"Äquivalenzkette über „beide Endpunkte in S“."},
 {id:"b",pts:3,q:"VERTEX-COVER ∈ NP mit Zertifikatscharakterisierung.",steps:["Zertifikat: C ⊆ V (Liste von ≤ |V| Knoten) – polynomiell.","Verifizierer: prüft |C| ≤ k und für jede Kante {u,v}, ob u ∈ C oder v ∈ C.","Laufzeit O(|V| + |E|·|V|) – polynomiell."],answer:"Zertifikat = Cover-Menge."},
 {id:"c",pts:4,q:"Reduzieren Sie INDEPENDENT-SET auf VERTEX-COVER.",steps:["(G, k) ↦ (G, |V| − k) – offensichtlich polynomiell.","G hat unabhängige Menge S mit |S| ≥ k ⇔ (nach a) V∖S ist Vertex Cover mit |V∖S| ≤ |V| − k."],answer:"(G,k) ↦ (G, |V| − k)"}
]}
]});
