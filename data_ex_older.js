// Übungsblätter WiSe 2025/26 und WiSe 2024/25 (Aufgaben mit Lösungsweg)
// 25/26: Blätter 3–13 nach den offiziellen Musterlösungen ("Vorstellung"), Blatt 2 selbst ausgearbeitet.
// 24/25: keine Musterlösungen; gleiche Aufgaben wie 25/26 übernehmen deren Lösung, neue sind selbst ausgearbeitet.
{
const X = (id, title, topic, q, steps, answer, extra) => Object.assign({id, title, topic, q, steps, answer}, extra || {});

window.EXERCISES_2526 = [
{sheet:2,items:[
 X("v2-1","2.1 Intuition zur Komplexität","k1","a) Wahr/falsch/ungeklärt: (i) HC ∈ P. (ii) Wenn CLIQUE in exponentieller Zeit auf das Zusammenhangsproblem reduziert werden kann, ist NP ⊆ P bewiesen. b) L₂ ∈ NP, L₃ ∈ P, L₁ ≤ₚ L₂ ∩ L₃. Zeigen Sie L₁ ∈ NP.",
  ["(i) ungeklärt: HC ist NP-vollständig, HC ∈ P ⇔ P = NP – offen.",
   "(ii) falsch: Eine Reduktion in <i>exponentieller</i> Zeit sagt nichts. Man könnte in der Reduktion CLIQUE einfach selbst lösen (exponentiell) und dann eine passende Ja-/Nein-Instanz ausgeben. Nur polynomielle Reduktionen übertragen P.",
   "b) Schritt 1: L, L′ ∈ NP ⇒ L ∩ L′ ∈ NP. Zertifikat für x ∈ L ∩ L′ ist das Paar (c, c′) der beiden Zertifikate; Verifizierer prüft beide – polynomiell. L₃ ∈ P ⊆ NP, also L₂ ∩ L₃ ∈ NP.",
   "Schritt 2: NP ist abgeschlossen unter ≤ₚ: Für x berechne f(x) (polynomiell, |f(x)| polynomiell), verifiziere f(x) ∈ L₂ ∩ L₃ mit dem Zertifikat. Also L₁ ∈ NP."],
  "(i) ungeklärt, (ii) falsch, b) L₁ ∈ NP über Schnitt- und Reduktionsabschluss."),
 X("v2-2","2.2 2-Coloring ∈ P","k1","Zeigen Sie 2-Coloring ∈ P.",
  ["G ist 2-färbbar ⇔ G ist bipartit (Farbklassen = Bipartition).","Bipartitheitstest per BFS in O(n + m): färbe Schichten abwechselnd; Konflikt (Kante innerhalb einer Schicht) ⇔ ungerader Kreis.","Ausgabe: ja/nein in Polynomialzeit."],
  "Bipartitheitstest in O(n + m)."),
 X("v2-3","2.3 Kantenmaximal kreisfrei ⇔ Baum","k1","G kanten-maximal kreisfrei ⇔ G ist Baum.",
  ["„⇒“: G ist kreisfrei. Angenommen nicht zusammenhängend: u, w in verschiedenen Komponenten. Dann schließt die Kante {u,w} keinen Kreis (es gibt keinen u-w-Pfad) – Widerspruch zur Maximalität. Also Baum.",
   "„⇐“: Baum T ist kreisfrei. Für jede neue Kante {u,w} gibt es schon einen u-w-Pfad in T (zusammenhängend); Pfad + Kante = Kreis. Also kantenmaximal."],
  "Zusammenhang ⇔ jede zusätzliche Kante schließt einen Kreis."),
 X("v2-4","2.4 Aufspannender Baum ∈ P","k1","Π_spann ∈ P.",
  ["G hat aufspannenden Baum ⇔ G zusammenhängend.","BFS/DFS ab beliebigem Knoten, prüfe ob alle erreicht – O(n + m)."],"Zusammenhangstest.")
]},
{sheet:3,items:[
 X("v3-1","3.1 Primzahltests","k1","a) PRIME in O(√n). b) Folgt PRIME ∈ P? c) Schwierigkeit bei PRIME ∈ NP?",
  ["a) Teste alle d = 2, …, ⌊√n⌋ auf d | n. Hat n einen Teiler, dann auch einen ≤ √n (n = a·b ⇒ min(a,b) ≤ √n). O(√n) Divisionen.",
   "b) Nein! Die Eingabelänge ist ℓ = log n Bits. √n = 2^{ℓ/2} ist <b>exponentiell</b> in ℓ (pseudopolynomiell). Das zeigt PRIME ∈ P nicht (dass PRIME ∈ P gilt, ist der AKS-Satz – ein ganz anderer Beweis).",
   "c) Für das <i>Komplement</i> (zusammengesetzt) ist ein Teiler ein kurzes Zertifikat. Für „n ist prim“ fehlt ein offensichtliches kurzes Zertifikat – man bräuchte z. B. Pratt-Zertifikate (Primitivwurzel + rekursive Faktorisierung von n−1)."],
  "a) Probedivision bis √n; b) nein, √n ist exponentiell in log n; c) kein offensichtliches Zertifikat für Primalität."),
 X("v3-2","3.2 Kein DFA für 0ⁿ1ⁿ","k2","Zeigen Sie: Kein DFA entscheidet {0ⁿ1ⁿ}.",
  ["Annahme: DFA A mit k Zuständen. Betrachte die k+1 Wörter 0⁰, 0¹, …, 0ᵏ.","Schubfach: zwei davon, 0ⁱ und 0ʲ (i ≠ j), enden im selben Zustand.","Dann enden auch 0ⁱ1ⁱ und 0ʲ1ⁱ im selben Zustand (gleiche Fortsetzung). Aber 0ⁱ1ⁱ ∈ L, 0ʲ1ⁱ ∉ L – Widerspruch."],
  "Schubfachprinzip / Myhill-Nerode: unendlich viele Äquivalenzklassen."),
 X("v3-3","3.3 Clique der Größe |V|/2 ist NPC","k1","L = {G : G hat Clique der Größe |V(G)|/2} ist NP-vollständig.",
  ["L ∈ NP: Zertifikat = Knotenmenge der Größe n/2, paarweise Adjazenz prüfen O(n²).","Reduktion CLIQUE ≤ₚ L, Eingabe (G, k), n = |V|.","Fall k ≤ n/2: füge n − 2k neue Knoten hinzu, die mit <b>allen</b> Knoten verbunden sind. Neue Größe N = 2n − 2k, Ziel N/2 = n − k = k + (n − 2k). G hat k-Clique ⇔ G′ hat (n−k)-Clique (die neuen Knoten sind in jeder maximalen Clique ergänzbar; eine (n−k)-Clique enthält höchstens n−2k neue, also ≥ k alte Knoten).",
   "Fall k > n/2: füge 2k − n isolierte Knoten hinzu. N = 2k, Ziel N/2 = k; isolierte Knoten helfen nicht.","Beides polynomiell."],
  "NP + Auffüllen mit universellen bzw. isolierten Knoten."),
 X("v3-4","3.4 Graphhomomorphismen","k1","a) HOM(G*,G*) ∈ NP. b) H mit HOM(H,G*) NP-schwer. c) G mit HOM(G*,{G}) = 3-Färbbarkeit. d) HOM({G},G*) in Polynomialzeit.",
  ["a) Zertifikat: die Abbildung f (|V(G)| Einträge). Prüfe für jede Kante vw, ob f(v)f(w) ∈ E(H): O(|E(G)|) Abfragen.",
   "b) H = {K_k : k ∈ ℕ} (ein Graph pro Knotenzahl). Ein Homomorphismus K_k → G ist injektiv (adjazente Knoten nicht auf denselben Knoten, da keine Schleifen) und bildet eine k-Clique. Also HOM(H,G*) = CLIQUE.",
   "c) G = K₃: G → K₃ Homomorphismus ⇔ 3-Färbung (Farbe = Bild).","d) G fest mit k Knoten. Probiere alle |V(H)|ᵏ Abbildungen, prüfe jeweils |E(G)| ≤ k² Kanten: O(nᵏ · k²) – polynomiell, da k konstant."],
  "Zertifikat f; Cliquen; K₃; Brute Force nᵏ.")
]},
{sheet:4,items:[
 X("v4-1","4.1 Hamiltonpfad ist NP-vollständig","k1","a) HP ∈ NP. b) Reduktion HK → HP, polynomiell. c) Korrektheit.",
  ["a) Zertifikat: Knotenfolge. Prüfe: jeder Knoten genau einmal, Nachbarn jeweils adjazent – O(n + m).",
   "b) Wähle Knoten v. Füge Kopie v′ mit N(v′) = N(v) hinzu, sowie Knoten s mit Kante sv und t mit Kante tv′. O(n + m).",
   "c) „⇒“: Hamiltonkreis v, u₂, …, uₙ, v. Dann ist s, v, u₂, …, uₙ, v′, t ein Hamiltonpfad (uₙ ist Nachbar von v, also von v′).",
   "„⇐“: s und t haben Grad 1, sind also die Enden jedes Hamiltonpfads: s, v, …, v′, t. Ersetze v′ durch v: Der Vorgänger von v′ ist Nachbar von v ⇒ Hamiltonkreis in G."],
  "HP ∈ NP und HK ≤ₚ HP mit Knotenkopie v′ und Grad-1-Endknoten s, t."),
 X("v4-2","4.2 Petersen-Graph: χ, ω, kein Hamiltonkreis","k5","a) χ(Gₚ) = 3. b) ω(Gₚ) = 2. c) Gₚ hat keinen Hamiltonkreis.",
  ["a) Der äußere 5-Kreis ist ungerade ⇒ χ ≥ 3. Explizite 3-Färbung: außen 1,2,1,2,3, innen passend (jeder innere Knoten hat nur 3 Nachbarn, Greedy mit 3 Farben klappt; Probe an der Abbildung).",
   "b) Es gibt Kanten ⇒ ω ≥ 2. Kein Dreieck: außen 5-Kreis, innen Pentagramm (5-Kreis), Speichen verbinden Kreise ohne gemeinsame Nachbarn ⇒ ω = 2.",
   "c) Angenommen Hamiltonkreis C (10 Kanten). Jeder Knoten hat Grad 3, also liegt pro Knoten genau eine Kante nicht auf C: die 5 Restkanten bilden ein perfektes Matching.",
   "C wechselt nur über Speichen zwischen Außen- und Innenkreis, also gerade oft, und mindestens einmal hin und zurück: 2 oder 4 Speichen.",
   "<b>2 Speichen</b> uu′, vv′: Die 5 Außenknoten werden durch einen Pfad aus 4 Außenkanten von u nach v besucht ⇒ u, v sind auf dem Außenkreis benachbart. Ebenso ist u′v′ die fehlende Innenkante, also eine Kante. Dann ist u, v, v′, u′ ein 4-Kreis – Widerspruch.",
   "<b>4 Speichen</b>, die Speiche ww′ fehlt. Außen hat w Grad 2 in C über Außenkanten, die anderen 4 Außenknoten je 1 ⇒ (2 + 4)/2 = 3 Außenkanten in C. Bei Reihenfolge a, w, b, c, d auf dem Außenkreis: aw, wb und cd.",
   "Innen genauso: w′ benutzt beide Innenkanten. Im Pentagramm ist w′ mit c′ und d′ verbunden (Außenknoten im Abstand 2), also liegen w′c′, w′d′ in C, und die übrigen Innenknoten a′, b′ brauchen die Innenkante a′b′.",
   "Dann ist a, w, b, b′, a′, a ein Kreis der Länge 5 in C – C ist aber ein einziger Kreis durch alle 10 Knoten. Widerspruch."],
  "χ = 3 (ungerader Kreis), ω = 2 (kein Dreieck), kein Hamiltonkreis (Fallunterscheidung über Speichen).",
  {img:"img/u_petersen.png"})
]},
{sheet:5,items:[
 X("v5-1","5.1 ≤ ist transitiv","k2","L₁ ≤ L₂, L₂ ≤ L₃ ⇒ L₁ ≤ L₃.",
  ["f, g berechenbar, total mit x ∈ L₁ ⇔ f(x) ∈ L₂ und y ∈ L₂ ⇔ g(y) ∈ L₃.","g∘f ist berechenbar (erst f, dann g) und total.","x ∈ L₁ ⇔ f(x) ∈ L₂ ⇔ g(f(x)) ∈ L₃."],"g∘f."),
 X("v5-2","5.2 Hε ≤ L (akzeptiert ε)","k2","L = {⟨M⟩ : M akzeptiert ε}. Zeigen Sie Hε ≤ L. Ist L entscheidbar?",
  ["Reduktion: ⟨M⟩ ↦ ⟨M′⟩. M′ simuliert M auf ε; hält M (egal ob akzeptierend oder verwerfend), so akzeptiert M′.","M hält auf ε ⇔ M′ akzeptiert ε. Die Transformation ist berechenbar (nur Code umschreiben, M wird nicht ausgeführt).","Da Hε unentscheidbar ist, ist L unentscheidbar."],"L ist unentscheidbar (aber semi-entscheidbar)."),
 X("v5-3","5.3 H ≤ Hε und Hε ≤ H","k2","Zeigen Sie H ≤ Hε und Hε ≤ H.",
  ["H ≤ Hε: ⟨M⟩w ↦ ⟨M_w⟩, wobei M_w das Band löscht, w schreibt und dann M simuliert. M hält auf w ⇔ M_w hält auf ε.","Hε ≤ H: ⟨M⟩ ↦ ⟨M⟩ε (Paar mit leerem Wort). Trivial korrekt.","Beide Abbildungen sind berechenbar."],"Eingabe fest „einbauen“ bzw. ε anhängen."),
 X("v5-4","5.4 Entscheidbar ⇔ L und L̄ r.a.","k2","L entscheidbar ⇔ L und L̄ rekursiv aufzählbar.",
  ["„⇒“: Entscheider für L semi-entscheidet L; mit vertauschten Ausgaben entscheidet er L̄.","„⇐“: Semi-Entscheider M₁ für L, M₂ für L̄. Simuliere beide abwechselnd schrittweise auf x. Jedes x liegt in L oder L̄, also akzeptiert genau einer irgendwann. Akzeptiert M₁: ja, akzeptiert M₂: nein. Hält immer."],"Parallele Simulation."),
 X("v5-5","5.5 k-Folgen von Dreien in π","k2","L = {bin(k) : π enthält k aufeinanderfolgende Dreien}. Entscheidbar?",
  ["Ja, L ist entscheidbar – obwohl wir den Entscheider nicht kennen!","Beobachtung: Enthält π eine k-Folge, dann auch jede kürzere. L ist also „nach unten abgeschlossen“.","Fall 1: Es gibt beliebig lange Folgen ⇒ L = alle k ⇒ Entscheider: immer ja.","Fall 2: Es gibt ein größtes K ⇒ L = {k ≤ K} ⇒ Entscheider: vergleiche k ≤ K.","In jedem Fall existiert ein Entscheider (nicht-konstruktiver Beweis)."],
  "Entscheidbar: L ist entweder ℕ oder {0,…,K}.")
]},
{sheet:6,items:[
 X("v6-1","6.1 L r.a. ⇔ L ≤ H","k2","Zeigen Sie: L rekursiv aufzählbar ⇔ L ≤ H.",
  ["„⇒“: M semi-entscheidet L. Baue M′: simuliert M; akzeptiert M, halte; verwirft M, gehe in Endlosschleife. Reduktion x ↦ ⟨M′⟩x. x ∈ L ⇔ M′ hält auf x.",
   "„⇐“: H ist r.a. (universelle TM simuliert und akzeptiert, wenn die Simulation hält). Mit L ≤ H via f: berechne f(x) und semi-entscheide H ⇒ L r.a."],"Nicht-akzeptieren durch Endlosschleife ersetzen."),
 X("v6-2","6.2 „Hält auf keiner Eingabe“ ist nicht r.a.","k2","L = {⟨M⟩ : M hält auf keiner Eingabe} ist nicht rekursiv aufzählbar.",
  ["Komplement: L̄ = {⟨M⟩ : M hält auf mindestens einer Eingabe} ist r.a.: Dovetailing – simuliere in Runde i die ersten i Eingaben je i Schritte; hält eine, akzeptiere.",
   "L̄ ist unentscheidbar (Rice: nicht-triviale semantische Eigenschaft, oder Hε ≤ L̄ via M ↦ M′, die Eingabe ignoriert und M auf ε simuliert).",
   "Wären L und L̄ beide r.a., wäre L entscheidbar (Aufgabe 5.4) und damit L̄ – Widerspruch. Also L nicht r.a."],"L̄ ist r.a. und unentscheidbar ⇒ L nicht r.a."),
 X("v6-3","6.3 Länge ist Primzahl","k2","L_I = {w ∈ {0,1}* : |w| prim}. Entscheidbar?",
  ["Ja. Zähle die Länge n, teste per Probedivision, ob n prim ist. Hält immer."],"Entscheidbar."),
 X("v6-4","6.4 M durchläuft alle Zustände","k2","L_II = {⟨M⟩w : M durchläuft auf w alle Zustände}. Entscheidbar?",
  ["Nein (Rice gilt nicht direkt – die Eigenschaft hängt vom Programm ab, nicht nur von der Sprache!). Reduktion H ≤ L_II.",
   "⟨M⟩w ↦ ⟨M′⟩w. Vorphase: M′ schreibt ein neues Zeichen # und durchläuft auf # alle Zustände von M nacheinander (neue Übergänge nur für das Zeichen #, das M nie sieht). Dann löscht M′ das # und startet M im Startzustand.",
   "M′ simuliert M; die Haltezustände von M sind in M′ nicht haltend, sondern führen in einen neuen Zustand q_end, der hält.",
   "Alle Zustände von M sind nach der Vorphase besucht; offen ist nur q_end. Also: M hält auf w ⇔ M′ erreicht q_end ⇔ M′ besucht alle Zustände.","Die Abbildung ist berechenbar ⇒ H ≤ L_II ⇒ unentscheidbar."],"Unentscheidbar: H ≤ L_II über einen Extra-Zustand, der nur nach dem Halten erreicht wird.")
]},
{sheet:7,items:[
 X("v7-1","7.1 L₁∘L₂ ist r.a.","k2","L₁, L₂ r.a. ⇒ L₁∘L₂ r.a.?",
  ["Ja. Semi-Entscheider M₁, M₂. Bei Eingabe x gibt es |x|+1 Zerlegungen x = uv.","Dovetailing: In Runde i simuliere für jede Zerlegung M₁(u) und M₂(v) je i Schritte. Akzeptieren beide für eine Zerlegung, akzeptiere.","Nicht nacheinander simulieren – M₁(u) könnte für eine falsche Zerlegung nie halten!"],"Ja, per Dovetailing über alle Zerlegungen."),
 X("v7-2","7.2 NP ⊆ entscheidbar","k1","L ∈ NP ⇒ L entscheidbar?",
  ["Ja. Es gibt einen Verifizierer V mit Laufzeit p(n) und Zertifikaten der Länge ≤ p(n).","Probiere alle 2^{p(n)+1} Zertifikate durch, akzeptiere wenn V eines akzeptiert.","Endlich viele, jedes in endlicher Zeit ⇒ hält immer (Laufzeit 2^{O(p(n))})."],"Wahr: Brute Force über alle Zertifikate."),
 X("v7-3","7.3 L₁ ∈ P reduziert auf alles Nichttriviale","k1","L₁ ∈ P, ∅ ≠ L₂ ⊊ Σ*, L₃ NP-schwer. a) L₁ ≤ₚ L₂. b) L₁ ≤ₚ L₃.",
  ["a) Wähle festes y ∈ L₂ und n ∉ L₂ (existieren, da L₂ nicht trivial). f(x): entscheide x ∈ L₁ in Polynomialzeit; gib y aus falls ja, sonst n.","b) L₁ ∈ P ⊆ NP und L₃ NP-schwer ⇒ per Definition L₁ ≤ₚ L₃."],"a) Löse L₁ in der Reduktion selbst; b) Definition."),
 X("v7-4","7.4 „Hält nur auf ε“ per Rice","k2","L = {⟨M⟩ : M hält nur auf dem leeren Wort} unentscheidbar (Rice).",
  ["Rice (Halte-Version): Eigenschaft der Funktion f_M (= Menge, auf der M hält) bzw. der Sprache.","Semantisch: hängt nur von {w : M hält auf w} ab, also nur von der berechneten Funktion.","Nicht trivial: TM, die auf ε hält und sonst loopt, ∈ L; TM, die immer loopt, ∉ L.","⇒ L unentscheidbar."],"Rice: semantisch + nicht trivial.")
]},
{sheet:8,items:[
 X("v8-1","8.1 Restnetzwerk und maximaler Fluss","k3","Gegebenes Netzwerk mit Fluss f(e)/c(e). a) Restnetzwerk G_f und augmentierender Pfad. b) Maximaler Fluss?",
  ["a) Für jede Kante e mit f/c: Vorwärts-Restkante mit c − f, Rückwärts-Restkante mit f (nur wenn > 0). Beispiel: 2/8 von s ⇒ s→v mit 6, v→s mit 2.",
   "Augmentierender Pfad: muss mit der 1/5- oder 1/3-Kante aus s starten und über die 2/4-Kante in t enden (die 2/7-Kante ist nur über die volle 1/1-Kante erreichbar).",
   "b) Max-Fluss f* = 6: z. B. jede von s ausgehende Kante mit 2 belegen. Dann sind die horizontale 1/1, die vertikale 1/1 und die 2/4→4/4-Kante voll.",
   "Diese drei Kanten (Kapazität 1 + 1 + 4 = 6) bilden einen s-t-Schnitt. Max-Flow-Min-Cut ⇒ 6 ist maximal."],
  "f* = 6, Min-Cut aus den beiden 1er-Kanten und der 4er-Kante.",
  {img:"img/u_fluss6.png"}),
 X("v8-2","8.2 Defekter Hydrant (k Rohre abdichten)","k3","Alle Kapazitäten 1, Max-Fluss L. Wähle k Kanten so, dass der Max-Fluss L′ danach minimal ist, in O(|V|·|E|²).",
  ["Algorithmus: Edmonds-Karp liefert max. Fluss f (Wert L). Im Restnetzwerk: A = von s erreichbare Knoten, B = Rest ⇒ minimaler Schnitt (A,B).","Die Kanten E× von A nach B sind genau L Stück (Kapazität 1). Ist L ≥ k: dichte k davon ab. Sonst alle L plus k − L beliebige.",
   "Korrektheit: Jede entfernte Kante (Kap. 1) senkt den Max-Fluss höchstens um 1 ⇒ L′ ≥ L − k. Nach Entfernen hat der Schnitt Kapazität max{0, L − k} ⇒ L′ ≤ max{0, L−k} (MFMC).",
   "Laufzeit: Edmonds-Karp O(|V|·|E|²), Schnitt per BFS O(|E|)."],
  "L′ = max{0, L − k}: Kanten eines minimalen Schnitts abdichten."),
 X("v8-3","8.3 Ohne Rückwärtskanten?","k3","Ford-Fulkerson nur mit Vorwärtskanten – findet er immer den Max-Fluss?",
  ["Nein. Gegenbeispiel: s→v, s→w, v→w, v→t, w→t, alle Kapazität 1. Max-Fluss 2 (s,v,t und s,w,t).","Wählt der Algorithmus zuerst s,v,w,t, sind sv, vw, wt voll. Übrige Vorwärtspfade: s→w→? (wt voll), keiner. Er stoppt bei 1.","Nur mit Rückwärtskante w→v ginge s,w,v,t."],"Falsch – Fluss 1 statt 2."),
 X("v8-4","8.4 Bipartites Matching per Fluss","k3","Max-Matching in bipartitem Graph via Ford-Fulkerson.",
  ["Konstruktion: Orientiere Kanten A→B, füge s mit s→a (∀a ∈ A) und t mit b→t (∀b ∈ B) hinzu, alle Kapazitäten 1.","Ganzzahligkeit: FF liefert ganzzahligen Fluss ⇒ jede Kante 0 oder 1. M = {ab : f(a,b) = 1}.","Matching: a hat Zufluss ≤ 1 ⇒ höchstens eine ausgehende 1-Kante (analog b).","Maximal: Jedes Matching M* ergibt einen Fluss vom Wert |M*| ⇒ |M| = Max-Fluss ≥ |M*|.","Laufzeit: Wert ≤ n ⇒ ≤ n Augmentierungen à O(m)."],"Netzwerk mit Kapazität 1, Wert des Max-Flusses = ν(G).")
]},
{sheet:9,items:[
 X("v9-1","9.1 Edmonds-Karp","k3","Max-Fluss mit Edmonds-Karp (kürzeste Pfade), Pfade und Flusswerte je Runde.",
  ["Runde 1: kürzester Pfad (2 Kanten) s,B,t mit Engpass 4 ⇒ f₁ = 4.","Runde 2: kürzester Pfad jetzt s,A,C,t (3 Kanten), Engpass min(12,7,10) = 7 ⇒ f₂ = 11.","Runde 3: s,A,B,C,t (4 Kanten), Engpass min(5,5,3,3) = 3 ⇒ f₃ = 14.","Kein Pfad mehr: Schnitt {s,A,B} mit A→C 7 + B→C 3 + B→t 4 = 14."],
  "Max-Fluss 14.",{img:"img/u_ek.png"}),
 X("v9-2","9.2 L1-Kugel","k4","B_α = {x : Σ|xᵢ| ≤ α}. a) Skizze B₁, B_{1/2}. b) Polyeder. c) K = B₁ \\ B_{1/2} nicht konvex. d) co(K) = B₁. e) Ecken.",
  ["a) Rauten mit Ecken (±1,0),(0,±1) bzw. (±½,0),(0,±½).","b) Σ|xᵢ| ≤ α ⇔ für alle 2ⁿ Vorzeichenvektoren a ∈ {±1}ⁿ: aᵀx ≤ α. Endlich viele Halbräume ⇒ Polyeder.",
   "c) (1,0,…) und (−1,0,…) liegen in K, ihr Mittelpunkt 0 liegt in B_{1/2}, also nicht in K.",
   "d) ⊆: B₁ ist konvex und enthält K. ⊇: x ∈ B_{1/2}\\{0}: y = x/β mit β = Σ|xᵢ| liegt in K, ebenso −y; x = λy + (1−λ)(−y) mit λ = (1+β)/2. 0 = Mitte von y, −y.",
   "e) 4 Ecken für n = 2, allgemein 2n (±eᵢ)."],
  "Rauten; 2ⁿ Halbräume; 0 ∉ K; Zerlegung über ±y; 2n Ecken."),
 X("v9-3","9.3 Zwei, aber endlich viele Optima?","k4","Gibt es ein LP mit mindestens 2, aber endlich vielen optimalen Lösungen?",
  ["Nein. x¹, x² optimal ⇒ x_t = t x¹ + (1−t) x² für t ∈ (0,1):","cᵀx_t = t·OPT + (1−t)·OPT = OPT; Ax_t ≤ tb + (1−t)b = b; x_t ≥ 0.","Also unendlich (überabzählbar) viele Optima."],"Falsch: Optimalmenge ist konvex.")
]},
{sheet:10,items:[
 X("v10-1","10.1 Duales LP aufstellen","k4","max 2x₁ − 5x₂ + 4x₃ s.d. 7x₁ + 2x₂ − 2x₃ ≤ −4, −x₂ + 5x₃ ≤ 3, x ≥ 0. Duales LP mit A, b, c.",
  ["c = (2, −5, 4)ᵀ, b = (−4, 3)ᵀ, A = [[7, 2, −2], [0, −1, 5]].","Dual: min bᵀy = −4y₁ + 3y₂ s.d. Aᵀy ≥ c, y ≥ 0:","7y₁ ≥ 2; 2y₁ − y₂ ≥ −5; −2y₁ + 5y₂ ≥ 4; y₁, y₂ ≥ 0."],
  "min −4y₁ + 3y₂, 7y₁ ≥ 2, 2y₁ − y₂ ≥ −5, −2y₁ + 5y₂ ≥ 4, y ≥ 0."),
 X("v10-2","10.2 Matching als IP/LP","k5","a) IP für Max-Matching. b) OPT* ≥ OPT. c) Dual der Relaxierung.",
  ["a) max 1ᵀx s.d. Σ_{e ∋ v} x_e ≤ 1 ∀v (Aᵀx ≤ 1), x ∈ {0,1}ᵐ.","b) Jede IP-Lösung ist LP-zulässig mit gleichem Zielwert ⇒ OPT* ≥ OPT.","c) min 1ᵀy s.d. y_u + y_v ≥ 1 ∀uv ∈ E, y ≥ 0 – das ist die LP-Relaxierung von Vertex Cover."],
  "Dual von Matching-LP = Vertex-Cover-LP."),
 X("v10-3","10.3 Dual des Duals","k4","Zeigen Sie P** = P.",
  ["P: max cᵀx, Ax ≤ b, x ≥ 0. Dual P*: min bᵀy, Aᵀy ≥ c, y ≥ 0.","P* als Max-Problem: max (−b)ᵀy, (−Aᵀ)y ≤ −c, y ≥ 0.","Dessen Dual: min (−c)ᵀx, (−A)x ≥ −b, x ≥ 0 ⇔ max cᵀx, Ax ≤ b, x ≥ 0 = P."],"Zweimal dualisieren mit Vorzeichenwechseln."),
 X("v10-4","10.4 Semipositive Lösung (Farkas)","k4","Genau eine Alternative: Ax = 0 hat semipositive Lösung, oder Aᵀy > 0 lösbar.",
  ["Nicht beide: 0 = (Ax)ᵀy = xᵀ(Aᵀy) > 0, da x ≥ 0, x ≠ 0 und Aᵀy > 0 – Widerspruch.","Mindestens eine: Hat Ax = 0 keine semipositive Lösung, dann hat Ax = 0, −1ᵀx < 0, x ≥ 0 keine Lösung.","Farkas ⇒ ∃y: Aᵀy ≤ −1. Dann Aᵀ(−y) ≥ 1 > 0."],"Skalarprodukt-Widerspruch + Farkas-Lemma.")
]},
{sheet:11,items:[
 X("v11-1","11.1 LP graphisch","k4","a) Ecken des Polytops P. b) max x₁ + 3x₂ über P.",
  ["a) Ablesen: (0,0), (0,3), (1,3), (3,2), (2,0).","b) Werte: 0, 9, 10, 9, 2 ⇒ Optimum in (1,3) mit Wert 10."],"Ecken (0,0),(0,3),(1,3),(3,2),(2,0); Optimum (1,3), Wert 10.",{img:"img/u_poly.png"}),
 X("v11-2","11.2 Hat das Dual eine zulässige Lösung?","k4","max x₁ s.d. x₁ − x₂ ≤ 2, x ≥ 0. Hat (DP) eine zulässige Lösung?",
  ["Primal unbeschränkt: x(t) = (t, t) ist zulässig (t − t = 0 ≤ 2) mit Zielwert t → ∞.","Schwache Dualität: Jede zulässige duale Lösung wäre obere Schranke – unmöglich.","(Direkt: Dual min 2y, y ≥ 1, −y ≥ 0 ⇒ y ≤ 0 – widersprüchlich.)"],"Nein, das Dual ist unzulässig."),
 X("v11-3","11.3 Optimalität durch Dualität","k4","max x₁ − 16x₂, 2x₁ ≤ 64, 4x₁ + 32x₂ ≥ 128, 8x₁ ≤ 256, x₁ ≥ 0, x₂ ∈ ℝ. a) Dual. b) (32,0) und (3/2, 1/2, 0) zulässig. c) Beide optimal.",
  ["a) Standardform: x₂ = x₂⁺ − x₂⁻, ≥ wird zu −4x₁ − 32x₂ ≤ −128.","Dual: min 64y₁ − 128y₂ + 256y₃ s.d. 2y₁ − 4y₂ + 8y₃ ≥ 1, −32y₂ ≥ −16, 32y₂ ≥ 16 (d. h. y₂ = ½), y ≥ 0.",
   "b) Primal (32,0): 64 ≤ 64, 128 ≥ 128, 256 ≤ 256 ✓. Dual: 3 − 2 + 0 = 1 ≥ 1, y₂ = ½ ✓.","c) Zielwerte: 32 − 0 = 32 und 96 − 64 = 32. Gleiche Werte ⇒ nach schwacher Dualität beide optimal."],
  "Beide Werte 32 ⇒ optimal."),
 X("v11-4","11.4 Allgemeines TSP nicht approximierbar","k5","Konstante α-Approximation für allgemeines TSP ⇒ P = NP.",
  ["Reduktion von HK: G ↦ vollständiger Graph K mit c_ij = 0 falls ij ∈ E, sonst 1.","G hat Hamiltonkreis ⇔ OPT = 0.","A liefert C(T_A) ≤ α·OPT. Ist OPT = 0, so C(T_A) = 0; ist OPT ≥ 1, so C(T_A) ≥ 1.","Also entscheidet „C(T_A) = 0?“ HK in Polynomialzeit ⇒ P = NP."],
  "Gewichte 0/1, OPT = 0 ⇔ Hamiltonkreis.")
]},
{sheet:12,items:[
 X("v12-1","12.1 Matchingzahl des Petersen-Graphen","k5","Bestimmen Sie ν(Gₚ).",
  ["Obere Schranke: 10 Knoten, jede Matching-Kante verbraucht 2 ⇒ ν ≤ 5.","Untere: die 5 Speichen A_iB_i bilden ein perfektes Matching."],"ν(Gₚ) = 5."),
 X("v12-2","12.2 Inklusionsmaximale Matchings","k5","a) Beispiel OPT > |M| für inklusionsmax. M. b) M₁, M₂ inklusionsmaximal ⇒ |M₂|/2 ≤ |M₁| ≤ 2|M₂|.",
  ["a) Pfad 1–2, 2–3? Klassisch: Pfad P₄ a–b–c–d: {bc} ist inklusionsmaximal (Größe 1), {ab, cd} ist Maximum (2).",
   "b) Es genügt |M₁| ≤ 2|M₂| (Rest durch Vertauschen). Annahme |M₁| > 2|M₂|. M₂ überdeckt 2|M₂| Knoten; jeder davon trifft höchstens eine Kante aus M₁.",
   "⇒ mindestens eine Kante e ∈ M₁ ist knotendisjunkt zu allen M₂-Kanten ⇒ M₂ ∪ {e} ist Matching ⇒ M₂ nicht inklusionsmaximal. Widerspruch."],
  "Insbesondere |M| ≥ OPT/2 für jedes inklusionsmaximale M."),
 X("v12-3","12.3 Vertex Cover per LP-Rundung","k5","a) IP für Min-VC. b) LP-Relaxierung. c) T = {v : y_v ≥ ½} ist VC mit |T| ≤ 2τ(G).",
  ["a) min Σ x_v s.d. x_u + x_v ≥ 1 ∀uv ∈ E, x_v ∈ {0,1}.","b) wie a), aber 0 ≤ x_v ≤ 1.","c) Für uv ∈ E: y_u + y_v ≥ 1 ⇒ max(y_u, y_v) ≥ ½ ⇒ u oder v in T.","|T| = Σ_{v∈T} 1 ≤ Σ_{v∈T} 2y_v ≤ 2 Σ y_v = 2τ* ≤ 2τ."],
  "Runden bei ½ gibt eine 2-Approximation."),
 X("v12-4","12.4 2-Approximation für Max-3-SAT","k5","Gibt es (bei P ≠ NP) keine 2-Approximation für Max-3-SAT?",
  ["Falsch – es gibt eine (Greedy). Für jede Variable X: zähle positive Vorkommen p und negative q in den noch nicht erfüllten Klauseln; setze X = 1 falls p ≥ q, sonst 0. Entferne erfüllte Klauseln und X aus den übrigen.",
   "Jede Variable erfüllt mindestens die Hälfte der Klauseln, in denen sie noch vorkommt (die größere Seite).","Jede Klausel wird genau einmal „gezählt“ (bei ihrer ersten verbleibenden Variable) ⇒ ≥ m/2 ≥ OPT/2 erfüllt. Laufzeit O(nm)."],
  "Die Aussage ist falsch: Greedy erfüllt ≥ m/2 Klauseln.")
]},
{sheet:13,items:[
 X("v13-1","13.1 ν₂(G) ≤ 2τ(G)","k5","Zeigen Sie ν₂(G) ≤ 2τ(G) und geben Sie ein Beispiel mit Gleichheit.",
  ["Sei M ein maximales 2-Matching, C ein minimales Vertex Cover.","Jede Kante aus M hat einen Endpunkt in C.","Jeder Knoten von C ist mit höchstens 2 Kanten aus M inzident (2-Matching).","⇒ |M| ≤ 2|C|.","Gleichheit: Pfad a–b–c (Stern K₁,₂): ν₂ = 2, τ = 1. Oder C₄: ν₂ = 4, τ = 2."],
  "Doppeltes Abzählen; Gleichheit z. B. bei K₁,₂ oder C₄."),
 X("v13-2","13.2 Laufzeiten einfacher Sortierverfahren","k6","a) A = 2,1,4,3,…,n,n−1: Laufzeit von Bubble, Selection, Insertion. b) Wann hat Bubble Sort immer Ω(n²)?",
  ["a) Bubble Sort (mit Abbruch bei Durchlauf ohne Tausch): 1. Durchlauf tauscht alle Paare, 2. Durchlauf tauscht nichts ⇒ Θ(n).","Selection Sort: sucht immer das Minimum des Rests ⇒ Θ(n²) Vergleiche unabhängig von der Eingabe.","Insertion Sort: jedes Element wandert höchstens 1 Stelle ⇒ Θ(n).",
   "b) Richtig: „Kleinstes Element unter A[2n/3+1..n]“ – es wandert pro Durchlauf nur eine Stelle nach links ⇒ ≥ 2n/3 Durchläufe à Θ(n) ⇒ Ω(n²).",
   "Richtig: „A[i] > A[i+1] > … > A[i+n/3]“ – n/3+1 absteigende Elemente haben ≈ (n/3)²/2 Inversionen; jeder Tausch behebt nur eine ⇒ Ω(n²).",
   "Falsch: Größtes Element in A[1] (wandert in einem Durchlauf ans Ende), „kein Element an korrekter Stelle“ (z. B. obiges Paar-Array: Θ(n)), größtes Element vorne (ebenso)."],
  "a) Θ(n), Θ(n²), Θ(n). b) kleinstes Element im letzten Drittel; absteigende Folge der Länge n/3+1."),
 X("v13-3","13.3 Gnome Sort","k6","Algorithmus geht vor, wenn A[i] ≥ A[i−1], sonst tauscht er und geht zurück. a) Best/Worst Case. b) Worst-Case-Instanz.",
  ["Jeder Tausch behebt genau eine Inversion und kostet einen Rückschritt; Vorwärtsschritte = n + #Tausche.","Laufzeit Θ(n + I) mit I = Anzahl Inversionen.","Best Case: sortiert, I = 0 ⇒ Θ(n). Worst Case: I = n(n−1)/2 ⇒ Θ(n²).","b) Absteigend sortiert: n, n−1, …, 1."],
  "Best Θ(n), Worst Θ(n²) auf n, n−1, …, 1.")
]}
];

// ---------- WiSe 2024/25 ----------
const P = {}; window.EXERCISES_2526.forEach(s => s.items.forEach(it => P[it.id] = it));
const R = (src, id, title, extra) => Object.assign({}, P[src], {id, title}, extra || {});

window.EXERCISES_2425 = [
{sheet:0,items:[
 X("w0-1","0.1 Asymptotische Notation","k6","a) Σ_{i=1}^{n−1}(n−i) = Θ(n²)? b) f(n+1) = Θ(f(n)) für jedes f? c) Ordne f₁ = n^{3/5}, f₂ = Σ 1/i, f₃ = n log₂ n.",
  ["a) Σ (n−i) = Σ_{j=1}^{n−1} j = n(n−1)/2. Obere Schranke: ≤ n²/2 (c = ½). Untere: für n ≥ 2 ist n−1 ≥ n/2 ⇒ ≥ n²/4. Also Θ(n²).",
   "b) Falsch. Gegenbeispiel f(n) = n!: f(n+1)/f(n) = n+1 → ∞, also f(n+1) ≠ O(f(n)). (Auch f(n) = 2^{n²}.)",
   "c) f₂ = H_n = Θ(log n) wächst am langsamsten, dann f₁ = n^{0,6}, dann f₃ = n log n."],
  "a) wahr; b) falsch (n!); c) f₂ < f₁ < f₃."),
 X("w0-2","0.2 Rekursionsgleichungen","k6","a) T(n) = 27T(n/3) + 8^{log₂(n^{1/3})}. b) T(n) = 3T(n−3) + 2, T(0) = 0.",
  ["a) 8^{log₂ n^{1/3}} = (2³)^{(1/3)log₂ n} = 2^{log₂ n} = n. Also T(n) = 27T(n/3) + n.","Master-Theorem: a = 27, b = 3, n^{log₃ 27} = n³ ≫ n ⇒ T(n) = Θ(n³).",
   "b) Abwickeln: T(n) = 3^k T(n−3k) + 2(1 + 3 + … + 3^{k−1}) = 3^k T(n−3k) + 3^k − 1. Mit k = n/3: T(n) = 3^{n/3} − 1 = Θ(3^{n/3})."],
  "a) Θ(n³); b) Θ(3^{n/3})."),
 X("w0-3","0.3 Doppelschleife","k6","Sum nach for i ≤ n, for j ≤ f(i): a) f = n, b) f = n−i, c) f = log i, d) f = √i.",
  ["a) n·n = n².","b) Σ (n−i) = n(n−1)/2.","c) Σ log i = log(n!) = Θ(n log n).","d) Σ √i = Θ(n^{3/2}) (Integral ∫√x dx = ⅔ x^{3/2}; untere Hälfte i ≥ n/2 liefert ≥ (n/2)·√(n/2))."],
  "n², n(n−1)/2, Θ(n log n), Θ(n^{3/2}).")
]},
{sheet:1,items:[
 X("w1-1","1.1 TM für aⁿbⁿ (n ≥ 1)","k2","Geben Sie eine TM an, die {aⁿbⁿ : n ≥ 1} erkennt.",
  ["Idee: wiederholt das äußerste a und das äußerste b abhaken (Zick-Zack).","q₀: liest a ⇒ schreibe X, gehe rechts, q₁. Liest Y ⇒ q₃ (Prüfphase). Sonst (b, ␣) verwerfen.","q₁: laufe rechts über a und Y bis zum ersten b ⇒ schreibe Y, gehe links, q₂. Findet ␣ ⇒ verwerfen.","q₂: laufe links bis X, dann einen Schritt rechts, q₀.","q₃: laufe rechts über Y; ␣ ⇒ akzeptieren, a oder b ⇒ verwerfen.","ε wird in q₀ verworfen (␣). Laufzeit O(n²)."],
  "Zick-Zack-Markierung mit X/Y."),
 X("w1-4","1.4 Reguläre Teilsprachen","k2","Wahr/falsch für jede Sprache L: a) L nicht regulär ⇒ ∞ viele nicht-reguläre Teilsprachen. b) L nicht regulär ⇒ ∞ viele reguläre Teilsprachen. c) ∞ viele Teilsprachen ⇒ L nicht regulär. d) ∞ viele reguläre Teilsprachen ⇒ L nicht regulär. e) alle endlichen Teilsprachen regulär ⇒ L regulär. f) alle unendlichen Teilsprachen regulär ⇒ L regulär.",
  ["a) Wahr: L ist unendlich (endliche Sprachen sind regulär). Für jede endliche F ⊆ L ist L \\ F nicht regulär (sonst wäre L = (L\\F) ∪ F regulär). Unendlich viele F.",
   "b) Wahr: L unendlich ⇒ unendlich viele endliche Teilmengen, alle regulär.","c) Falsch: Σ* ist regulär und hat unendlich viele Teilsprachen.","d) Falsch: ebenso Σ*.","e) Falsch: Die Voraussetzung gilt für <i>jede</i> Sprache (endliche Sprachen sind regulär), z. B. {aⁿbⁿ}.","f) Wahr: Ist L unendlich, ist L selbst eine unendliche Teilsprache ⇒ regulär. Ist L endlich ⇒ regulär."],
  "a, b, f wahr; c, d, e falsch.")
]},
{sheet:2,items:[
 R("v2-1","w2-1","2.1 Intuition zur Komplexität"), R("v2-2","w2-2","2.2 2-Coloring ∈ P"),
 X("w2-3","2.3 Kantenmaximal kreisfrei ⇒ Baum","k1","Kanten-maximal kreisfreies G ist ein Baum.",
  ["G ist kreisfrei. Angenommen nicht zusammenhängend: u, w in verschiedenen Komponenten.","Dann erzeugt {u,w} keinen Kreis (kein u-w-Pfad) ⇒ G nicht kantenmaximal. Widerspruch."],"Zusammenhang folgt aus Maximalität."),
 R("v2-4","w2-4","2.4 Aufspannender Baum ∈ P")
]},
{sheet:3,items:[
 R("v3-1","w3-1","3.1 Primzahltests"), R("v3-2","w3-2","3.2 Kein DFA für 0ⁿ1ⁿ"),
 X("w3-3","3.3 Induzierter Subgraph ist NPC","k1","Gegeben G, H: Enthält G einen induzierten Subgraphen isomorph zu H? NP-vollständig (von CLIQUE).",
  ["∈ NP: Zertifikat = injektive Abbildung V(H) → V(G); prüfe für alle Paare u,v: uv ∈ E(H) ⇔ f(u)f(v) ∈ E(G). O(|V(H)|²).","Reduktion: (G, k) ↦ (G, K_k). Polynomiell (K_k hat k ≤ n Knoten, sonst triviale Nein-Instanz).","Ein induzierter Subgraph isomorph zu K_k ist genau eine k-Clique. Korrekt."],"CLIQUE ≤ₚ via H = K_k."),
 R("v3-3","w3-4","3.4 Clique der Größe |V|/2 ist NPC")
]},
{sheet:4,items:[
 X("w4-1","4.1 r.a. ⇔ ≤ H ⇔ ≤ Hε","k2","1. L r.a. ⇔ L ≤ H. 2. H ≤ Hε. 3. Hε ≤ H. 4. L r.a. ⇔ L ≤ Hε.",
  ["Transitivität: f, g berechenbar ⇒ g∘f berechenbar und korrekt.", P["v6-1"].steps[0], P["v6-1"].steps[1],
   "2./3.: " + P["v5-3"].steps[0] + " " + P["v5-3"].steps[1],"4.: Aus 1.–3. und Transitivität: L ≤ H ≤ Hε bzw. L ≤ Hε ≤ H."],
  "Kette L ≤ H ≤ Hε ≤ H."),
 R("v5-2","w4-2","4.2 Hε ≤ L (akzeptiert ε)"), R("v5-4","w4-3","4.3 Entscheidbar ⇔ L und L̄ r.a."), R("v6-2","w4-4","4.4 „Hält auf keiner Eingabe“ ist nicht r.a.")
]},
{sheet:5,items:[
 R("v6-3","w5-1","5.1 Länge ist Primzahl"), R("v6-4","w5-2","5.2 M durchläuft alle Zustände"), R("v4-2","w5-3","5.3/5.4 Petersen-Graph: χ, ω, kein Hamiltonkreis")
]},
{sheet:6,items:[
 R("v4-1","w6-1","6.1 Hamiltonpfad ist NP-vollständig"), R("v7-2","w6-2","6.2 NP ⊆ entscheidbar"),
 X("w6-3","6.3 Degeneration und Färbung","k1","D(G) = max{δ(H) : H ⊆ G}. a) χ(G) ≤ D(G) + 1. b) Polynomieller Algorithmus für eine (D+1)-Färbung.",
  ["a) Induktion über n. G hat einen Knoten v mit deg(v) = δ(G) ≤ D(G). G − v ist Subgraph, also D(G − v) ≤ D(G).","IV: G − v ist (D(G)+1)-färbbar. v hat ≤ D(G) Nachbarn ⇒ eine der D+1 Farben ist frei.",
   "b) Wiederhole: entferne einen Knoten minimalen Grades, lege ihn auf einen Stapel. Danach Knoten in umgekehrter Reihenfolge greedy färben.","Beim Einfügen hat jeder Knoten höchstens D(G) bereits gefärbte Nachbarn (sein Grad im Restgraph war minimal ≤ D) ⇒ Farbe ≤ D+1 frei.","Laufzeit O(n²) naiv bzw. O(n + m) mit Bucket-Struktur."],
  "Smallest-last-Ordnung + Greedy."),
 R("v8-1","w6-4","6.4 Restnetzwerk und maximaler Fluss")
]},
{sheet:7,items:[ R("v8-2","w7-1","7.1 Defekter Hydrant"), R("v8-3","w7-2","7.2 Ohne Rückwärtskanten?"), R("v8-4","w7-3","7.3 Bipartites Matching per Fluss") ]},
{sheet:8,items:[ R("v9-1","w8-1","8.1 Edmonds-Karp"), R("v10-4","w8-2","8.2 Semipositive Lösung (Farkas)"), R("v10-3","w8-3","8.3 Dual des Duals"), R("v9-3","w8-4","8.4 Zwei, aber endlich viele Optima?") ]},
{sheet:9,items:[ R("v10-1","w9-1","9.1 Duales LP aufstellen"), R("v9-2","w9-2","9.2 L1-Kugel"), R("v10-2","w9-3","9.3 Matching als IP/LP") ]},
{sheet:10,items:[
 R("v7-1","w10-1","10.1 L₁∘L₂ ist r.a."),
 X("w10-2","10.2 NP-Aussagen","k1","a) (P ≠ NP) HC auf Bäumen mit ≥ 3 Knoten ist NP-vollständig. b) Polynomieller Algorithmus für VC ⇒ P = NP.",
  ["a) Falsch: Ein Baum hat keinen Kreis, also nie einen Hamiltonkreis. Das Problem ist trivial (immer „nein“) und liegt in P; bei P ≠ NP ist es nicht NP-vollständig.","b) Wahr: VC ist NP-vollständig; VC ∈ P ⇒ jedes NP-Problem ∈ P."],"a) falsch, b) wahr."),
 X("w10-3","10.3 Gewichtetes VC ≤ₚ gewichtetes SC","k1","a) gVC ∈ NP. b) gSC ∈ NP. c) gVC ≤ₚ gSC mit Korrektheit.",
  ["a) Zertifikat C: prüfe jede Kante hat Endpunkt in C und Σ w_v ≤ W.","b) Zertifikat I: prüfe ⋃_{i∈I} A_i = ⋃ A_j und Σ s_i ≤ S.",
   "c) Universum = Kantenmenge E. Für jeden Knoten v: Menge A_v = {e ∈ E : v ∈ e} mit Gewicht s_v = w_v. Schranke S = W.","C ist VC mit Gewicht ≤ W ⇔ jede Kante liegt in einem A_v, v ∈ C ⇔ {A_v : v ∈ C} überdeckt E mit Gewicht ≤ S.","(Isolierte Knoten liefern A_v = ∅ – unschädlich.) Konstruktion O(n + m)."],
  "Kanten = Elemente, Knoten = Mengen."),
 X("w10-4","10.4 Ford-Fulkerson, Min-Cuts","k3","a) Max-Fluss mit FF (Tabelle). b) Netzwerk mit nicht eindeutigem Min-Cut. c) S₁, S₂ minimal ⇒ S₁ ∩ S₂ minimal.",
  ["a) z. B. p₁ = s,B,C,t (3) ⇒ f₁ = 3; p₂ = s,A,D,C,t (2) ⇒ f₂ = 5; p₃ = s,A,C,t (5) ⇒ f₃ = 10. Engpass C→t (10) ⇒ maximal.",
   "b) Hier schon: S = {s,A,B,C,D} (nur C→t, 10) – und ein Pfad s→a→t mit beiden Kapazitäten 1: {s} und {s,a} sind beide minimal (Wert 1).",
   "c) Sei f ein Max-Fluss, Wert F. Bei einem minimalen Schnitt sind alle Kanten S→S̄ voll und alle S̄→S leer (sonst wäre Flusswert < Kapazität).",
   "Für S = S₁ ∩ S₂: Eine Kante u→v mit u ∈ S, v ∉ S hat v ∉ S₁ oder v ∉ S₂ ⇒ voll. Eine Kante v→u (v ∉ S, u ∈ S) ist analog leer.","⇒ Flusswert über (S, S̄) = c(S, S̄) = F ⇒ minimal."],
  "Max-Fluss 10; Schnitt-Durchschnitt per Max-Flow-Charakterisierung.",{img:"img/u_fluss10.png"}),
 X("w10-5","10.5 LP: Grafik und Dualität","k4","a) max 12x₁ + 13x₂, 2x₁ + 4x₂ ≤ 8, 2x₁ + x₂ ≤ 6, −x₁ + x₂ ≤ 1, x ≥ 0: Optimum? b) max 7x₁ − 14x₂, x₁ − 4x₂ − 2x₃ ≤ 1, 2x₁ + 2x₂ + 3x₃ ≤ 9, x ≥ 0: Dual, Optimalität von x* = (3,0,1), y* = (3,2).",
  ["a) Ecken: (0,0), (3,0), (8/3, 2/3) [2x₁+4x₂=8 ∩ 2x₁+x₂=6], (2/3, 5/3) [2x₁+4x₂=8 ∩ −x₁+x₂=1], (0,1).","Werte: 0, 36, 32 + 26/3 ≈ 40,67, 8 + 65/3 ≈ 29,67, 13 ⇒ Optimum x = (8/3, 2/3), Wert 122/3.",
   "b) Dual: min y₁ + 9y₂ s.d. y₁ + 2y₂ ≥ 7, −4y₁ + 2y₂ ≥ −14, −2y₁ + 3y₂ ≥ 0, y ≥ 0.","x* zulässig: 3 − 0 − 2 = 1 ≤ 1, 6 + 0 + 3 = 9 ≤ 9 ✓; Wert 21.","y* zulässig: 3 + 4 = 7 ≥ 7, −12 + 4 = −8 ≥ −14, −6 + 6 = 0 ≥ 0 ✓; Wert 3 + 18 = 21.","Gleiche Werte ⇒ beide optimal (schwache Dualität)."],
  "a) (8/3, 2/3) mit 122/3; b) beide Werte 21 ⇒ optimal.")
]},
{sheet:11,items:[
 R("v11-4","w11-1","11.1 Allgemeines TSP nicht approximierbar"),
 X("w11-2","11.2 Inklusionsmaximales Matching","k5","a) Algorithmus O(|V|·|E|). b) Beispiel OPT > |M|. c) |M| ≥ OPT/2.",
  ["a) Greedy: gehe alle Kanten durch, nimm e, wenn beide Endpunkte noch frei sind (Markierung pro Knoten) – sogar O(|V| + |E|).", P["v12-2"].steps[0],
   "c) Sei M* Maximum-Matching. Jede Kante von M* teilt einen Endpunkt mit einer M-Kante (sonst könnte man sie zu M hinzufügen). Jede M-Kante hat 2 Endpunkte, jeder trifft ≤ 1 Kante aus M* ⇒ |M*| ≤ 2|M|."],
  "Greedy; P₄; Endpunkt-Abzählung."),
 X("w11-3","11.3 VC über maximales Matching","k5","T = gematchte Knoten eines inklusionsmaximalen M. a) T ist VC. b) |T| ≤ 2τ(G).",
  ["a) Gäbe es Kante uv mit u, v ∉ T, könnte man uv zu M hinzufügen – Widerspruch zur Maximalität.","b) |T| = 2|M|. Jedes VC muss jede M-Kante überdecken, und die M-Kanten sind disjunkt ⇒ τ ≥ |M| ⇒ |T| ≤ 2τ."],"2-Approximation."),
 X("w11-4","11.4 Erwartete Kantenzahl in G(n,½)","k5","E[#Kanten] = m/2 mit m = (n über 2).",
  ["#Kanten = Σ_e X_e.","Linearität des Erwartungswerts: E[Σ X_e] = Σ E[X_e] = Σ ½ = m/2."],"m/2.")
]},
{sheet:12,items:[
 X("w12-1","12.1 Vergleiche und Vertauschungen","k6","Insertion, Bubble, Selection Sort auf a) 2,1,4,3,…,N,N−1 und b) 1, N/2+1, 2, N/2+2, …, N/2, N.",
  ["Vertauschungen = Inversionen (Insertion, Bubble). Selection: immer Θ(N²) Vergleiche, ≤ N Vertauschungen.","a) N/2 Inversionen. Insertion: Θ(N) Vergleiche, Θ(N) Tausche. Bubble (mit Abbruch): 2 Durchläufe ⇒ Θ(N) Vergleiche, Θ(N) Tausche. Selection: Θ(N²) Vergleiche, Θ(N) Tausche.",
   "b) Inversionen: N/2+i steht vor 2,…,  Anzahl Σ_{i=1}^{N/2−1} (N/2 − i) = Θ(N²). Insertion: Θ(N²)/Θ(N²). Bubble: Θ(N²)/Θ(N²) (kleine Elemente wandern pro Durchlauf eine Stelle, ≈ N/2 Durchläufe). Selection: Θ(N²) Vergleiche, Θ(N) Tausche."],
  "a) Θ(N) außer Selection-Vergleiche Θ(N²); b) Θ(N²) Inversionen."),
 X("w12-2","12.2 Erwartete Laufzeit Insertion Sort","k6","a) P(A[i+1] wandert j Stellen). b) Erwarteter Weg. c) Ω(n²).",
  ["a) Bei zufälliger Permutation ist der Rang von A[i+1] unter den ersten i+1 Elementen gleichverteilt ⇒ P = 1/(i+1) für j = 0,…,i.","b) E = Σ_{j=0}^{i} j/(i+1) = i/2.","c) Gesamtzahl Verschiebungen: Σ_{i=1}^{n−1} i/2 = n(n−1)/4 = Ω(n²)."],"Erwartet n(n−1)/4 Verschiebungen."),
 X("w12-3","12.3 TSP im Einheitsquadrat","k5","n Punkte in [0,1]²: Tour der Länge ≤ √n + (n + √n)/√n + √2 ≤ 2√n + 2 + √2 über horizontale Streifen.",
  ["a) Im Streifen der Höhe Δ: horizontal von links nach rechts ≤ 1 insgesamt; jeder Schritt hat vertikal ≤ Δ ⇒ Länge ≤ 1 + Δ·|H₁ ∩ S′| (Dreiecksungleichung |a|+|b| ≥ Euklid).","b) Diagonale: max. Abstand √(1²+1²) = √2.",
   "c) Schlangenlinie durch alle k = 1/Δ Streifen (abwechselnd links→rechts, rechts→links), am Ende zurück zum Start (≤ √2).","Länge ≤ k·1 + Δ·(n + k) + √2 (n Punkte plus k Hilfspunkte). Mit Δ = 1/√n, k = √n: √n + (n + √n)/√n + √2 = 2√n + 1 + √2 ≤ 2√n + 2 + √2."],
  "Streifen der Breite 1/√n, Schlangenlinie.")
]},
{sheet:13,items:[
 X("w13-1","13.1 CliqueAndEdge, Clique der Größe |V|/4","k1","a) CliqueAndEdge NP-schwer. b) L = {G : Clique der Größe |V|/4} NP-schwer.",
  ["a) CLIQUE ≤ₚ CliqueAndEdge für k ≥ 2: (G, k) ↦ (G′, k+1). G′ = G plus Knoten x, der mit allen Knoten von G verbunden ist, plus Knoten y nur mit Kante xy.",
   "⇒: k-Clique K in G ⇒ K ∪ {x} ist (k+1)-Clique, s₁ = x, s₀ = y.",
   "⇐: Eine (k+1)-Clique in G′ enthält y nicht (Grad 1 < k). Sie enthält höchstens x als Nicht-G-Knoten ⇒ mindestens k ihrer Knoten bilden eine Clique in G.","Polynomiell; CliqueAndEdge ∈ NP (Knoten als Zertifikat), also sogar NP-vollständig.",
   "b) CLIQUE ≤ₚ L, Eingabe (G, k), n = |V|. Fall k ≥ n/4: füge 4k − n isolierte Knoten hinzu ⇒ N = 4k, Ziel k.",
   "Fall k < n/4: füge zuerst r ∈ {0,1,2} isolierte Knoten hinzu, sodass n′ = n + r ≡ 4k (mod 3), dann a = (n′ − 4k)/3 universelle Knoten. N = n′ + a = 4(n′ − k)/3, Ziel N/4 = (n′ − k)/3 = k + a.","G hat k-Clique ⇔ G′ hat (k + a)-Clique (universelle Knoten passen zu jeder Clique, isolierte zu keiner)."],
  "Universeller Zusatzknoten; Auffüllen wie bei |V|/2."),
 X("w13-2","13.2 Entscheidbarkeit","k2","a) L₁ = {⟨M⟩ : M hält nur auf ε} unentscheidbar (Reduktion und Rice). b) L₂ = {⟨M⟩ : Kopf liest auf ε keine Zelle mehrfach} entscheidbar? c) L₂ r.a.?",
  ["a-i) Hε ≤ L₁: M ↦ M′, die bei Eingabe w ≠ ε in eine Endlosschleife geht und bei ε M simuliert. M hält auf ε ⇔ M′ hält genau auf ε.", "a-ii) " + P["v7-4"].steps.join(" "),
   "b) Entscheidbar! Keine Zelle mehrfach lesen heißt: in jedem Schritt geht der Kopf nach rechts (links oder stehen bleiben liest eine Zelle erneut). Dabei liest er nur ␣, das Verhalten hängt also nur vom Zustand ab.",
   "Algorithmus: simuliere |Q|+1 Schritte. Wird vorher eine Zelle erneut gelesen ⇒ nein. Hält M vorher ⇒ ja. Sonst wiederholt sich ein Zustand auf ␣ ⇒ das Verhalten ist periodisch nach rechts ⇒ ja.",
   "c) Ja, entscheidbare Sprachen sind r.a."],
  "a) unentscheidbar; b) entscheidbar (Zustandswiederholung); c) ja."),
 X("w13-3","13.3 Netzwerkfluss mit gegebenem f","k3","a) Max-Fluss. b) Minimaler Schnitt. c) Residualgraph G_f. d) 4-Knoten-Netzwerk mit 2^{k+1} FF-Iterationen.",
  ["Aktueller Fluss: |f| = 4 + 7 + 3 = 14.","a) Augmentieren: s,C,E,t (1), s,C,F,t (1) ⇒ sC voll; s,A,D,t (1) ⇒ Dt voll; s,A,B,E,t (1) ⇒ BE voll. Max-Fluss = 18.",
   "b) S = {s, A, B, D}, T = {C, E, F, t}. Kanten S→T: s→C 5, B→E 6, D→t 7 = 18 (eindeutig, per Skript über alle Schnitte geprüft).",
   "c) Residualkapazitäten zum gegebenen f (vorwärts / rückwärts): sA 6/4, sB 0/7, sC 2/3, AB 6/0, AD 4/4, BD 2/2, BE 1/5, CE 1/2, CF 5/1, EF 4/3, Dt 1/6, Et 4/4, Ft 6/4.",
   "d) Knoten s, a, b, t: s→a, s→b, a→t, b→t mit Kapazität 2ᵏ, Mittelkante a→b mit Kapazität 1. Max-Fluss 2^{k+1}.","Schlechte Pfadwahl: abwechselnd s,a,b,t und s,b,a,t (Rückwärtskante) – jede Augmentierung nur um 1 ⇒ 2^{k+1} Iterationen."],
  "Max-Fluss 18, Min-Cut {s,A,B,D}.",{img:"img/u_fluss13.png"}),
 X("w13-4","13.4 LP: Polytop und Dualität","k4","a) Ecken von P. b) max x₁ + 3x₂. c)–e) wie 25/26 Aufgabe 11.3.",
  [P["v11-1"].steps[0], P["v11-1"].steps[1]].concat(P["v11-3"].steps),"(1,3) mit Wert 10; LP₂/DP₂ beide optimal mit Wert 32.",{img:"img/u_poly.png"}),
 X("w13-5","13.5 Matching, 2-Matching, Set Cover","k5","a) IP Matching. b) IP 2-Matching. c) ν₂ ≥ ν. d) Graph mit 4 Knoten mit τ = ν = ν₂. e) δ-reguläres Set Cover: T = {i : yᵢ ≥ 1/δ} ist Cover, |T| ≤ δ·OPT.",
  ["a) max Σ x_e s.d. Σ_{e∋v} x_e ≤ 1 ∀v, x ∈ {0,1}.","b) wie a) mit ≤ 2.","c) Jedes Matching ist ein 2-Matching.",
   "d) Zwei disjunkte Kanten (2K₂): ν = 2, ν₂ = 2, τ = 2. M = beide Kanten, C = je ein Endpunkt.",
   "e-i) v liegt in genau δ Mengen, Σ_{i: v∈Sᵢ} yᵢ ≥ 1 ⇒ mindestens ein yᵢ ≥ 1/δ ⇒ v überdeckt.","e-ii) |T| ≤ Σ_{i∈T} δ yᵢ ≤ δ Σ yᵢ = δ·OPT* ≤ δ·OPT."],
  "Rundung bei 1/δ gibt δ-Approximation."),
 R("v13-2","w13-6","13.6a/b Laufzeiten einfacher Sortierverfahren"), R("v13-3","w13-6c","13.6c Gnome Sort")
]}
];
}

// ---------- Wiederholungen ausblenden ----------
// Aufgaben, die in einem neueren Semester (fast) gleich wiederkommen, werden hier ausgeblendet:
// 2025/26 zeigt nur, was nicht in 2026/27 vorkommt; 2024/25 nur, was weder 2026/27 noch 2025/26 enthält.
// Wert = id der Aufgabe, die stattdessen gezeigt wird. Aufgaben mit einem wirklich neuen Teil bleiben drin.
window.EX_DUPES = {
 'v2-3':'u2-3','v2-4':'u2-4','v3-1':'u3-3','v3-2':'u3-4','v3-3':'u4-2','v4-1':'u3-2','v4-2':'u4-5',
 'v5-1':'u2-2','v5-2':'u6-1','v5-3':'u6-2','v5-4':'u5-3','v5-5':'u6-3','v6-1':'u7-1','v6-2':'u7-2',
 'v6-3':'u6-4','v6-4':'u6-5','v7-1':'u7-4','v7-2':'u5-4','v7-4':'u7-3','v8-1':'u8-1','v8-2':'u9-1',
 'v8-3':'u8-2','v8-4':'u8-4','v9-1':'u8-3','v9-2':'u9-2','v9-3':'u9-3','v10-1':'u9-4','v10-2':'u10-3',
 'v11-2':'u10-2','v11-3':'u10-4',
 'w2-1':'v2-1','w2-2':'v2-2','w2-3':'u2-3','w2-4':'u2-4','w3-1':'u3-3','w3-2':'u3-4','w3-4':'u4-2',
 'w4-2':'u6-1','w4-3':'u5-3','w4-4':'u7-2','w5-1':'u6-4','w5-2':'u6-5','w5-3':'u4-5','w6-1':'u3-2',
 'w6-2':'u5-4','w6-4':'u8-1','w7-1':'u9-1','w7-2':'u8-2','w7-3':'u8-4','w8-1':'u8-3','w8-2':'v10-4',
 'w8-3':'v10-3','w8-4':'u9-3','w9-1':'u9-4','w9-2':'u9-2','w9-3':'u10-3','w10-1':'u7-4','w11-1':'v11-4',
 'w13-4':'v11-1','w13-6':'v13-2','w13-6c':'v13-3'
};
(() => {
  const all = {};
  [window.EXERCISES || [], window.EXERCISES_2526, window.EXERCISES_2425].forEach(a => a.forEach(s => s.items.forEach(it => all[it.id] = it)));
  [window.EXERCISES_2526, window.EXERCISES_2425].forEach(a => a.forEach(s => {
    s.hidden = s.items.filter(it => window.EX_DUPES[it.id]).map(it => ({id: it.id, title: it.title, to: window.EX_DUPES[it.id], toTitle: (all[window.EX_DUPES[it.id]] || {}).title || ''}));
    s.items = s.items.filter(it => !window.EX_DUPES[it.id]);
  }));
})();
