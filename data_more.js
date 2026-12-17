// Übungsblätter WiSe 2026/27 (ausgewählte Aufgaben mit Lösungsweg) und Schnelltest
window.EXERCISES = [
{sheet:2,items:[
 {id:"u2-1",title:"2.1 HC ∈ P? HC ∉ P?",topic:"k1",q:"Wahr, falsch oder ungeklärt: (i) HC ∈ P, (ii) HC ∉ P.",
  steps:["HC ist NP-vollständig.","HC ∈ P wäre gleichbedeutend mit P = NP, HC ∉ P mit P ≠ NP.","Die P-vs-NP-Frage ist offen."],answer:"Beides ungeklärt."},
 {id:"u2-2",title:"2.2 Transitivität von ≤ₚ",topic:"k1",q:"a) L₁ ≤ₚ L₂, L₂ ≤ₚ L₃ ⇒ L₁ ≤ₚ L₃. b) L₁ ≤ₚ L₂, L₂ ∈ P ⇒ L₁ ∈ P.",
  steps:["a) f: L₁→L₂ in Zeit p, g: L₂→L₃ in Zeit q. g∘f: x ∈ L₁ ⇔ f(x) ∈ L₂ ⇔ g(f(x)) ∈ L₃.","Laufzeit: |f(x)| ≤ p(|x|) (mehr kann man in p Schritten nicht schreiben) ⇒ Gesamtzeit p(|x|) + q(p(|x|)), ein Polynom.","b) Algorithmus: berechne f(x), entscheide f(x) ∈ L₂ mit dem P-Algorithmus. Laufzeit wie oben polynomiell."],answer:"g∘f ist eine Polynomialzeitreduktion."},
 {id:"u2-4",title:"2.4 Aufspannender Baum ∈ P",topic:"k1",q:"Zeigen Sie: Π_spann = {G : G hat einen aufspannenden Baum} ∈ P.",
  steps:["G hat einen aufspannenden Baum ⇔ G ist zusammenhängend (⇒ Baum verbindet alles; ⇐ BFS-Baum).","Algorithmus: BFS/DFS von einem Knoten, prüfe, ob alle Knoten erreicht werden.","Laufzeit O(|V| + |E|)."],answer:"Zusammenhangstest per BFS."}
]},
{sheet:3,items:[
 {id:"u3-1",title:"3.1 Fehlerhafte Reduktionen",topic:"k1",q:"f₁(G,k) = K₂ falls ω(G) ≥ k, sonst K₃. f₂(G,k) = G. Warum ist keine eine polynomielle Reduktion CLIQUE → 2-Färbbarkeit (P ≠ NP)?",
  steps:["f₁ ist korrekt (K₂ ist 2-färbbar, K₃ nicht), aber um f₁ zu berechnen, muss man CLIQUE entscheiden – das geht (bei P ≠ NP) nicht in Polynomialzeit.","f₂ ist polynomiell, aber nicht korrekt: (K₃, 3) ∈ CLIQUE, aber K₃ ist nicht 2-färbbar. (Allgemein: 2-Färbbarkeit ∈ P, eine korrekte Reduktion würde P = NP liefern.)"],answer:"f₁ nicht polynomiell, f₂ nicht korrekt."},
 {id:"u3-2",title:"3.2 Hamiltonpfad ist NP-vollständig",topic:"k1",q:"a) HP ∈ NP. b) Reduktion HK → HP. c) Korrektheit.",
  steps:["a) Zertifikat: Knotenfolge; prüfe, dass jeder Knoten genau einmal vorkommt und aufeinanderfolgende Knoten adjazent sind.","b) Wähle einen Knoten v. Füge v' hinzu mit denselben Nachbarn wie v, außerdem Knoten s mit Kante {s,v} und t mit Kante {t,v'}. Polynomiell.","c) „⇒“: Hamiltonkreis v, u₂, …, u_n, v: der Pfad s, v, u₂, …, u_n, v', t ist hamiltonsch (u_n ist Nachbar von v, also von v').","„⇐“: s und t haben Grad 1, sind also Endpunkte eines Hamiltonpfads: s, v, …, v', t. Ersetzt man v' durch v, schließt sich der Kreis in G."],answer:"Knoten duplizieren + zwei Pendelknoten."},
 {id:"u3-3",title:"3.3 Primzahltest und Codierung",topic:"k1",q:"a) PRIME in O(√n). b) Ist das polynomiell? c) Schwierigkeit bei PRIME ∈ NP?",
  steps:["a) Teste alle d = 2 … ⌊√n⌋ auf d | n. Korrekt: Hat n einen Teiler d mit 1 < d < n, so auch einen ≤ √n (d·(n/d) = n).","b) Eingabelänge ℓ = ⌈log₂(n+1)⌉ ⇒ √n = 2^{ℓ/2}: exponentiell, also nicht polynomiell.","c) Ein Zertifikat für „n ist prim“ ist nicht offensichtlich (für „nicht prim“ reicht ein Teiler – das zeigt PRIME ∈ coNP). Pratt-Zertifikate bzw. AKS (PRIME ∈ P) lösen das."],answer:"√n ist exponentiell in der Bitlänge."}
]},
{sheet:4,items:[
 {id:"u4-1",title:"4.1 HP → HK",topic:"k1",q:"Reduktion vom Hamiltonpfad- auf das Hamiltonkreisproblem.",steps:["f(G): füge einen neuen Knoten u hinzu, der zu allen Knoten adjazent ist.","Hamiltonpfad a … b in G ⇔ Hamiltonkreis a … b, u, a in f(G)."],answer:"Universellen Knoten hinzufügen."},
 {id:"u4-2",title:"4.2 CLIQUE → HALF-CLIQUE",topic:"k1",q:"L = {G : G enthält eine Clique der Größe |V|/2} ist NP-vollständig.",
  steps:["L ∈ NP: Zertifikat = Knotenmenge der Größe |V|/2, Clique prüfen.","Reduktion (G,k), n = |V|: Ist k ≤ n/2, füge n − 2k neue Knoten hinzu, die mit allen Knoten (auch untereinander) verbunden sind: n' = 2n − 2k, Hälfte n − k = k + (n − 2k).","Ist k > n/2, füge 2k − n isolierte Knoten hinzu: n' = 2k, Hälfte = k.","Korrektheit: Universelle Knoten vergrößern jede Clique um genau n − 2k; isolierte Knoten liegen in keiner Clique der Größe ≥ 2."],answer:"Auffüllen mit universellen bzw. isolierten Knoten."},
 {id:"u4-3",title:"4.3 SET COVER → DOMINATING SET",topic:"k1",q:"Beweisen Sie Set Cover ≤ₚ Dominating Set.",
  steps:["Graph: ein Knoten sᵢ pro Menge, ein Knoten u pro Element. Alle Mengenknoten paarweise verbunden (Clique). Kante {sᵢ, u} ⇔ u ∈ Sᵢ. Gleiches k.","„⇒“: Überdeckung I ⇒ D = {sᵢ : i ∈ I} dominiert: Mengenknoten über die Clique, Elemente über ihre Menge.","„⇐“: Dominating Set D, |D| ≤ k. Ersetze jeden Elementknoten u ∈ D durch einen Mengenknoten sᵢ mit u ∈ Sᵢ – D bleibt dominierend und nicht größer. Die Mengen in D überdecken alle Elemente."],answer:"Mengen als Clique, Elemente als Blätter."},
 {id:"u4-4",title:"4.4 Jedes L ∈ P reduziert auf jede nicht-triviale Sprache",topic:"k1",q:"L₁ ∈ P, ∅ ≠ L₂ ≠ Σ*. Zeigen Sie L₁ ≤ₚ L₂.",steps:["Wähle y ∈ L₂ und z ∉ L₂ (existieren, da nicht trivial).","f(x) = y, falls x ∈ L₁ (polynomiell entscheidbar), sonst z.","x ∈ L₁ ⇔ f(x) ∈ L₂."],answer:"Fester Ja- und Nein-Repräsentant."},
 {id:"u4-5",title:"4.5 Petersen-Graph",topic:"k1",q:"a) χ = 3, b) ω = 2, c) kein Hamiltonkreis.",
  steps:["a) Er enthält einen 5-Kreis (ungerade) ⇒ nicht 2-färbbar; eine 3-Färbung lässt sich angeben ⇒ χ = 3.","b) Es gibt Kanten, aber keine Dreiecke (Taillenweite 5) ⇒ ω = 2.","c) Ein Hamiltonkreis nutzt 10 Kanten; die übrigen 5 bilden ein perfektes Matching. Die Kreiskanten zwischen äußerem und innerem Ring sind gerade viele (≥ 2). Fallunterscheidung (2 oder 4 Speichen) führt jeweils zu einem Kreis der Länge ≤ 4 – Widerspruch zur Taillenweite 5."],answer:"χ = 3, ω = 2, nicht hamiltonsch."}
]},
{sheet:5,items:[
 {id:"u5-1",title:"5.1 3-SAT → 3-COLOR",topic:"k1",q:"Gadgets T, F, B; Variablen-Gadgets; Klausel-Gadget aus zwei OR-Gadgets.",
  steps:["a) T, F, B bilden ein Dreieck ⇒ drei verschiedene Farben.","b) xᵢ, x̄ᵢ sind mit B und miteinander verbunden ⇒ sie bekommen die beiden Farben ≠ Farbe(B), also {Farbe(T), Farbe(F)}. xᵢ = wahr ⇔ xᵢ hat die Farbe von T.","c) Das OR-Gadget lässt seinen Ausgang nur dann T-farbig zu, wenn ein Eingang T-farbig ist. Der Ausgang der Klausel ist mit F und B verbunden ⇒ muss T-farbig sein ⇒ mindestens ein Literal wahr."],answer:"Farbe von T = wahr."},
 {id:"u5-3",title:"5.3 Entscheidbar ⇔ L und L̄ aufzählbar",topic:"k2",q:"Beweisen Sie die Charakterisierung.",steps:["⇒: Entscheider für L hält immer; er semi-entscheidet L, der vertauschte Entscheider semi-entscheidet L̄.","⇐: M₁ für L, M₂ für L̄. Simuliere abwechselnd je einen Schritt. Jedes x liegt in L oder L̄, also hält eine der beiden. Hält M₁: akzeptieren, hält M₂: verwerfen."],answer:"Parallele Simulation."},
 {id:"u5-4",title:"5.4 Jedes L ∈ NP ist entscheidbar",topic:"k2",q:"Zeigen oder widerlegen.",steps:["Wahr. Probiere alle Zertifikate y mit |y| ≤ p(|x|) durch (endlich viele) und rufe V(x,y) auf.","Endet immer (in Zeit 2^{O(p(|x|))}·poly) ⇒ entscheidbar."],answer:"Wahr – Brute Force über Zertifikate."}
]},
{sheet:6,items:[
 {id:"u6-1",title:"6.1 Halten vs. Akzeptieren",topic:"k2",q:"L = {⟨M⟩ : M akzeptiert ε}. Zeigen Sie H_ε ≤ L.",steps:["⟨M⟩ ↦ ⟨M'⟩: M' simuliert M auf ε und akzeptiert, sobald M hält (egal wie).","M hält auf ε ⇔ M' akzeptiert ε.","Folgerung: L ist unentscheidbar."],answer:"Bei Halten akzeptieren."},
 {id:"u6-2",title:"6.2 H ≤ H_ε und H_ε ≤ H",topic:"k2",q:"Zeigen Sie beide Reduktionen.",steps:["H ≤ H_ε: ⟨M⟩w ↦ ⟨M_w⟩; M_w schreibt w aufs Band und simuliert M. M hält auf w ⇔ M_w hält auf ε.","H_ε ≤ H: ⟨M⟩ ↦ ⟨M⟩ε (gleiche Maschine, leere Eingabe)."],answer:"Eingabe fest „einbauen“."},
 {id:"u6-3",title:"6.3 Dreierfolgen in π",topic:"k2",q:"L = {k : es gibt eine Folge von k Dreien in π}. Entscheidbar?",steps:["Fall 1: Für jedes k gibt es eine k-Folge ⇒ L = alle Zahlen: entscheidbar.","Fall 2: Es gibt ein größtes K ⇒ L = {0, …, K}: entscheidbar (Vergleich mit K).","In beiden Fällen existiert ein Entscheider – wir wissen nur nicht, welcher (nichtkonstruktiv)."],answer:"Entscheidbar."},
 {id:"u6-5",title:"6.5 Alle Zustände durchlaufen",topic:"k2",q:"L_II = {⟨M⟩w : M durchläuft auf w alle Zustände}. Entscheidbar?",steps:["Unentscheidbar: Reduktion H ≤ L_II.","⟨M⟩w ↦ ⟨M'⟩w: M' simuliert M; statt zu halten, schreibt M' ein Sondersymbol # und durchläuft danach gezielt alle ihre Zustände (über Übergänge auf #), zuletzt einen Stoppzustand, der nur so erreichbar ist.","M hält auf w ⇔ M' besucht alle Zustände.","Rice ist hier NICHT anwendbar (Eigenschaft der Maschine, nicht der Funktion)."],answer:"Unentscheidbar, Reduktion vom Halteproblem."}
]},
{sheet:7,items:[
 {id:"u7-1",title:"7.1 L r.a. ⇔ L ≤ H",topic:"k2",q:"Mit universeller TM.",steps:["⇐: H ist r.a. (U simulieren, bei Halten akzeptieren); aus L ≤ H folgt L r.a.","⇒: M_L semi-entscheidet L; modifiziere sie, sodass sie endlos läuft statt zu verwerfen. f(x) = ⟨M_L⟩x: x ∈ L ⇔ M_L hält auf x."],answer:"f(x) = ⟨M_L⟩x"},
 {id:"u7-2",title:"7.2 „Hält auf keiner Eingabe“ ist nicht r.a.",topic:"k2",q:"L = {⟨M⟩ : M hält auf keiner Eingabe}.",steps:["L̄ = {⟨M⟩ : M hält auf mindestens einer Eingabe} ist r.a.: Dovetailing über alle (Wort, Schrittzahl)-Paare.","L̄ ist unentscheidbar (Rice: S = {f : dom f ≠ ∅}).","Wäre L r.a., wären L und L̄ r.a. ⇒ L entscheidbar ⇒ L̄ entscheidbar. Widerspruch."],answer:"Komplement r.a. + unentscheidbar."},
 {id:"u7-3",title:"7.3 Rice: „hält nur auf ε“",topic:"k2",q:"L = {⟨M⟩ : M hält nur auf ε}. a) L unentscheidbar, b) L̄ unentscheidbar.",steps:["a) S = {f : dom f = {ε}}. Funktion „1 auf ε, sonst undefiniert“ ∈ S; konstante 1 ∉ S ⇒ Rice.","b) L̄ = L(F∖S) mit F∖S ebenfalls nicht leer und ≠ F (dieselben Beispiele vertauscht) ⇒ Rice."],answer:"S und F∖S sind beide nicht trivial."},
 {id:"u7-4",title:"7.4 Konkatenation r.a. Sprachen",topic:"k2",q:"L₁, L₂ r.a. ⇒ L₁ ∘ L₂ r.a.?",steps:["Wahr. Bei Eingabe x: Für alle Zerlegungen x = uv (|x|+1 viele) simuliere parallel (Dovetailing über Schrittzahlen) M₁ auf u und M₂ auf v.","Halten beide für eine Zerlegung: akzeptieren. Ist x ∉ L₁∘L₂, läuft die Maschine endlos – erlaubt."],answer:"Ja, per Dovetailing."}
]},
{sheet:8,items:[
 {id:"u8-2",title:"8.2 Ohne Rückwärtskanten",topic:"k3",q:"Liefert Ford-Fulkerson nur mit Vorwärtskanten immer einen Max-Fluss?",steps:["Nein. Netzwerk: s→a, s→b, a→b, a→t, b→t, alle Kapazität 1.","Wählt man zuerst s→a→b→t, sind a→b und b→t sowie s→a voll; einziger Vorwärtsrest: s→b, aber b→t ist voll ⇒ Stopp bei Wert 1.","Maximum ist 2 (s→a→t, s→b→t); erst die Rückwärtskante b→a findet s→b→a→t."],answer:"Gegenbeispiel mit Diagonale a→b."},
 {id:"u8-4",title:"8.4 Bipartites Matching mit Flüssen",topic:"k3",q:"Maximum-Matching in bipartiten Graphen per Ford-Fulkerson.",steps:["Netzwerk: s→a (1) für a ∈ A, a→b (1) für {a,b} ∈ E, b→t (1).","Ganzzahliger Max-Fluss ⇒ Kanten mit Fluss 1 zwischen A und B bilden ein Matching gleicher Größe; umgekehrt liefert jedes Matching einen Fluss.","Laufzeit: ≤ |V| Augmentierungen à O(|E|) ⇒ O(|V||E|)."],answer:"Max-Fluss = Max-Matching."}
]},
{sheet:9,items:[
 {id:"u9-1",title:"9.1 Defekter Hydrant",topic:"k3",q:"k Rohre (Kapazität 1) abdichten, sodass der Max-Fluss L' minimal wird, in O(|V|·|E|).",steps:["Berechne einen Max-Fluss L (Ford-Fulkerson; jede Augmentierung +1, L ≤ deg(s) ≤ |V|, je O(|E|) ⇒ O(|V||E|)).","Bestimme den minimalen Schnitt (von s im Residualgraphen erreichbare Knoten) – er besteht aus genau L Kanten.","Dichte min(k, L) Kanten dieses Schnittes ab. Dann L' = max(L − k, 0).","Optimal: Das Entfernen einer Kante senkt den Max-Fluss um höchstens 1 (Kapazität 1) ⇒ L' ≥ L − k."],answer:"L' = max(L − k, 0)"},
 {id:"u9-2",title:"9.2 L₁-Kugel",topic:"k4",q:"B_α = {x : Σ|xᵢ| ≤ α}: Polyeder? B₁∖B_{1/2} konvex? co(K)? Ecken?",steps:["B_α = {x : Σ σᵢxᵢ ≤ α für alle σ ∈ {±1}ⁿ} – 2ⁿ lineare Ungleichungen ⇒ Polyeder.","K = B₁∖B_{1/2}: (1,0) und (−1,0) ∈ K, Mittelpunkt 0 ∉ K ⇒ nicht konvex.","co(K) = B₁: K enthält die Ecken ±eᵢ von B₁, und B₁ ist konvex.","Ecken: ±eᵢ ⇒ 2n (für n = 2: 4)."],answer:"Polyeder, nicht konvex, co(K) = B₁, 2n Ecken."},
 {id:"u9-3",title:"9.3 Endlich viele Optima?",topic:"k4",q:"Gibt es ein LP mit mindestens zwei, aber endlich vielen Optima?",steps:["Nein. Sind x ≠ y optimal, so ist jede Konvexkombination λx + (1−λ)y zulässig und optimal.","Das sind unendlich viele Punkte."],answer:"Widerlegt."},
 {id:"u9-4",title:"9.4 Dual berechnen",topic:"k4",q:"max 2x₁ − 5x₂ + 4x₃; 7x₁ + 2x₂ − 2x₃ ≤ −4; −x₂ + 5x₃ ≤ 3; x ≥ 0.",steps:["A = ((7, 2, −2), (0, −1, 5)), b = (−4, 3), c = (2, −5, 4).","min −4y₁ + 3y₂ s.d. 7y₁ ≥ 2; 2y₁ − y₂ ≥ −5; −2y₁ + 5y₂ ≥ 4; y ≥ 0."],answer:"min −4y₁ + 3y₂, Aᵀy ≥ c, y ≥ 0"}
]},
{sheet:10,items:[
 {id:"u10-2",title:"10.2 Dual ohne zulässige Lösung",topic:"k4",q:"max x₁ s.t. x₁ − x₂ ≤ 2, x ≥ 0. Widerlegen: (DP) ist zulässig.",steps:["(DP): min 2y s.d. y ≥ 1 (Spalte x₁), −y ≥ 0 (Spalte x₂), y ≥ 0.","y ≥ 1 und y ≤ 0 widersprechen sich ⇒ unzulässig.","Passend dazu ist (LP) unbeschränkt (x₂ = x₁ − 2, x₁ → ∞)."],answer:"(DP) ist unzulässig."},
 {id:"u10-3",title:"10.3 Maximum-Matching als LP",topic:"k4",q:"a) ILP, b) OPT* ≥ OPT, c) Dual der Relaxierung.",steps:["a) max Σₑ xₑ s.d. Σ_{e∋v} xₑ ≤ 1 für alle v (d.h. Aᵀx ≤ 1), xₑ ∈ {0,1}.","b) Jede ILP-Lösung ist LP-zulässig; Maximum über größere Menge ⇒ OPT* ≥ OPT.","c) min Σᵥ yᵥ s.d. y_u + y_v ≥ 1 für jede Kante {u,v}, y ≥ 0 – die LP-Relaxierung von Vertex Cover! (Daher ν ≤ ν* = τ* ≤ τ.)"],answer:"Dual = fraktionales Vertex Cover."},
 {id:"u10-4",title:"10.4 Optimalität durch Dualität",topic:"k4",q:"max x₁ − 16x₂; 2x₁ ≤ 64; 4x₁ + 32x₂ ≥ 128; 8x₁ ≤ 256; x₁ ≥ 0, x₂ ∈ ℝ.",steps:["Standardform: x₂ = x₂⁺ − x₂⁻; zweite Zeile ·(−1): −4x₁ − 32x₂⁺ + 32x₂⁻ ≤ −128.","Dual: min 64y₁ − 128y₂ + 256y₃ s.d. 2y₁ − 4y₂ + 8y₃ ≥ 1; −32y₂ ≥ −16; 32y₂ ≥ 16; y ≥ 0 (⇒ y₂ = ½).","(32, 0): 64 ≤ 64, 128 ≥ 128, 256 ≤ 256 ✓, Wert 32. (3/2, 1/2, 0): 3 − 2 = 1 ≥ 1 ✓, y₂ = ½ ✓, Wert 96 − 64 = 32.","Beide zulässig mit gleichem Wert 32 ⇒ beide optimal."],answer:"Optimalwert 32 auf beiden Seiten."}
]}
];

// Schnelltest: Aussagen wahr/falsch
window.QUIZ = [
{t:"k1",s:"P ⊆ NP.",v:true,e:"Ein Polynomialzeit-Entscheider ist ein Verifizierer, der das Zertifikat ignoriert."},
{t:"k1",s:"Ist L NP-vollständig und L ∈ P, so gilt P = NP.",v:true,e:"Jedes NP-Problem reduziert auf L, und L ist polynomiell lösbar."},
{t:"k1",s:"Um zu zeigen, dass L NP-schwer ist, reduziert man L auf SAT.",v:false,e:"Umgekehrt: SAT (oder ein anderes NP-schweres Problem) ≤ₚ L."},
{t:"k1",s:"2-COLOR ist NP-vollständig.",v:false,e:"2-Färbbarkeit = Bipartitheit, per BFS in Linearzeit (außer P = NP)."},
{t:"k1",s:"Der Test aller Teiler bis √n ist ein Polynomialzeitalgorithmus für PRIME.",v:false,e:"√n = 2^{ℓ/2} bei Eingabelänge ℓ = log n – exponentiell."},
{t:"k1",s:"Aus L₁ ≤ₚ L₂ folgt L̄₁ ≤ₚ L̄₂.",v:true,e:"Dieselbe Funktion: x ∉ L₁ ⇔ f(x) ∉ L₂."},
{t:"k1",s:"Für jeden Graphen gilt χ(G) ≤ ω(G).",v:false,e:"Umgekehrt ω ≤ χ. Petersen-Graph: ω = 2 < 3 = χ."},
{t:"k1",s:"S ist unabhängig genau dann, wenn V∖S ein Vertex Cover ist.",v:true,e:"Keine Kante innerhalb S ⇔ jede Kante hat Endpunkt außerhalb S."},
{t:"k1",s:"P = coP.",v:true,e:"Akzeptieren und Verwerfen vertauschen."},
{t:"k2",s:"Jede entscheidbare Sprache ist rekursiv aufzählbar.",v:true,e:"Der Entscheider semi-entscheidet sie auch."},
{t:"k2",s:"Jede rekursiv aufzählbare Sprache ist entscheidbar.",v:false,e:"H ist r.a., aber unentscheidbar."},
{t:"k2",s:"H̄_ε ist rekursiv aufzählbar.",v:false,e:"Sonst wären H_ε und H̄_ε r.a. ⇒ H_ε entscheidbar."},
{t:"k2",s:"Mit dem Satz von Rice kann man zeigen, dass „M hat genau 7 Zustände“ unentscheidbar ist.",v:false,e:"Rice betrifft nur Eigenschaften der berechneten Funktion. Diese Eigenschaft ist sogar entscheidbar (Gödelnummer lesen)."},
{t:"k2",s:"Aus H_ε ≤ L folgt, dass L unentscheidbar ist.",v:true,e:"Wäre L entscheidbar, dann auch H_ε."},
{t:"k2",s:"Aus L ≤ H_ε folgt, dass L unentscheidbar ist.",v:false,e:"Es folgt nur: L ist semi-entscheidbar. Auch ∅ ≤ H_ε."},
{t:"k2",s:"Jede Sprache in NP ist entscheidbar.",v:true,e:"Alle Zertifikate durchprobieren."},
{t:"k2",s:"Ist L ≤ H und L̄ ≤ H, so ist L entscheidbar.",v:true,e:"L und L̄ sind beide r.a."},
{t:"k2",s:"Die überall undefinierte Funktion ist nicht berechenbar.",v:false,e:"Eine TM, die nie hält, berechnet sie (partiell)."},
{t:"k3",s:"Die Kapazität eines Schnitts zählt Kanten in beide Richtungen.",v:false,e:"Nur Kanten von S nach T."},
{t:"k3",s:"Edmonds-Karp läuft in O(|V|·|E|²).",v:true,e:"Kürzeste augmentierende Pfade per BFS."},
{t:"k3",s:"Ford-Fulkerson ist bei ganzzahligen Kapazitäten immer polynomiell.",v:false,e:"Die Iterationszahl kann vom Wert der Kapazitäten abhängen (pseudopolynomiell)."},
{t:"k3",s:"Bei ganzzahligen Kapazitäten gibt es einen ganzzahligen maximalen Fluss.",v:true,e:"Ganzzahligkeitssatz."},
{t:"k3",s:"Ein Fluss ist maximal, wenn es im Residualgraphen keinen s-t-Pfad mehr gibt.",v:true,e:"Max-Flow/Min-Cut-Theorem."},
{t:"k3",s:"Sind alle Kapazitäten ungerade, ist der Max-Fluss ungerade.",v:false,e:"Zwei parallele Pfade mit Kapazität 1 ⇒ Fluss 2."},
{t:"k4",s:"Jedes Polytop ist ein Polyeder.",v:true,e:"Polytop = beschränktes Polyeder."},
{t:"k4",s:"Die Vereinigung zweier Polyeder ist ein Polyeder.",v:false,e:"[0,1] ∪ [2,3] ist nicht konvex."},
{t:"k4",s:"Ein unbeschränkter Streifen {1 ≤ x₂ ≤ 2} hat Extremalpunkte.",v:false,e:"Er enthält Geraden – jeder Punkt ist Mittelpunkt zweier anderer."},
{t:"k4",s:"Sind x primal und y dual zulässig, gilt cᵀx ≤ bᵀy (max-Primal).",v:true,e:"Schwacher Dualitätssatz."},
{t:"k4",s:"Ein LP kann genau zwei optimale Lösungen haben.",v:false,e:"Mit zwei Optima ist die ganze Strecke dazwischen optimal."},
{t:"k4",s:"Ist das primale LP unbeschränkt, ist das duale unzulässig.",v:true,e:"Sonst wäre jede duale Lösung eine obere Schranke."},
{t:"k4",s:"Der Simplex-Algorithmus hat polynomielle Worst-Case-Laufzeit.",v:false,e:"Worst case exponentiell (Klee-Minty); polynomiell sind Ellipsoid/Innere Punkte."},
{t:"k5",s:"In jedem Graphen gilt ν(G) ≤ τ(G).",v:true,e:"Jede Matchingkante braucht einen eigenen Cover-Knoten."},
{t:"k5",s:"In jedem Graphen gilt ν(G) = τ(G).",v:false,e:"Nur in bipartiten Graphen (König). K₃: ν = 1, τ = 2."},
{t:"k5",s:"Tree-TSP ist eine 2-Approximation – auch ohne Dreiecksungleichung.",v:false,e:"Die Short-Cuts brauchen die Dreiecksungleichung."},
{t:"k5",s:"Rundet man die VC-LP-Lösung bei ½, erhält man eine 2-Approximation.",v:true,e:"|T| ≤ 2τ* ≤ 2τ."},
{t:"k5",s:"Eine Laufzeit O(n²·2^{1/ε}) ist mit einem FPTAS vereinbar.",v:false,e:"2^{1/ε} ist exponentiell in 1/ε (das wäre nur ein PTAS)."},
{t:"k5",s:"Für K₃ gilt ν₂ = 3·ν.",v:true,e:"ν = 1, ν₂ = 3."},
{t:"k5",s:"Der KMB-Algorithmus liefert einen Steinerbaum mit Güte 2(1 − 1/b).",v:true,e:"b = Anzahl Blätter."},
{t:"k6",s:"Bubble Sort braucht im Best Case Θ(n²) Vergleiche.",v:false,e:"Θ(n): eine Phase ohne Vertauschung, dann Abbruch."},
{t:"k6",s:"Merge Sort braucht auf jeder Eingabe Θ(n log n).",v:true,e:"Die Aufteilung ist unabhängig von der Eingabe."},
{t:"k6",s:"Quicksort mit erstem Element als Pivot ist auf sortierten Listen am schnellsten.",v:false,e:"Gerade dort Θ(n²)."},
{t:"k6",s:"Merge Sort ruft merge bei n = 8 genau 7-mal auf.",v:true,e:"4 + 2 + 1 = n − 1."},
{t:"k6",s:"Insertion Sort braucht auf einer absteigend sortierten Liste n(n−1)/2 Vergleiche.",v:true,e:"Jedes Element muss ganz nach vorne."},
{t:"k6",s:"Vergleichsbasiertes Sortieren geht im Worst Case in O(n).",v:false,e:"Untere Schranke Ω(n log n) (Entscheidungsbaum)."},
{t:"k6",s:"Selection Sort macht nur n − 1 Vertauschungen.",v:true,e:"Eine Vertauschung pro Phase."}
];
