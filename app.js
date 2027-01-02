{
// ================= Daten & Hilfen =================
const T = window.TOPICS, CARDS = window.CARDS, EXAMS = window.EXAMS, EXS = window.EXERCISES, QUIZ = window.QUIZ;
const TOP = Object.fromEntries(T.map(t => [t.id, t]));
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => dstr(new Date());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); const x = new Date(y, m - 1, d); x.setDate(x.getDate() + n); return dstr(x); };
const daysBetween = (a, b) => { const p = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }; return Math.round((p(b) - p(a)) / 864e5); };
const pct = x => Math.round(x * 100);
const tag = id => `<span class="tag" style="background:${TOP[id].color}">${esc(TOP[id].name)}</span>`;
const INTERVAL = [0, 1, 2, 4, 8, 16];
const LS = 'algo2-tracker-v1';

// Alle Klausur-Teilaufgaben flach
const PARTS = [];
EXAMS.forEach(e => e.tasks.forEach(t => t.parts.forEach(p => PARTS.push({key: `${e.id}/${t.id}/${p.id}`, exam: e, task: t, part: p, topic: t.topic, pts: p.pts}))));
const EXSETS = [
  {id: '2627', name: 'WiSe 2026/27', sheets: EXS, note: 'Blätter 2–9 mit allen Aufgaben (Blatt 5 auch mit der Aufgabe 5.1 aus der alternativen Fassung): Die Lösungswege folgen den inoffiziellen Lösungsvorschlägen aus dem Tutorium (kein offizielles Material), Fehler darin sind korrigiert und unter „Achtung“ vermerkt. Blatt 10 (ausgewählte Aufgaben) ist selbst ausgearbeitet.'},
  {id: '2526', name: 'WiSe 2025/26', sheets: window.EXERCISES_2526 || [], note: 'Blätter 2–13, nur Aufgaben, die 2026/27 nicht vorkommen (Wiederholungen sind bei jedem Blatt genannt). Die Lösungen der Blätter 3–13 folgen den offiziellen Musterlösungen („Vorstellung“), Blatt 2 ist selbst ausgearbeitet.'},
  {id: '2425', name: 'WiSe 2024/25', sheets: window.EXERCISES_2425 || [], note: 'Blätter 2–13, nur Aufgaben, die weder 2026/27 noch 2025/26 vorkommen (Wiederholungen sind bei jedem Blatt genannt). Es gibt keine offiziellen Lösungen, die Aufgaben sind selbst ausgearbeitet.'}
];
// Offizielle Punktzahlen der Übungsaufgaben (data_points.js)
const EXP = window.EX_POINTS || {};
EXSETS.forEach(set => set.sheets.forEach(s => s.items.forEach(it => {
  const d = EXP[it.id]; if (!d) return;
  it.pd = d; it.pts = d.split('+').reduce((a, x) => a + parseFloat(x), 0);
})));
const EXITEMS = [];
EXSETS.forEach(set => set.sheets.forEach(s => s.items.forEach(it => EXITEMS.push(Object.assign({sheet: s.sheet, set: set.id}, it)))));

// ================= Zustand & Speicherung =================
const blank = () => ({v: 1, ts: 0, cards: {}, parts: {}, ex: {}, quiz: {}, days: {}, examDate: '', newPerDay: 15, ans: {}, exSet: '2627', gf: {}, cardMode: 'flip'});
let S = blank();
try { const raw = localStorage.getItem(LS); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
let db = null, docRef = null, uid = null, writing = false, pending = false, timerId = null;
const syncEl = $('#sync');
const setSync = t => { syncEl.textContent = t; };
setSync('Lokal gespeichert');

function save() {
  S.ts = Date.now();
  try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {}
  if (!docRef) return;
  clearTimeout(timerId);
  timerId = setTimeout(flush, 1200);
}
async function flush() {
  if (!docRef) return;
  if (writing) { pending = true; return; }
  writing = true; setSync('Speichert …');
  try { await docRef.set(JSON.parse(JSON.stringify(S))); setSync('In deinem Konto gespeichert'); }
  catch (e) { setSync('Nur lokal gespeichert'); }
  writing = false;
  if (pending) { pending = false; flush(); }
}
function logDay(n = 1) { const d = today(); S.days[d] = (S.days[d] || 0) + n; }

(async () => {
  try {
    if (!window.claude?.use) return;
    const [dbn, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!dbn || !user) return;
    const id = await user.id();
    if (!id) return;
    db = dbn; uid = id;
    const ref = db.doc('data/users/' + id + '/progress');
    let done = false;
    const to = setTimeout(() => { if (!done) setSync('Nur lokal gespeichert'); }, 10000);
    const snap = await ref.get();
    done = true; clearTimeout(to);
    docRef = ref;
    if (snap.exists) {
      const remote = snap.data();
      if ((remote.ts || 0) > (S.ts || 0)) {
        S = Object.assign(blank(), JSON.parse(JSON.stringify(remote)));
        try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {}
        route();
      } else if ((S.ts || 0) > (remote.ts || 0)) flush();
    } else if (S.ts) flush();
    setSync('In deinem Konto gespeichert');
  } catch (e) { setSync('Nur lokal gespeichert'); }
})();

// ================= Fortschritt berechnen =================
const cardVal = c => Math.min((S.cards[c.id]?.b) || 0, 4) / 4;
const sVal = s => s === 2 ? 1 : s === 1 ? 0.5 : 0;
// Anteil einer Teilaufgabe: bewertete Abgabe (Claude oder eigene Punkte) hat Vorrang vor der Selbsteinschätzung
const pVal = (key, st) => { const g = S.gf[key]; return g && g.m ? Math.max(0, Math.min(1, g.p / g.m)) : sVal(st); };
function stats(topic) {
  const cs = CARDS.filter(c => !topic || c.t === topic);
  const ps = PARTS.filter(p => !topic || p.topic === topic);
  const xs = EXITEMS.filter(p => !topic || p.topic === topic);
  const qs = QPOOL.filter(x => !topic || x.t === topic).map(x => [x, x.id]);
  const cardScore = cs.length ? cs.reduce((a, c) => a + cardVal(c), 0) / cs.length : 0;
  const ptsTot = ps.reduce((a, p) => a + p.pts, 0);
  const ptsGot = ps.reduce((a, p) => a + p.pts * pVal(p.key, S.parts[p.key]), 0);
  const examScore = ptsTot ? ptsGot / ptsTot : 0;
  // Übungsblätter und Beweis-Übungen: nach Punkten gewichtet (Aufgaben ohne Punktangabe zählen 1 Punkt)
  const bs = (window.PROOFS || []).filter(p => p.s === 'u' && (!topic || p.t === topic)).map(p => ({id: 'bw-' + p.id, pts: p.pts || 1}));
  const exTot = xs.reduce((a, x) => a + (x.pts || 1), 0);
  const exGot = xs.reduce((a, x) => a + (x.pts || 1) * pVal(x.id, S.ex[x.id]), 0);
  const exScore = exTot ? exGot / exTot : 0;
  const pfTot = bs.reduce((a, x) => a + x.pts, 0);
  const pfGot = bs.reduce((a, x) => a + x.pts * pVal(x.id, S.ex[x.id]), 0);
  const pfScore = pfTot ? pfGot / pfTot : 0;
  const qScore = qs.length ? qs.filter(([q, i]) => S.quiz[i] === 1).length / qs.length : 0;
  const mastered = cs.filter(c => (S.cards[c.id]?.b || 0) >= 3).length;
  const seen = cs.filter(c => S.cards[c.id]).length;
  const partsDone = ps.filter(p => S.parts[p.key] !== undefined).length;
  // Gewichte; Bereiche ohne Aufgaben in diesem Kapitel (z.B. keine Beweis-Übungen) werden anteilig auf die übrigen verteilt
  const parts = [[0.35, cardScore, cs.length], [0.35, examScore, ptsTot], [0.15, exScore, exTot], [0.05, pfScore, pfTot], [0.10, qScore, qs.length]].filter(x => x[2]);
  const wsum = parts.reduce((a, x) => a + x[0], 0);
  const overall = wsum ? parts.reduce((a, x) => a + x[0] * x[1], 0) / wsum : 0;
  return {cs, ps, cardScore, examScore, exScore, pfScore, qScore, overall, mastered, seen, partsDone, ptsTot, ptsGot, exTot, exGot, pfTot, pfGot};
}
function dueCards(topic) {
  const t = today();
  return CARDS.filter(c => (!topic || c.t === topic) && S.cards[c.id] && S.cards[c.id].b > 0 && S.cards[c.id].due <= t);
}
const newCards = topic => CARDS.filter(c => (!topic || c.t === topic) && !S.cards[c.id]);
function streak() {
  let n = 0, d = today();
  if (!S.days[d]) d = addDays(d, -1);
  while (S.days[d]) { n++; d = addDays(d, -1); }
  return n;
}

// ================= Routing =================
const nav = $('#nav');
function route() {
  const h = (location.hash || '#start').slice(1);
  const base = h.split('-')[0];
  nav.querySelectorAll('a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href').slice(1) === (base === 'thema' ? 'themen' : base === 'klausur' ? 'klausuren' : base) ? 'page' : 'false'));
  if (base === 'karten') renderCards(h.split('-')[1]);
  else if (base === 'themen') renderTopics();
  else if (base === 'thema') renderTopic(h.split('-')[1]);
  else if (base === 'klausuren') renderExams(h.split('-')[1]);
  else if (base === 'klausur') renderExam(h.slice(8));
  else if (base === 'uebungen') renderEx(h.split('-')[1]);
  else if (base === 'test') renderQuiz(h.split('-')[1]);
  else if (base === 'beweise') renderProofs(h.split('-')[1]);
  else if (base === 'spickzettel') renderCheat();
  else renderHome();
  document.body.classList.toggle('cheatmode', base === 'spickzettel');
}
addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });

// ================= Übersicht =================
function renderHome() {
  const all = stats();
  const due = dueCards().length, nw = newCards().length;
  const st = streak();
  let countdown = '';
  if (S.examDate) {
    const n = daysBetween(today(), S.examDate);
    countdown = n >= 0 ? `<b>${n}</b> Tage bis zur Klausur` : 'Klausurtermin liegt in der Vergangenheit';
  }
  const days = [];
  for (let i = 27; i >= 0; i--) days.push(addDays(today(), -i));
  const maxD = Math.max(1, ...days.map(d => S.days[d] || 0));
  const weakest = T.map(t => [t, stats(t.id).overall]).sort((a, b) => a[1] - b[1])[0][0];
  view.innerHTML = `
  <section class="hero">
   <div>
    <h1>Dein Stand in ALGO2</h1>
    <div class="row" style="align-items:flex-end;gap:24px;margin:10px 0 18px">
     <div><div class="big">${pct(all.overall)}%</div><div class="mute">klausurbereit (geschätzt)</div></div>
     <div class="small" style="line-height:1.7">
      <div><b>${all.mastered}</b> von ${CARDS.length} Karten sicher</div>
      <div><b>${Math.round(all.ptsGot)}</b> von ${all.ptsTot} Klausurpunkten gelöst</div>
      <div><b>${fmtP(Math.round(all.exGot * 2) / 2)}</b> von ${fmtP(all.exTot)} Übungsblatt-Punkten</div>
      <div><b>${fmtP(Math.round(all.pfGot * 2) / 2)}</b> von ${fmtP(all.pfTot)} Punkten bei Beweis-Übungen</div>
      <div><b>${st}</b> ${st === 1 ? 'Tag' : 'Tage'} in Folge gelernt</div>
     </div>
    </div>
    <div class="box">
     <h3>Kapitel</h3>
     ${T.map(t => { const s = stats(t.id); return `<div class="chap">
       <a href="#thema-${t.id}">${t.nr}. ${esc(t.name)}</a>
       <div class="bar" title="Karten ${pct(s.cardScore)} %, Klausur ${pct(s.examScore)} %, Übungsblätter ${pct(s.exScore)} %${s.pfTot ? `, Beweis-Übungen ${pct(s.pfScore)} %` : ''}, Schnelltest ${pct(s.qScore)} %"><i style="width:${pct(s.overall)}%;background:${t.color}"></i></div>
       <span class="small">${pct(s.overall)} %</span></div>`; }).join('')}
     <p class="small mute" style="margin:10px 0 0">Gewichtung: 35 % Karteikarten, 35 % Altklausur-Punkte, 15 % Übungsblatt-Punkte, 5 % Punkte der Beweis-Übungen, 10 % Schnelltest. Kapitel ohne Beweis-Übungen (Approximation, Sortieren) verteilen diese 5 % auf die anderen Bereiche.</p>
    </div>
   </div>
   <div class="grid">
    <div class="box">
     <h2>Heute</h2>
     <p><b>${due}</b> Karten fällig · <b>${Math.min(nw, S.newPerDay)}</b> neue Karten bereit</p>
     <div class="row"><a href="#karten"><button class="pri">Karteikarten lernen</button></a><a href="#test"><button>Schnelltest</button></a></div>
     <p class="small" style="margin:14px 0 0">Schwächstes Kapitel: <a href="#thema-${weakest.id}">${esc(weakest.name)}</a> – <a href="#klausuren-${weakest.id}">Klausuraufgaben dazu</a></p>
    </div>
    <div class="box">
     <h3>Klausurtermin</h3>
     <div class="row"><input type="date" id="examDate" value="${esc(S.examDate)}" aria-label="Klausurtermin"> <span>${countdown}</span></div>
    </div>
    <div class="box">
     <h3>Lerntage (letzte 4 Wochen)</h3>
     <div class="days" aria-label="Aktivität pro Tag">${days.map(d => { const v = S.days[d] || 0; return `<i class="${v ? '' : 'z'}" style="height:${v ? Math.max(8, v / maxD * 100) : 3}%" title="${d}: ${v} Aktionen"></i>`; }).join('')}</div>
     <div class="row small mute" style="justify-content:space-between;margin-top:4px"><span>vor 4 Wochen</span><span>heute</span></div>
    </div>
   </div>
  </section>
  <section style="margin-top:34px">
   <h2>Altklausuren</h2>
   <div class="grid g3">${EXAMS.map(examCard).join('')}</div>
  </section>`;
  $('#examDate').addEventListener('change', e => { S.examDate = e.target.value; save(); renderHome(); });
}
function examCard(e) {
  const ps = PARTS.filter(p => p.exam === e);
  const got = ps.reduce((a, p) => a + p.pts * pVal(p.key, S.parts[p.key]), 0);
  const done = ps.filter(p => S.parts[p.key] !== undefined).length;
  return `<a class="box examcard" href="#klausur-${e.id}">
   <h3>${esc(e.title)}</h3><div class="small mute">${esc(e.sem)} · ${e.total} Punkte · ${e.minutes} Min.</div>${e.older ? `<div class="proftag">${esc(e.prof)} · ${e.tasks.length} Aufgaben übernommen</div>` : ''}
   <div class="bar" style="margin:12px 0 6px"><i style="width:${got / e.total * 100}%;background:var(--ok)"></i></div>
   <div class="small">${Math.round(got)} / ${e.total} Punkte · ${done}/${ps.length} Teilaufgaben bearbeitet</div></a>`;
}

// ================= Karteikarten =================
let session = null;
function startSession(topic, mode) {
  let q;
  if (mode === 'alle') q = CARDS.filter(c => !topic || c.t === topic).map(c => c.id);
  else if (/^fach\d$/.test(mode)) { const f = +mode[4]; q = CARDS.filter(c => (!topic || c.t === topic) && ((S.cards[c.id]?.b) || 0) === f).map(c => c.id); }
  else if (mode === 'schwach') q = CARDS.filter(c => (!topic || c.t === topic) && S.cards[c.id] && S.cards[c.id].b <= 2).map(c => c.id);
  else q = [...dueCards(topic).map(c => c.id), ...newCards(topic).slice(0, S.newPerDay).map(c => c.id)];
  for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
  session = {topic: topic || '', mode, q, done: 0, shown: false, total: q.length};
}
const MC = window.CARD_MC || {};
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Ergebnis wird automatisch bestimmt (MC: Auswahl, eigene Antwort: Claude bzw. Stichwortabgleich); r: 0 falsch, 1 teilweise, 2 richtig
const RES = ['falsch → zurück in Fach 1', 'teilweise → Fach bleibt, morgen wieder', 'richtig → ein Fach weiter'];
const nextRow = r => `<div class="row" style="justify-content:space-between;align-items:center">${r === undefined ? '<span></span>' : `<span class="small mute">Lernkartei: ${RES[r]}</span>`}<span class="row" style="margin:0"><button id="again" class="small">Nochmal lösen</button><button class="pri" id="next" data-res="${r === undefined ? '' : r}" ${r === null ? 'disabled' : ''}>Weiter <span class="small">(Enter)</span></button></span></div>`;
// Stichwortabgleich, falls Claude nicht verfügbar ist
const STOP = new Set('aber alle allen also auch auf aus bei beim bzw dann dass dem den der des die dies diese dieser durch eine einem einen einer eines falls für gibt hat ist jede jeder jedes kann keine man mit muss nach nicht noch nur oder ohne sich sie sind so über um und von vor wenn wird wir zu zum zur genau gilt immer sein werden heißt'.split(' '));
const kw = t => [...new Set(String(t).toLowerCase().replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').split(/[^\p{L}\p{N}≤≥⊆∈∉≠⇔⇒∀∃∪∩εαχωντ₀-₉⁰-⁹]+/u).filter(w => w && (w.length >= 4 || /[^a-zäöüß]/.test(w)) && !STOP.has(w)))];
function autoVerdict(typed, ans) {
  const A = kw(ans), Y = new Set(kw(typed));
  if (!typed.trim()) return {urteil: 'falsch', feedback: 'Keine Antwort.', auto: true};
  const stem = w => w.slice(0, 6);
  const Ys = new Set([...Y].map(stem));
  const hit = A.filter(w => Y.has(w) || (w.length >= 6 && Ys.has(stem(w))));
  const q = A.length ? hit.length / A.length : 0;
  const urteil = q >= 0.5 ? 'richtig' : q >= 0.25 ? 'teilweise' : 'falsch';
  return {urteil, auto: true, feedback: `${hit.length} von ${A.length} Stichwörtern der Musterantwort gefunden${hit.length ? ' (' + hit.slice(0, 8).join(', ') + (hit.length > 8 ? ', …' : '') + ')' : ''}.`};
}
function cardFront(cur) {
  const quiz = S.cardMode === 'quiz', mc = quiz && MC[cur.id];
  const st = session;
  const head = `<div class="row" style="justify-content:space-between">${tag(cur.t)}<span class="small mute">${quiz ? (mc ? 'Multiple Choice · ' : 'Eigene Antwort · ') : ''}${st.done + 1} / ${st.done + st.q.length}${/^fach/.test(st.mode) ? ' · ' + (st.mode === 'fach0' ? 'Neu' : 'Fach ' + st.mode[4]) : ''}</span></div>`;
  if (!quiz) return `${head}<div class="q">${cur.q}</div>
      ${st.shown ? `<div class="a">${cur.a}</div><p class="small mute" style="margin:0">Durchgehen ändert die Lernkartei nicht – geprüft wird im Modus „Abfragen“.</p>${nextRow()}` : `<div style="margin-top:auto"><button class="pri" id="show">Antwort zeigen <span class="small">(Leertaste)</span></button></div>`}`;
  if (mc) {
    if (!st.order) st.order = shuffle(mc.o.map((_, i) => i));
    const picked = st.pick !== undefined && st.pick !== null;
    return `${head}<div class="q">${mc.q ? esc(mc.q) : cur.q}</div>
      <div class="mc" role="group" aria-label="Antwortmöglichkeiten">${st.order.map((oi, k) => {
        const cls = !picked ? '' : oi === 0 ? 'ok' : oi === st.pick ? 'bad' : 'dim';
        return `<button data-mc="${oi}" class="${cls}" ${picked ? 'disabled' : ''}><b>${'ABCD'[k]}</b> ${esc(mc.o[oi])}</button>`; }).join('')}</div>
      ${picked ? `<div class="${st.pick === 0 ? 'ans' : 'pit'}"><b>${st.pick === 0 ? 'Richtig!' : 'Leider falsch.'}</b> Ausführliche Antwort:</div><div class="a">${cur.a}</div>${nextRow(st.pick === 0 ? 2 : 0)}`
        : `<p class="small mute" style="margin:0">Tasten 1–4 wählen A–D.</p>`}`;
  }
  // eigene Antwort schreiben
  if (!st.shown) return `${head}<div class="q">${cur.q}</div>
      <label class="small mute" for="cardans">Deine Antwort</label>
      <textarea id="cardans" rows="4" placeholder="Antwort in eigenen Worten …">${esc(st.typed || '')}</textarea>
      <div class="row"><button class="pri" id="check">Antwort prüfen <span class="small">(Strg + Enter)</span></button><button id="skip">Weiß ich nicht</button></div>`;
  const v = st.verdict;
  const res = v ? ({richtig: 2, teilweise: 1, falsch: 0})[v.urteil] : null;
  return `${head}<div class="q">${cur.q}</div>
      ${st.typed ? `<div class="mine"><b>Deine Antwort:</b><div class="pre"></div></div>` : ''}
      <div class="a"><b>Musterantwort:</b><br>${cur.a}</div>
      <div id="verdict">${v ? `<div class="${v.urteil === 'richtig' ? 'ans' : v.urteil === 'teilweise' ? 'hint' : 'pit'}"><b>${v.urteil === 'richtig' ? '✓ Richtig' : v.urteil === 'teilweise' ? '◐ Teilweise richtig' : '✗ Falsch'}</b> <span class="small mute">(${v.auto ? 'automatischer Stichwortabgleich' : 'bewertet von Claude'})</span><br><span class="fbt"></span></div>`
        : `<p class="small mute" id="jstat" style="margin:0">Claude prüft deine Antwort …</p>`}</div>
      ${nextRow(res)}`;
}
function renderCards(topic) {
  if (!session || session.topic !== (topic || '')) startSession(topic, 'faellig');
  const inTopic = CARDS.filter(c => !topic || c.t === topic), tot = inTopic.length, mcN = inTopic.filter(c => MC[c.id]).length;
  const boxes = [0, 1, 2, 3, 4, 5].map(b => inTopic.filter(c => ((S.cards[c.id]?.b) || 0) === b).length);
  const cur = session.q[0] ? CARDS.find(c => c.id === session.q[0]) : null;
  const quiz = S.cardMode === 'quiz';
  view.innerHTML = `
  <h1>Karteikarten</h1>
  <div class="seg" role="group" aria-label="Lernmodus">
   <a href="#" data-cm="flip" aria-current="${!quiz}">Durchgehen <small>umdrehen &amp; lesen</small></a>
   <a href="#" data-cm="quiz" aria-current="${quiz}">Abfragen <small>Antwort wird automatisch geprüft</small></a>
  </div>
  <div class="chips" style="margin:10px 0 14px">
   <a href="#karten"><button class="chip" aria-pressed="${!topic}">Alle Kapitel</button></a>
   ${T.map(t => `<a href="#karten-${t.id}"><button class="chip" aria-pressed="${topic === t.id}">${t.nr}. ${esc(t.name)}</button></a>`).join('')}
  </div>
  <div class="hero">
   <div>
    ${cur ? `<div class="flash" id="flash">${cardFront(cur)}</div>`
      : `<div class="flash"><div class="q">Fertig für jetzt! 🎉</div><p>${session.total ? `Du hast ${session.done} Karten wiederholt.` : 'In dieser Auswahl ist gerade nichts fällig.'} Wähle unten einen anderen Modus oder ein Kapitel.</p></div>`}
    <div class="row" style="margin-top:14px">
     <button data-m="faellig">Fällige + neue</button>
     <button data-m="schwach">Nur schwache Karten</button>
     <button data-m="alle">Alle durchgehen</button>
    </div>
   </div>
   <div class="box">
    <h3>Lernkartei</h3>
    <p class="small mute">Im Modus „Abfragen“ prüft die App deine Antwort: Multiple Choice direkt, eigene Antworten bewertet Claude (sonst ein Stichwortabgleich mit der Musterantwort). Richtig ⇒ ein Fach weiter (wieder nach 1, 2, 4, 8, 16 Tagen), teilweise ⇒ morgen wieder, falsch ⇒ zurück in Fach 1. „Durchgehen“ ändert die Lernkartei nicht.</p>
    <p class="small" style="margin:10px 0 6px"><b>${topic ? esc(TOP[topic].nr + '. ' + TOP[topic].name) : 'Alle Kapitel'}</b> · ${tot} Karten. Tippe auf ein Fach, um nur dessen Karten zu lernen.</p>
    ${boxes.map((n, b) => `<button class="fach" data-fach="${b}" aria-pressed="${session.mode === 'fach' + b}" ${n ? '' : 'disabled'}><span>${b === 0 ? 'Neu' : 'Fach ' + b}</span><div class="bar"><i style="width:${n / Math.max(1, tot) * 100}%;background:${b === 0 ? 'var(--mute)' : b < 3 ? 'var(--mid)' : 'var(--ok)'}"></i></div><span class="small">${n} ${n === 1 ? 'Karte' : 'Karten'}</span></button>`).join('')}
    <p class="small mute" style="margin:12px 0 0">${mcN} dieser Karten haben eine Multiple-Choice-Variante, die übrigen ${tot - mcN} fragen eine eigene Antwort ab.</p>
    <div class="row" style="margin-top:14px"><label for="npd" class="small">Neue Karten pro Sitzung</label><input id="npd" type="number" min="1" max="100" value="${S.newPerDay}" style="width:90px"></div>
   </div>
  </div>`;
  const pre = view.querySelector('.mine .pre'); if (pre) pre.textContent = session.typed;
  const fbt = view.querySelector('.fbt'); if (fbt && session.verdict) fbt.textContent = session.verdict.feedback || '';
  view.querySelectorAll('[data-cm]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); S.cardMode = a.dataset.cm; resetCard(); save(); renderCards(topic); }));
  $('#show')?.addEventListener('click', () => { session.shown = true; renderCards(topic); });
  view.querySelectorAll('[data-mc]').forEach(b => b.addEventListener('click', () => { session.pick = +b.dataset.mc; renderCards(topic); }));
  const ta = $('#cardans');
  if (ta) symKeys(ta);
  if (ta) {
    ta.addEventListener('input', () => { session.typed = ta.value; });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); checkCard(topic, cur); } });
    if (!matchMedia('(pointer: coarse)').matches) ta.focus();
  }
  $('#check')?.addEventListener('click', () => checkCard(topic, cur));
  $('#again')?.addEventListener('click', () => { resetCard(); renderCards(topic); });
  $('#skip')?.addEventListener('click', () => { session.typed = ''; session.shown = true; session.verdict = {urteil: 'falsch', feedback: 'Nicht gewusst – lies die Musterantwort und versuch es beim nächsten Mal.', auto: true}; renderCards(topic); });
  $('#next')?.addEventListener('click', e => nextCard(e.currentTarget.dataset.res, topic));
  view.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { startSession(topic, b.dataset.m); renderCards(topic); }));
  view.querySelectorAll('[data-fach]').forEach(b => b.addEventListener('click', () => { startSession(topic, 'fach' + b.dataset.fach); renderCards(topic); }));
  $('#npd').addEventListener('change', e => { S.newPerDay = Math.max(1, Math.min(100, +e.target.value || 15)); save(); });
}
function resetCard() { if (session) { session.shown = false; session.pick = null; session.order = null; session.typed = ''; session.verdict = null; } }
function checkCard(topic, cur) {
  session.typed = ($('#cardans')?.value || '').trim();
  session.shown = true;
  if (!session.typed) session.verdict = {urteil: 'falsch', feedback: 'Keine Antwort – schau dir die Musterantwort an.', auto: true};
  else if (!sample) session.verdict = autoVerdict(session.typed, cur.a);
  renderCards(topic);
  if (session.typed && sample) judgeCard(topic, cur);
}
async function judgeCard(topic, cur) {
  const id = cur.id, stat = $('#jstat'), btn = $('#judge');
  if (btn) btn.disabled = true;
  if (stat) stat.textContent = 'Claude vergleicht deine Antwort …';
  try {
    const r = await sample.json(`Du korrigierst eine Karteikarte im Modul Algorithmen und Datenstrukturen 2.
Frage: ${strip(cur.q)}
Musterantwort: ${strip(cur.a)}
Antwort der/des Studierenden: ${session.typed}

Beurteile, ob die Antwort inhaltlich stimmt. Andere Formulierungen sind in Ordnung; fehlende Kernpunkte machen sie „teilweise“, inhaltliche Fehler „falsch“.
Antworte nur mit JSON: {"urteil": "richtig" | "teilweise" | "falsch", "feedback": "1–3 Sätze auf Deutsch: was stimmt, was fehlt oder falsch ist"}`);
    if (!session || session.q[0] !== id) return;
    const u = ['richtig', 'teilweise', 'falsch'].includes(r?.urteil) ? r.urteil : 'teilweise';
    session.verdict = {urteil: u, feedback: String(r?.feedback || '').slice(0, 800)};
    renderCards(topic);
  } catch (e) {
    if (!session || session.q[0] !== id) return;
    session.verdict = autoVerdict(session.typed, cur.a);
    session.verdict.feedback = (e?.code === 'rate_limited' ? 'Claude ist gerade ausgelastet. ' : 'Claude ist gerade nicht erreichbar. ') + session.verdict.feedback;
    renderCards(topic);
  }
}
// Weiter: im Abfrage-Modus wird das automatische Ergebnis in die Lernkartei übernommen, beim Durchgehen nicht
function nextCard(res, topic) {
  if (res === '' || res === undefined) { session.q.shift(); session.done++; resetCard(); renderCards(topic); return; }
  rate(+res, topic);
}
function rate(r, topic) {
  const id = session.q.shift();
  const c = S.cards[id] || {b: 0, n: 0};
  const t = today();
  if (r === 0) { c.b = 1; c.due = t; session.q.splice(Math.min(3, session.q.length), 0, id); }
  else if (r === 1) { c.b = Math.max(1, c.b); c.due = addDays(t, 1); }
  else if (r === 2) { c.b = Math.min(5, c.b + 1); c.due = addDays(t, INTERVAL[c.b]); }
  else { c.b = Math.min(5, c.b + 2); c.due = addDays(t, INTERVAL[c.b] * 1.5 | 0); }
  c.n = (c.n || 0) + 1; c.last = t;
  S.cards[id] = c;
  if (r !== 0) session.done++;
  resetCard();
  logDay(); save(); renderCards(topic);
}
addEventListener('keydown', e => {
  if (!location.hash.startsWith('#karten') || !session || !session.q.length || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  const topic = location.hash.split('-')[1];
  const answered = session.shown || (session.pick !== null && session.pick !== undefined);
  const mcOpen = S.cardMode === 'quiz' && MC[session.q[0]] && !answered;
  if (mcOpen && '1234'.includes(e.key) && e.key && session.order) { session.pick = session.order[+e.key - 1]; renderCards(topic); }
  else if (e.key === ' ' && S.cardMode !== 'quiz' && !session.shown) { e.preventDefault(); session.shown = true; route(); }
  else if (answered && e.key === 'Enter') { const b = $('#next'); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
});

// ================= Themen =================
function renderTopics() {
  view.innerHTML = `<h1>Themen &amp; Kochrezepte</h1>
  <p class="mute">Kurzskript zu allen sechs Kapiteln, mit Schritt-für-Schritt-Rezepten für die typischen Klausuraufgaben.</p>
  <div class="grid g3" style="margin-top:18px">${T.map(t => { const s = stats(t.id); return `<a class="box examcard" href="#thema-${t.id}">
   <div class="row" style="justify-content:space-between"><h3 style="margin:0">${t.nr}. ${esc(t.name)}</h3><span class="small">${pct(s.overall)} %</span></div>
   <div class="small mute">${esc(t.short)}</div>
   <div class="bar" style="margin-top:12px"><i style="width:${pct(s.overall)}%;background:${t.color}"></i></div>
   <div class="small" style="margin-top:6px">${s.cs.length} Karten · ${s.ps.length} Klausur-Teilaufgaben</div></a>`; }).join('')}</div>`;
}
function renderTopic(id) {
  const t = TOP[id]; if (!t) return renderTopics();
  const s = stats(id);
  view.innerHTML = `<p><a href="#themen">← Alle Themen</a></p>
  <h1>${t.nr}. ${esc(t.name)}</h1>
  <div class="row" style="margin:8px 0 18px">
   <a href="#karten-${id}"><button class="pri">${s.cs.length} Karten üben</button></a>
   <a href="#klausuren-${id}"><button>${s.ps.length} Klausuraufgaben</button></a>
   <a href="#test-${id}"><button>Schnelltest</button></a>
  </div>
  <div class="hint"><b>In der Klausur:</b> ${esc(t.exam)}</div>
  <div class="grid g2" style="margin-top:20px">
   <div><h2>Das Wichtigste</h2>${t.summary}</div>
   <div class="grid">
    <div class="box"><h3>Dein Stand</h3>
     <div class="small">Karteikarten</div><div class="bar"><i style="width:${pct(s.cardScore)}%;background:${t.color}"></i></div>
     <div class="small" style="margin-top:8px">Klausurpunkte (${Math.round(s.ptsGot)} / ${s.ptsTot})</div><div class="bar"><i style="width:${pct(s.examScore)}%;background:var(--ok)"></i></div>
     <div class="small" style="margin-top:8px">Übungsblätter (${fmtP(Math.round(s.exGot * 2) / 2)} / ${fmtP(s.exTot)} P.)</div><div class="bar"><i style="width:${pct(s.exScore)}%;background:var(--mid)"></i></div>
     ${s.pfTot ? `<div class="small" style="margin-top:8px">Beweis-Übungen (${fmtP(Math.round(s.pfGot * 2) / 2)} / ${fmtP(s.pfTot)} P.)</div><div class="bar"><i style="width:${pct(s.pfScore)}%;background:var(--mid)"></i></div>` : ''}
     <div class="small" style="margin-top:8px">Schnelltest</div><div class="bar"><i style="width:${pct(s.qScore)}%;background:var(--blue)"></i></div>
    </div>
    <div class="box"><h3>Typische Fehler</h3><ul>${t.pitfalls.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
   </div>
  </div>
  ${defsHtml(id)}
  <h2 style="margin-top:30px">Kochrezepte für Aufgabentypen</h2>
  <div class="grid g2">${t.recipes.map(r => `<div class="box recipe"><h3>${esc(r.title)}</h3><ol>${r.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>
  ${(window.PROOF_RECIPES || {})[id] ? `<h2 style="margin-top:30px">Kochrezepte für die wichtigen Beweise</h2>
  <p class="mute small">Der Beweis als Abfolge von Handgriffen. Die ausführlichen Beweise aus dem Skript stehen im Reiter <a href="#beweise-${id}">Beweise</a>.</p>
  <div class="grid g2">${window.PROOF_RECIPES[id].map(r => `<div class="box recipe"><div class="small mute">${esc(r.ref)}</div><h3 style="margin-top:2px">${esc(r.title)}</h3><ol>${r.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>` : ''}`;
}

// Definitionen des Kapitels (Vorlesungsskript + Ergänzungen aus Wegener)
function defsHtml(id) {
  const ds = (window.DEFS || {})[id]; if (!ds || !ds.length) return '';
  const nw = ds.filter(d => d.w).length;
  return `<h2 style="margin-top:30px">Definitionen <span class="small mute">${ds.length}${nw ? ` · ${nw} mit Ergänzung aus Wegener` : ''}</span></h2>
  <p class="small mute" style="margin-top:-4px">Nach dem Vorlesungsskript. <span class="wtag">Wegener</span> markiert Zusatzwissen aus I. Wegener, <i>Theoretische Informatik</i> – nur zu Inhalten, die auch im Skript vorkommen.
   <button class="small" data-defs="open" style="margin-left:6px">Alle aufklappen</button></p>
  <div class="defs">${ds.map(d => `<details class="def"><summary><b>${esc(d.n)}</b>${d.w ? ' <span class="wtag">Wegener</span>' : ''}<span class="small mute"> · ${esc(d.s)}</span></summary>
    <div class="dd">${d.d}</div>
    ${d.w ? `<div class="wbox"><div class="small"><b>Mehr dazu bei Wegener</b> <span class="mute">(${esc(d.ws)})</span></div>${d.w}</div>` : ''}</details>`).join('')}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-defs]'); if (!b) return;
  const open = b.dataset.defs === 'open';
  document.querySelectorAll('details.def').forEach(d => { d.open = open; });
  b.dataset.defs = open ? 'close' : 'open'; b.textContent = open ? 'Alle zuklappen' : 'Alle aufklappen';
});

// ================= Altklausuren =================
function renderExams(topic) {
  const ps = topic ? PARTS.filter(p => p.topic === topic) : null;
  view.innerHTML = `<h1>Altklausuren</h1>
  <p class="mute">Jede Teilaufgabe: erst selbst versuchen, dann Hinweis, dann Lösung Schritt für Schritt aufdecken und ehrlich bewerten. Alle Lösungen folgen den offiziellen Lösungsskizzen und sind ausführlich ergänzt.</p>
  <div class="chips" style="margin:12px 0 18px">
   <a href="#klausuren"><button class="chip" aria-pressed="${!topic}">Nach Klausur</button></a>
   ${T.map(t => `<a href="#klausuren-${t.id}"><button class="chip" aria-pressed="${topic === t.id}">${esc(t.name)}</button></a>`).join('')}
  </div>
  ${topic ? `<h2>${esc(TOP[topic].name)}: alle Aufgaben</h2><div id="parts"></div>` : `<h2>Prof. Srivastav (WiSe 2024/25 und 2025/26)</h2><div class="grid g3">${EXAMS.filter(e => !e.older).map(examCard).join('')}</div>
   <h2 class="olderhead">Ältere Klausuren anderer Professoren (WiSe 2020/21 – 2023/24)</h2>
   <p class="small mute">Nur die Aufgaben, deren Thema auch in den Klausuren 2024/25 und 2025/26 vorkommt (Sortieren, Komplexität/NP, Entscheidbarkeit, Flüsse, LP, Approximation/Matching). Weggelassen wurden z. B. Turingmaschinen-Simulation, Radix Sort, Scheduling, amortisierte Analyse und Floyd-Warshall. Die Aufgabennummern entsprechen dem Original, daher fehlen manche Nummern; die Punktzahl ist die Summe der übernommenen Teilaufgaben.</p>
   <div class="grid g3">${EXAMS.filter(e => e.older).map(examCard).join('')}</div>`}`;
  if (topic) {
    const box = $('#parts');
    let last = null;
    ps.forEach(p => {
      if (last !== p.exam.id + p.task.id) {
        const h = document.createElement('h3'); h.style.marginTop = '26px';
        h.innerHTML = `${esc(p.exam.title)} · Aufgabe ${esc(p.task.id)}: ${esc(p.task.title)}`;
        box.appendChild(h);
        if (p.task.intro) { const d = document.createElement('p'); d.className = 'small'; d.textContent = p.task.intro; box.appendChild(d); }
        if (p.task.img) { const f = document.createElement('figure'); f.innerHTML = `<img src="${p.task.img}" alt="Abbildung zur Aufgabe">`; box.appendChild(f); }
        last = p.exam.id + p.task.id;
      }
      box.appendChild(partEl(p.key, p.part, p.task, p.exam, 'parts'));
    });
  }
}
let timerEnd = 0, timerInt = null;
function renderExam(id) {
  const e = EXAMS.find(x => x.id === id); if (!e) return renderExams();
  const ps = PARTS.filter(p => p.exam === e);
  const got = ps.reduce((a, p) => a + p.pts * pVal(p.key, S.parts[p.key]), 0);
  view.innerHTML = `<p><a href="#klausuren">← Alle Klausuren</a></p>
  <h1>${esc(e.title)}</h1>
  <p class="mute">${esc(e.sem)} · ${e.total} Punkte · ${e.minutes} Minuten · Lösung: ${esc(e.source)}</p>
  ${e.older ? `<p class="small mute">Klausur von ${esc(e.prof)} (Original ${e.orig} Punkte). Übernommen wurden nur Aufgaben zu Themen, die auch 2024/25 und 2025/26 drankamen; die Simulationszeit ist entsprechend gekürzt.</p>` : ''}
  <div class="row" style="margin:10px 0 6px"><b>${Math.round(got)} / ${e.total} Punkte</b> <span class="mute small">(gelöst = volle, teilweise = halbe Punkte)</span>
   <button id="sim">${timerEnd ? 'Simulation beenden' : `Klausursimulation starten (${e.minutes} Min.)`}</button></div>
  <div class="bar" style="margin-bottom:14px"><i style="width:${got / e.total * 100}%;background:var(--ok)"></i></div>
  <div class="toc">${e.tasks.map(t => `<a href="#" data-j="t${esc(t.id)}"><button class="chip">${esc(t.id)}. ${esc(t.title)}</button></a>`).join('')}</div>
  <div id="tasks"></div>`;
  const box = $('#tasks');
  e.tasks.forEach(t => {
    const sec = document.createElement('section');
    sec.id = 't' + t.id; sec.style.marginTop = '30px';
    const pts = t.parts.reduce((a, p) => a + p.pts, 0);
    sec.innerHTML = `<h2>Aufgabe ${esc(t.id)}: ${esc(t.title)} <span class="small mute">(${pts} P.)</span> ${tag(t.topic)}</h2>
     ${t.intro ? `<p>${esc(t.intro)}</p>` : ''}${t.img ? `<figure><img src="${t.img}" alt="Abbildung zu Aufgabe ${esc(t.id)}"></figure>` : ''}`;
    t.parts.forEach(p => sec.appendChild(partEl(`${e.id}/${t.id}/${p.id}`, p, t, e, 'exam')));
    box.appendChild(sec);
  });
  view.querySelectorAll('[data-j]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); document.getElementById(a.dataset.j)?.scrollIntoView({behavior: 'smooth'}); }));
  $('#sim').addEventListener('click', () => {
    if (timerEnd) { stopTimer(); } else { timerEnd = Date.now() + e.minutes * 60000; tick(); timerInt = setInterval(tick, 1000); }
    renderExam(id);
  });
}
function tick() {
  const el = $('#timer');
  const left = Math.max(0, timerEnd - Date.now());
  const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
  el.innerHTML = `<div class="timer"><span>Klausursimulation: ${m}:${pad(s)} übrig${left ? '' : ' – Zeit ist um!'}</span><button id="tstop">Beenden</button></div>`;
  $('#tstop').onclick = () => { stopTimer(); route(); };
}
function stopTimer() { timerEnd = 0; clearInterval(timerInt); $('#timer').innerHTML = ''; }

// Eine Teilaufgabe (Klausur oder Übung) als Element
function partEl(key, p, task, exam, kind) {
  const isEx = kind === 'ex';
  const store = isEx ? S.ex : S.parts;
  const el = document.createElement('div');
  el.className = 'part';
  let shown = 0, hint = false;
  const steps = p.steps || [];
  const head = document.createElement('div');
  const solve = document.createElement('div');
  const sol = document.createElement('div');
  const tbox = document.createElement('div'); tbox.className = 'tutorbox';
  el.append(head, solve, sol, tbox);
  head.innerHTML = `<h4><span class="dot"></span>${isEx ? esc(p.title) + ' ' + tag(p.topic) : esc(p.id) + ')'} ${p.pts ? `<span class="small mute ptag">${fmtP(p.pts)} P.${p.pd && p.pd.includes('+') ? ' (' + esc(p.pd.replace(/\./g, ',').replace(/\+/g, ' + ')) + ')' : ''}</span>` : ''}</h4>
     <div>${esc(p.q)}</div>
     ${p.img ? `<figure><img src="${p.img}" alt="Abbildung"></figure>` : ''}`;
  solvePanel(solve, key, p, task, exam, {kind, store, redraw: () => el._draw && el._draw(), resetSol: () => { shown = 0; hint = false; draw(); }});
  const draw = () => {
    const st = store[key];
    head.querySelector('.dot').className = 'dot ' + (st === undefined ? '' : 's' + st);
    if (kind === 'exam' && timerEnd) {
      sol.innerHTML = `<p class="small mute" style="margin:8px 0 0">Klausursimulation läuft: Hinweise, Lösungen und Bewertung erscheinen, wenn du die Simulation beendest.</p>`;
      return;
    }
    const g = S.gf[key];
    sol.innerHTML = `
     ${hint && p.hint ? `<div class="hint"><b>Hinweis:</b> ${esc(p.hint)}</div>` : ''}
     ${shown ? `<ol class="steps">${steps.slice(0, shown).map(x => `<li>${x}</li>`).join('')}</ol>` : ''}
     ${shown >= steps.length && shown ? `<div class="ans"><b>Ergebnis:</b> ${esc(p.answer || '')}</div>${p.pitfall ? `<div class="pit"><b>Achtung:</b> ${esc(p.pitfall)}</div>` : ''}` : ''}
     <div class="row" style="margin-top:8px">
      ${p.hint && !hint ? `<button data-a="hint">Hinweis</button>` : ''}
      ${shown < steps.length ? `<button data-a="next">${shown ? 'Nächster Schritt' : 'Lösung Schritt für Schritt'}</button><button data-a="all">Alles zeigen</button>` : `<button data-a="hide">Lösung verbergen</button>`}
      <button data-a="tutor" class="tbtn" ${sample ? '' : 'hidden'}>Frag Claude</button>
     </div>
     <div class="row" style="margin-top:10px"><span class="small mute">${g ? `Bewertet mit ${fmtP(g.p)} / ${fmtP(g.m)} P. – oder selbst einschätzen:` : 'Wie lief es?'}</span>
      <span class="st">
       <button class="s2" data-s="2" aria-pressed="${st === 2}">Gelöst</button>
       <button class="s1" data-s="1" aria-pressed="${st === 1}">Teilweise</button>
       <button class="s0" data-s="0" aria-pressed="${st === 0}">Nicht gelöst</button>
      </span></div>`;
    sol.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
      const a = b.dataset.a;
      if (a === 'hint') hint = true;
      else if (a === 'next') shown++;
      else if (a === 'all') shown = steps.length;
      else if (a === 'hide') shown = 0;
      else if (a === 'tutor') { openTutor(tbox, p, task, exam, key); return; }
      draw();
    }));
    sol.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => {
      const v = +b.dataset.s;
      if (store[key] === v && !S.gf[key]) delete store[key]; else { store[key] = v; logDay(); }
      delete S.gf[key];
      save(); draw(); el._grade && el._grade();
      if (kind === 'exam') updateExamHeader(exam); else updateExPts();
    }));
  };
  draw();
  el._draw = draw;
  return el;
}

// ================= Selbst lösen: Text und Zeichnung =================
// ================= Zeichenleiste für Antwortfelder =================
// [Zeichen, LaTeX-Kürzel (auch tippbar, z.B. \in + Leertaste), Beschreibung]
const SYMS = [
  ['Mengen', [['∈', 'in', 'Element von'], ['∉', 'notin', 'nicht Element'], ['⊆', 'subseteq', 'Teilmenge'], ['⊊', 'subsetneq', 'echte Teilmenge'], ['∪', 'cup', 'Vereinigung'], ['∩', 'cap', 'Schnitt'], ['∖', 'setminus', 'ohne'], ['∅', 'emptyset', 'leere Menge'], ['×', 'times', 'Kreuzprodukt'], ['|', 'mid', 'Betrag / Mächtigkeit'], ['{ }', 'set', 'Mengenklammern'], ['ℕ', 'N', 'natürliche Zahlen'], ['ℤ', 'Z', 'ganze Zahlen'], ['ℝ', 'R', 'reelle Zahlen'], ['Σ*', 'sigmastar', 'alle Wörter']]],
  ['Logik', [['⇒', 'Rightarrow', 'folgt'], ['⇐', 'Leftarrow', 'folgt aus'], ['⇔', 'iff', 'genau dann wenn'], ['∀', 'forall', 'für alle'], ['∃', 'exists', 'es gibt'], ['¬', 'neg', 'nicht'], ['∧', 'land', 'und'], ['∨', 'lor', 'oder'], ['→', 'to', 'Pfeil / Abbildung'], ['↦', 'mapsto', 'wird abgebildet auf'], ['←', 'leftarrow', 'Pfeil links'], ['∘', 'circ', 'Verkettung g∘f']]],
  ['Vergleich', [['≤', 'le', 'kleiner gleich'], ['≥', 'ge', 'größer gleich'], ['≠', 'neq', 'ungleich'], ['≈', 'approx', 'ungefähr'], ['≤ₚ', 'lep', 'polynomielle Reduktion'], ['<', 'lt', 'kleiner'], ['>', 'gt', 'größer'], ['±', 'pm', 'plus minus'], ['·', 'cdot', 'mal'], ['∞', 'infty', 'unendlich']]],
  ['Griechisch', [['ε', 'epsilon', 'epsilon (leeres Wort)'], ['δ', 'delta', 'delta (Übergang, Mindestgrad)'], ['Δ', 'Delta', 'Delta'], ['Σ', 'Sigma', 'Sigma (Alphabet)'], ['Γ', 'Gamma', 'Gamma (Bandalphabet)'], ['α', 'alpha', 'alpha'], ['β', 'beta', 'beta'], ['λ', 'lambda', 'lambda'], ['μ', 'mu', 'mu'], ['ν', 'nu', 'nu (Matchingzahl)'], ['τ', 'tau', 'tau (Überdeckungszahl)'], ['ω', 'omega', 'omega (Cliquenzahl)'], ['χ', 'chi', 'chi (chromatische Zahl)'], ['π', 'pi', 'pi'], ['φ', 'phi', 'phi'], ['Π', 'Pi', 'Pi (Problem)']]],
  ['Analysis', [['Θ', 'Theta', 'Theta'], ['Ω', 'Omega', 'Omega'], ['O', 'O', 'groß O'], ['∑', 'sum', 'Summe'], ['∏', 'prod', 'Produkt'], ['√', 'sqrt', 'Wurzel'], ['⌊', 'lfloor', 'abrunden links'], ['⌋', 'rfloor', 'abrunden rechts'], ['⌈', 'lceil', 'aufrunden links'], ['⌉', 'rceil', 'aufrunden rechts'], ['log', 'log', 'Logarithmus'], ['⟨', 'langle', 'Kodierung ⟨M⟩ links'], ['⟩', 'rangle', 'Kodierung rechts'], ['ᵀ', 'T', 'transponiert'], ['∗', 'ast', 'Stern (opt. Lösung x*)']]],
  ['Indizes', [['₀', '_0', 'tief 0'], ['₁', '_1', 'tief 1'], ['₂', '_2', 'tief 2'], ['₃', '_3', 'tief 3'], ['ᵢ', '_i', 'tief i'], ['ⱼ', '_j', 'tief j'], ['ₖ', '_k', 'tief k'], ['ₙ', '_n', 'tief n'], ['ₚ', '_p', 'tief p'], ['ε', '_eps', 'für H_ε'], ['²', '^2', 'hoch 2'], ['³', '^3', 'hoch 3'], ['ⁿ', '^n', 'hoch n'], ['ᵏ', '^k', 'hoch k'], ['⁻¹', '^-1', 'Urbild f⁻¹'], ['x̄', 'bar', 'Strich über dem vorigen Zeichen (Komplement L̄)']]]
];
const SYMIN = {'{ }': '{}', 'x̄': '\u0304'};
const TEX = {};
SYMS.forEach(([, ks]) => ks.forEach(([c, t]) => { if (/^[A-Za-z]+$/.test(t) && !TEX[t]) TEX[t] = SYMIN[c] || c; }));
Object.assign(TEX, {epsilon: 'ε', varepsilon: 'ε', leq: '≤', geq: '≥', ne: '≠', subset: '⊂', rightarrow: '→', implies: '⇒', Leftrightarrow: '⇔', le_p: '≤ₚ', bar: '\u0304'});
function insertAt(ta, str, back = 0) {
  const a = ta.selectionStart ?? ta.value.length, b = ta.selectionEnd ?? a;
  ta.setRangeText(str, a, b, 'end');
  if (back) ta.selectionStart = ta.selectionEnd = ta.selectionEnd - back;
  ta.dispatchEvent(new Event('input', {bubbles: true}));
}
let symTab = 0;
function symKeys(ta) {
  if (!ta || ta.closest('.symbox')) return;
  const box = document.createElement('div'); box.className = 'symbox';
  ta.parentNode.insertBefore(box, ta); box.appendChild(ta);
  const kb = document.createElement('div'); kb.className = 'symkb';
  box.appendChild(kb);
  const draw = () => {
    kb.innerHTML = `<div class="symtabs" role="tablist" aria-label="Zeichengruppen">${SYMS.map(([n], i) => `<button type="button" role="tab" aria-selected="${i === symTab}" data-g="${i}">${n}</button>`).join('')}</div>
     <div class="symrow">${SYMS[symTab][1].map(([c, t, d]) => `<button type="button" data-c="${esc(c)}" title="${esc(d)}${/^[A-Za-z]+$/.test(t) ? ' – oder \\' + esc(t) + ' tippen' : ''}" aria-label="${esc(d)}">${esc(c)}</button>`).join('')}</div>`;
  };
  draw();
  // Klicks auf die Tasten nehmen dem Textfeld nicht den Fokus (Cursor bleibt stehen)
  kb.addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault(); });
  kb.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.g !== undefined) { symTab = +b.dataset.g; draw(); return; }
    const c = b.dataset.c;
    if (c === '{ }') insertAt(ta, '{}', 1); else insertAt(ta, SYMIN[c] || c);
    ta.focus();
  });
  // Vorschau: LaTeX (K_3, x^{2}, \frac{a}{b}, $…$) wird gesetzt angezeigt
  const pv = document.createElement('div'); pv.className = 'texprev small nomx'; pv.hidden = true; pv.setAttribute('aria-live', 'polite');
  box.after(pv);
  const upd = () => { const v = ta.value; pv.hidden = !(window.texPreview && window.hasTex(v)); if (!pv.hidden) pv.innerHTML = '<span class="lab">Vorschau:</span>' + window.texPreview(v); };
  ta.addEventListener('input', upd); setTimeout(upd, 0);
  // LaTeX-Kürzel: \in, \le, \epsilon … werden nach Leertaste ersetzt
  ta.addEventListener('input', e => {
    if (e.inputType !== 'insertText' || e.data !== ' ') return;
    const pos = ta.selectionStart, before = ta.value.slice(0, pos - 1);
    const m = before.match(/\\([A-Za-z_]+)$/);
    if (!m || !TEX[m[1]]) return;
    const start = pos - 1 - m[0].length;
    ta.setRangeText(TEX[m[1]] + (TEX[m[1]] === '\u0304' ? '' : ' '), start, pos, 'end');
    ta.dispatchEvent(new Event('input', {bubbles: true}));
  });
}

const fmtP = x => String(Math.round(x * 2) / 2).replace('.', ',');
// Teilpunkte einer Übung (Punkte „3+2“): je Teilpunkt ein eigenes Lösungsfeld
const SUBLAB = {'u2-1': ['(i)', '(ii)'], 'u3-1': ['f₁', 'f₂']};
function subParts(key, p, kind) {
  if (kind !== 'ex' || !p.pd || !p.pd.includes('+')) return null;
  const pts = p.pd.split('+').map(x => parseFloat(x));
  let labs = SUBLAB[key];
  if (!labs) {
    const m = [...String(p.q).matchAll(/(^|\s)([a-e1-5])\)\s/g)].map(x => x[2] + ')');
    labs = m.length === pts.length ? m : pts.map((_, i) => 'abcdefgh'[i] + ')');
  }
  return pts.map((pt, i) => ({k: key + '~' + i, lab: labs[i], pts: pt}));
}
// Alle Felder einer Aufgabe: bei Teilpunkten die Teilfelder, dazu ein früheres Gesamtfeld, falls dort schon etwas steht
function fieldsOf(key, p, kind) {
  const subs = subParts(key, p, kind);
  if (!subs) return [{k: key, lab: '', pts: p.pts || 10}];
  const old = S.ans[key] || (DRW[key] && DRW[key].s.length);
  return old ? [{k: key, lab: 'Frühere Lösung (alle Teile zusammen)', pts: 0, legacy: 1}, ...subs] : subs;
}
const hasSkOf = k => !!(DRW[k] && DRW[k].s.length);

function solvePanel(box, key, p, task, exam, ctx) {
  box.className = 'solve';
  const bg = p.img || (task && (task.img || (task.parts || []).map(x => x.img).find(Boolean))) || '';
  const maxP = p.pts || 10;
  const multi = !!subParts(key, p, ctx.kind);
  let fields = fieldsOf(key, p, ctx.kind);
  box.innerHTML = `<div class="row">
     ${multi ? '' : `<button data-o="txt">Selbst lösen</button><button data-o="drw">Zeichenfläche</button>`}
     <button data-o="submit" class="pri">Lösung abgeben</button>
     ${ctx.kind === 'ex' ? '<button data-o="redo">Nochmal lösen</button>' : ''}
     <span class="small mute sv"></span></div>
    <div class="fields"></div>
    <div class="grade" aria-live="polite"></div>`;
  const sv = box.querySelector('.sv'), gbox = box.querySelector('.grade'), sub = box.querySelector('[data-o=submit]'), fbox = box.querySelector('.fields');
  const F = {};   // k -> {ta, txt, drw, pad, commit}
  const mark = () => {
    const n = fields.filter(f => S.ans[f.k] || hasSkOf(f.k));
    if (!multi) sv.textContent = n.length ? 'Gespeichert: ' + [S.ans[key] ? 'Text' : '', hasSkOf(key) ? 'Skizze' : ''].filter(Boolean).join(' + ') : '';
    else { const s = fields.filter(f => !f.legacy && (S.ans[f.k] || hasSkOf(f.k))).length; sv.textContent = s ? `Gespeichert: ${s} von ${fields.filter(f => !f.legacy).length} Teilen` : ''; }
  };
  function buildFields() {
    fbox.innerHTML = '';
    fields.forEach(f => {
      const fid = 'a-' + f.k.replace(/\W/g, '_');
      const w = document.createElement('div'); w.className = multi ? 'subf' + (f.legacy ? ' legacy' : '') : '';
      const hasT = !!S.ans[f.k], hasD = hasSkOf(f.k);
      w.innerHTML = `${multi ? `<div class="row subh"><b>${esc(f.lab)}</b>${f.pts ? `<span class="small mute">${fmtP(f.pts)} P.</span>` : ''}<button data-f="drw" aria-expanded="${hasD}" class="small">Zeichenfläche</button><span class="small mute fsv"></span></div>` : ''}
        <div class="stxt" ${multi || hasT ? '' : 'hidden'}>
         <label class="small mute" for="${fid}">${multi ? (f.legacy ? 'Vor der Aufteilung gespeichert – wird mit abgegeben. Leeren, wenn du alles in die Teilfelder übertragen hast.' : 'Deine Lösung zu ' + esc(f.lab)) : 'Deine Lösung (wird automatisch gespeichert)'}</label>
         <textarea id="${fid}" rows="${multi ? 3 : 5}" placeholder="${multi ? 'Lösung zu diesem Teil …' : 'Schreib deinen Lösungsweg hier hinein, z.B. Zertifikat, Reduktion, Flusswerte …'}"></textarea></div>
        <div class="sdrw" ${hasD ? '' : 'hidden'}></div>`;
      fbox.appendChild(w);
      const ta = w.querySelector('textarea'), o = {ta, txt: w.querySelector('.stxt'), drw: w.querySelector('.sdrw'), pad: null, w};
      symKeys(ta); ta.value = S.ans[f.k] || '';
      let t = null;
      o.commit = () => { clearTimeout(t); const v = ta.value; if (v.trim()) S.ans[f.k] = v; else delete S.ans[f.k]; save(); mark(); fmark(); };
      const fmark = () => { const e = w.querySelector('.fsv'); if (e) e.textContent = hasSkOf(f.k) ? 'Skizze gespeichert' : ''; };
      ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(o.commit, 500); });
      const onDrw = () => { mark(); fmark(); };
      if (hasD) o.pad = sketch(o.drw, f.k, bg, onDrw);
      o.toggleDrw = btn => {
        o.drw.hidden = !o.drw.hidden; btn && btn.setAttribute('aria-expanded', !o.drw.hidden);
        if (!o.drw.hidden && !o.pad) o.pad = sketch(o.drw, f.k, bg, onDrw);
        if (!o.drw.hidden && o.pad) o.pad.fit();
      };
      const fb = w.querySelector('[data-f=drw]'); if (fb) fb.onclick = () => o.toggleDrw(fb);
      fmark();
      F[f.k] = o;
    });
    if (!multi) {
      box.querySelector('[data-o=txt]').setAttribute('aria-expanded', !!S.ans[key]);
      box.querySelector('[data-o=drw]').setAttribute('aria-expanded', hasSkOf(key));
    }
    mark();
  }
  buildFields();
  const subs = fields.filter(f => !f.legacy && multi);
  // Skizze aus der Zeit vor der Aufteilung, die nur auf einem anderen Gerät liegt
  if (multi && !fields[0].legacy) loadDrw(key).then(ch => { if (ch && hasSkOf(key)) { Object.values(F).forEach(o => o.commit()); fields = fieldsOf(key, p, ctx.kind); buildFields(); } }).catch(() => {});

  // Ergebnis einer Abgabe anzeigen (Inhalte von Claude nur als Text)
  const showGrade = () => {
    const g = S.gf[key];
    gbox.innerHTML = '';
    if (!g || g.hid) return;
    const f = g.p / g.m;
    const d = document.createElement('div');
    d.className = 'gres ' + (f >= 0.85 ? 'ok' : f >= 0.35 ? 'mid' : 'bad');
    d.innerHTML = `<div class="row" style="justify-content:space-between"><b class="gp"></b><span class="small mute gby"></span></div>`;
    d.querySelector('.gp').textContent = `${g.by === 'claude' ? 'Dafür würdest du ' : 'Du gibst dir '}${fmtP(g.p)} von ${fmtP(g.m)} Punkten ${g.by === 'claude' ? 'bekommen' : ''}`.trim() + '.';
    d.querySelector('.gby').textContent = (g.by === 'claude' ? 'bewertet von Claude' : 'selbst bepunktet') + (g.ts ? ' · ' + new Date(g.ts).toLocaleDateString('de-DE') : '');
    if (Array.isArray(g.sub) && subs.length && g.sub.length === subs.length) {
      const sp = document.createElement('p'); sp.className = 'small subpts'; sp.style.margin = '6px 0 0';
      sp.textContent = subs.map((s, i) => `${s.lab} ${fmtP(g.sub[i])} / ${fmtP(s.pts)}`).join(' · ');
      d.appendChild(sp);
    }
    const list = (arr, cls, title) => {
      if (!arr || !arr.length) return;
      const h = document.createElement('div'); h.className = 'small'; h.style.marginTop = '8px'; h.innerHTML = `<b>${title}</b>`;
      const ul = document.createElement('ul'); ul.className = cls;
      arr.forEach(x => { const li = document.createElement('li'); li.textContent = x; ul.appendChild(li); });
      d.append(h, ul);
    };
    if (g.sk) { const sp = document.createElement('p'); sp.className = 'small' + (g.skx ? ' pitline' : ''); sp.style.margin = '8px 0 0'; sp.innerHTML = '<b>Skizze:</b> '; sp.append(document.createTextNode(g.sk)); d.appendChild(sp); }
    list(g.r, 'good', 'Richtig');
    list(g.f, 'miss', 'Fehlt oder falsch');
    if (g.t) { const tp = document.createElement('p'); tp.className = 'small'; tp.style.margin = '8px 0 0'; tp.textContent = 'Tipp: ' + g.t; d.appendChild(tp); }
    const row = document.createElement('div'); row.className = 'row'; row.style.marginTop = '10px';
    row.innerHTML = `<button data-g="again">Erneut abgeben</button><button data-g="del">Bewertung löschen</button>`;
    row.querySelector('[data-g=again]').onclick = () => submit();
    row.querySelector('[data-g=del]').onclick = () => { delete S.gf[key]; delete ctx.store[key]; save(); showGrade(); after(); };
    d.appendChild(row);
    gbox.appendChild(d);
  };
  box.parentElement._grade = showGrade;
  const after = () => { ctx.redraw(); if (ctx.kind === 'exam' && exam) updateExamHeader(exam); else updateExPts(); };
  const setGrade = (pts, extra) => {
    const pv = Math.max(0, Math.min(maxP, Math.round(pts * 2) / 2));
    S.gf[key] = Object.assign({p: pv, m: maxP, ts: Date.now()}, extra);
    const f = pv / maxP;
    ctx.store[key] = f >= 0.85 ? 2 : f >= 0.35 ? 1 : 0;
    logDay(); save(); showGrade(); after();
  };
  // Ohne Claude: Musterergebnis zeigen und selbst bepunkten (bei Teilpunkten je Teil)
  const selfForm = note => {
    const fid = 'a-' + key.replace(/\W/g, '_');
    const ins = subs.length
      ? subs.map((s, i) => `<label class="small" for="${fid}-p${i}">${esc(s.lab)} (0–${fmtP(s.pts)})</label><input id="${fid}-p${i}" data-i="${i}" type="number" min="0" max="${s.pts}" step="0.5" style="width:80px">`).join('')
      : `<label class="small" for="${fid}-p">Deine Punkte (0–${maxP})</label><input id="${fid}-p" type="number" min="0" max="${maxP}" step="0.5" style="width:100px">`;
    gbox.innerHTML = `<div class="gres">
      ${note ? `<p class="small mute" style="margin:0 0 8px">${esc(note)}</p>` : ''}
      <div class="ans" style="margin-top:0"><b>Ergebnis der Musterlösung:</b> ${esc(p.answer || '')}</div>
      <p class="small" style="margin:6px 0">Vergleiche mit deiner Lösung (die Schritte findest du unter „Lösung Schritt für Schritt“) und vergib dir Punkte.</p>
      <div class="row">${ins}
       <button class="pri" data-g="save">Punkte speichern</button><button data-g="x">Abbrechen</button></div></div>`;
    gbox.querySelector('[data-g=save]').onclick = () => {
      const vals = [...gbox.querySelectorAll('input')].map(x => parseFloat(String(x.value).replace(',', '.')));
      const bad = vals.findIndex(v => isNaN(v));
      if (bad >= 0) { gbox.querySelectorAll('input')[bad].focus(); return; }
      if (subs.length) { const sv2 = vals.map((v, i) => Math.max(0, Math.min(subs[i].pts, v))); setGrade(sv2.reduce((a, b) => a + b, 0), {by: 'selbst', sub: sv2}); }
      else setGrade(vals[0], {by: 'selbst'});
    };
    gbox.querySelector('[data-g=x]').onclick = showGrade;
  };
  async function submit() {
    Object.values(F).forEach(o => o.commit());
    const filled = fields.filter(f => (S.ans[f.k] || '').trim() || hasSkOf(f.k));
    if (!filled.length) {
      const o = F[fields[fields.length === 1 ? 0 : fields.findIndex(f => !f.legacy)].k];
      o.txt.hidden = false; if (!multi) box.querySelector('[data-o=txt]').setAttribute('aria-expanded', 'true');
      gbox.innerHTML = `<p class="small pitline">Schreib oder zeichne zuerst deine Lösung, dann kannst du sie abgeben.</p>`;
      o.ta.focus(); return;
    }
    if (ctx.kind === 'exam' && timerEnd) { gbox.innerHTML = `<p class="small mute">Während der Klausursimulation wird nicht korrigiert. Beende die Simulation und gib dann ab – deine Lösung bleibt gespeichert.</p>`; return; }
    if (!sample) { selfForm('Claude ist hier nicht verfügbar – bewerte deine Lösung selbst.'); return; }
    const skF = fields.filter(f => hasSkOf(f.k));
    const anyText = fields.some(f => (S.ans[f.k] || '').trim());
    const sk = skF.length ? await sketchImages(skF.map(f => ({k: f.k, lab: multi ? f.lab : ''})), bg) : null;
    if (skF.length && !sk && !anyText) { selfForm('Deine Skizze kann Claude hier nicht ansehen (Bilder werden in dieser Ansicht nicht unterstützt). Vergleiche sie mit der Musterlösung und bewerte dich selbst.'); return; }
    const images = sk && sk.images;
    gbox.innerHTML = `<p class="small mute">Claude korrigiert deine Lösung${images ? ' samt Skizze' : ''} … (das kann bis zu einer Minute dauern)</p>`;
    sub.disabled = true;
    const studText = multi
      ? fields.map(f => `${f.legacy ? 'Frühere Gesamtlösung (kann mehrere Teile betreffen)' : 'Teil ' + f.lab + ' (' + fmtP(f.pts) + ' P.)'}:\n${(S.ans[f.k] || '').trim() || (hasSkOf(f.k) ? '(nur Skizze, siehe Bild)' : '(leer)')}`).join('\n\n')
      : ((S.ans[key] || '').trim() || '(kein Text)');
    const prompt = `Du bist Korrektor:in für die Klausur „Algorithmen und Datenstrukturen 2“ (Goethe-Universität Frankfurt).
${exam ? 'Klausur: ' + exam.title + ', Aufgabe ' + task.id + ' (' + task.title + ')' : 'Übungsaufgabe: ' + (p.title || '')}
${task && task.intro ? 'Kontext der Aufgabe: ' + task.intro + '\n' : ''}Teilaufgabe: ${p.q}
Maximal erreichbare Punkte: ${maxP}${subs.length ? ' (verteilt auf die Teile: ' + subs.map(s => s.lab + ' ' + fmtP(s.pts)).join(', ') + ')' : p.pd && p.pd.includes('+') ? ' (verteilt auf die Teilaufgaben: ' + p.pd + ')' : ''}

Musterlösung (Schritte): ${strip((p.steps || []).join(' | '))}
Ergebnis der Musterlösung: ${p.answer || ''}

Lösung der/des Studierenden${multi ? ' (je Teil ein eigenes Feld)' : ' (Text)'}:
${studText}
${images ? '\n' + sk.note : skF.length ? '\n(Es gibt eine Skizze, die hier nicht übermittelt werden konnte – bewerte nur den Text.)' : ''}

Bewerte fair wie in einer echten Klausurkorrektur: Teilpunkte in 0,5er-Schritten für richtige Teilschritte; ein anderer, korrekter Lösungsweg zählt voll; reine Ergebnisse ohne verlangte Begründung bekommen nur Teilpunkte; Fehler in der Musterlösung nicht zu Lasten der/des Studierenden.${multi ? ' Steht etwas zu einem Teil in einem anderen Feld, zählt es trotzdem.' : ''}
Antworte nur mit JSON:
{"punkte": Zahl zwischen 0 und ${maxP}, ${subs.length ? `"teilpunkte": [${subs.map(s => 'Punkte für ' + s.lab + ' (0–' + s.pts + ')').join(', ')}], ` : ''}"richtig": ["kurze Punkte, was stimmt"], "fehler": ["kurze Punkte, was fehlt oder falsch ist"], ${images ? '"skizze": "1–2 Sätze: was du in der Skizze erkennst und ob es stimmt (z.B. welche Kanten, Werte, Schnitt, Matching, Färbung)", ' : ''}"tipp": "ein konkreter Satz, wie man es verbessert"}
${subs.length ? '"punkte" ist die Summe der Teilpunkte. ' : ''}Alle Texte auf Deutsch, je höchstens 25 Wörter${images ? ' (skizze höchstens 45)' : ''}${subs.length ? ', nenne in „richtig“ und „fehler“ den Teil (z.B. „a) …“)' : ''}.`;
    try {
      const r = await sample.json(prompt, images ? {images, cache: false, modelTier: 'complex'} : {cache: false});
      let pts = Number(r && r.punkte), sp = null;
      if (subs.length && Array.isArray(r && r.teilpunkte) && r.teilpunkte.length === subs.length && r.teilpunkte.every(x => isFinite(Number(x)))) {
        sp = r.teilpunkte.map((x, i) => Math.max(0, Math.min(subs[i].pts, Math.round(Number(x) * 2) / 2)));
        pts = sp.reduce((a, b) => a + b, 0);
      }
      if (!isFinite(pts)) throw {code: 'invalid_json'};
      const cut = a => Array.isArray(a) ? a.slice(0, 6).map(x => String(x).slice(0, 300)) : [];
      setGrade(pts, Object.assign({by: 'claude', r: cut(r.richtig), f: cut(r.fehler), t: String(r.tipp || '').slice(0, 400)},
        sp ? {sub: sp} : {},
        images ? {sk: String(r.skizze || '').slice(0, 500) || 'Skizze wurde mitbewertet.'} : skF.length ? {sk: 'Die Skizze konnte nicht mitgeschickt werden – bewertet wurde nur dein Text.', skx: 1} : {}));
    } catch (e) {
      selfForm(e?.code === 'rate_limited' ? 'Gerade zu viele Anfragen an Claude – bewerte dich selbst oder versuch es später erneut.'
        : e?.code === 'not_granted' ? 'Claude wurde für diese App nicht erlaubt – bewerte dich selbst.'
        : 'Die Korrektur hat nicht geklappt – bewerte dich selbst oder versuch es erneut.');
    }
    sub.disabled = false;
  }
  showGrade();
  box.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
    const o = b.dataset.o, one = F[key];
    if (o === 'txt') { one.txt.hidden = !one.txt.hidden; b.setAttribute('aria-expanded', !one.txt.hidden); if (!one.txt.hidden) one.ta.focus(); }
    else if (o === 'drw') one.toggleDrw(b);
    else if (o === 'submit') submit();
    else if (o === 'redo') {
      if (fields.some(f => S.ans[f.k] || hasSkOf(f.k)) && !confirm('Deine bisherige Lösung und Skizze werden gelöscht, damit du die Aufgabe frisch lösen kannst. Deine Punkte bleiben stehen, bis du neu abgibst oder dich neu einschätzt.')) return;
      fields.forEach(f => { delete S.ans[f.k]; if (DRW[f.k]) { delete DRW[f.k]; saveDrw(f.k); } });
      if (S.gf[key]) S.gf[key].hid = 1;
      fields = fieldsOf(key, p, ctx.kind);
      save(); buildFields(); showGrade(); ctx.resetSol && ctx.resetSol();
      const first = F[fields[0].k]; first.txt.hidden = false; if (!multi) box.querySelector('[data-o=txt]').setAttribute('aria-expanded', 'true'); first.ta.focus();
    }
  }));
}

// Vorlagen für die Zeichenfläche: zu Graph-Abbildungen gibt es eine Version nur mit den Knoten (img/nodes/…)
const NODE_TPL = new Set(['u_gadgets','u_petersen_ab','u_orgadget','u_3col','k25a_fluss','k25a_graph','k25b_fluss','k25b_graph','k26a_fluss','k26a_graph','k26b_fluss','k26b_graph','o2122_fluss','o2122n_fluss','o2223_fluss','o2223_graph','o2223n_fluss','o2223n_graph','o2324_fluss','o2324n_fluss','u_ek','u_fluss10','u_fluss13','u_fluss6','u_petersen']);
const nodesOf = src => { const m = /^img\/([\w-]+)\.png$/.exec(src || ''); return m && NODE_TPL.has(m[1]) ? 'img/nodes/' + m[1] + '.png' : ''; };
// d.bg: 0/false = leer, 1/true = ganze Abbildung, 2 = nur Knoten
const bgMode = (d, src) => { const m = d.bg === true ? 1 : d.bg === false ? 0 : (d.bg || 0); return m === 2 && !nodesOf(src) ? 1 : m; };
const bgFile = (d, src) => { const m = bgMode(d, src); return !src ? '' : m === 2 ? nodesOf(src) : m === 1 ? src : ''; };
// Stiftmodus (Tablet): nur der Stift zeichnet, der Finger scrollt. Wird beim ersten Stiftkontakt automatisch eingeschaltet.
const LSP = 'algo2-pen';
let penOnly = localStorage.getItem(LSP) === '1';
// Bilder für die Korrektur: Skizze (auf der gewählten Vorlage) + ggf. Originalabbildung als Referenz
async function sketchImages(list, bgSrc) {
  if (!sample) return null;
  if (typeof list === 'string') list = [{k: list, lab: ''}];
  if (!sampleImgs) { try { sampleImgs = !!(await sample.limits())?.images; } catch (e) {} }
  if (!sampleImgs) return null;
  const images = [], desc = [];
  let needOrig = false;
  const onOf = mode => mode === 2 ? 'auf eine Vorlage, die nur die Knoten der Aufgabenabbildung zeigt (Kanten und Beschriftungen hat die/der Studierende selbst gezeichnet)' : mode === 1 ? 'direkt in die Abbildung der Aufgabe (alles Schwarze/Gedruckte gehört zur Aufgabe, farbige und handschriftliche Striche sind von der/dem Studierenden)' : 'auf ein leeres Blatt';
  for (const f of list) {
    let b = null; try { b = await drawingBlob(f.k, bgSrc); } catch (e) {}
    if (!b) continue;
    const mode = bgMode(DRW[f.k], bgSrc);
    images.push(b); desc.push(`Bild ${images.length} ist die Skizze der/des Studierenden${f.lab ? ' zu Teil ' + f.lab : ''}, gezeichnet ${onOf(mode)}.`);
    if (bgSrc && mode !== 1) needOrig = true;
  }
  if (!images.length) return null;
  if (needOrig) {
    let orig = null; try { const r = await fetch(bgSrc); if (r.ok) orig = await r.blob(); } catch (e) {}
    if (orig) { images.push(orig); desc.push(`Bild ${images.length} ist die Originalabbildung der Aufgabe zum Vergleich (Kanten, Kapazitäten, Flüsse).`); }
  }
  const note = desc.join(' ') + `
Lies die Skizze genau (Handschrift, Pfeile, Zahlen, Farben) und bewerte sie ausdrücklich mit: Stimmt sie mit der Musterlösung überein (z.B. Residualkanten und -kapazitäten, Schnitt, augmentierende Pfade, Matching, Färbung)? Eine korrekte Skizze zählt wie ein korrekter Text; Unleserliches nicht als falsch werten, sondern im Feld „skizze“ erwähnen.`;
  return {images, note};
}
// Zeichnung als PNG (für die Korrektur durch Claude)
async function drawingBlob(key, bgSrc) {
  const d = DRW[key]; if (!d || !d.s.length) return null;
  const W = 1000, H = Math.round(W * (d.a || 0.62));
  const out = document.createElement('canvas'); out.width = W; out.height = H;
  const o = out.getContext('2d'); o.fillStyle = '#fff'; o.fillRect(0, 0, W, H);
  const bf = bgFile(d, bgSrc);
  if (bf) {
    const im = new Image(); im.src = bf;
    await new Promise(r => { im.onload = r; im.onerror = r; if (im.complete) r(); });
    if (im.naturalWidth) o.drawImage(im, 0, 0, W, H);
  }
  const layer = document.createElement('canvas'); layer.width = W; layer.height = H;
  const c = layer.getContext('2d'), f = W / 2000;
  c.lineCap = 'round'; c.lineJoin = 'round';
  d.s.forEach(st => {
    const pt = st.p; if (pt.length < 2) return;
    c.globalCompositeOperation = st.e ? 'destination-out' : 'source-over';
    c.strokeStyle = st.c; c.lineWidth = st.w * W / 1000 * (st.e ? 3 : 1);
    c.beginPath(); c.moveTo(pt[0] * f, pt[1] * f);
    if (pt.length === 2) c.lineTo(pt[0] * f + 0.01, pt[1] * f);
    for (let i = 2; i < pt.length; i += 2) c.lineTo(pt[i] * f, pt[i + 1] * f);
    c.stroke();
  });
  o.drawImage(layer, 0, 0);
  return new Promise(r => out.toBlob(r, 'image/png'));
}

// Zeichnungen: lokal + (falls verfügbar) je Teilaufgabe ein privates Dokument
const LSD = 'algo2-draw-v1';
let DRW = {};
try { DRW = JSON.parse(localStorage.getItem(LSD) || '{}') || {}; } catch (e) {}
const drwId = k => k.replace(/[^\w-]/g, '_');
const drwW = {};
function saveDrw(key) {
  try { localStorage.setItem(LSD, JSON.stringify(DRW)); } catch (e) { setSync('Zeichnung: Browser-Speicher voll'); }
  if (!db || !uid) return;
  const w = drwW[key] || (drwW[key] = {t: null, busy: false, again: false});
  clearTimeout(w.t);
  w.t = setTimeout(async function go() {
    if (w.busy) { w.again = true; return; }
    w.busy = true;
    try {
      const d = DRW[key];
      const ref = db.doc('data/users/' + uid + '/lists/drawings/' + drwId(key));
      if (d) await ref.set({k: key, ts: d.ts, a: d.a, bg: d.bg, s: JSON.stringify(d.s)}); else await ref.delete();
    } catch (e) { setSync('Zeichnung nur lokal gespeichert'); }
    w.busy = false;
    if (w.again) { w.again = false; go(); }
  }, 1500);
}
async function loadDrw(key) {
  if (!db || !uid) return false;
  try {
    const snap = await db.doc('data/users/' + uid + '/lists/drawings/' + drwId(key)).get();
    if (!snap.exists) return false;
    const r = snap.data();
    if ((r.ts || 0) > ((DRW[key] && DRW[key].ts) || 0)) {
      DRW[key] = {ts: r.ts, a: r.a || 0.62, bg: r.bg === true ? 1 : (r.bg || 0), s: JSON.parse(r.s || '[]')};
      try { localStorage.setItem(LSD, JSON.stringify(DRW)); } catch (e) {}
      return true;
    }
  } catch (e) {}
  return false;
}

const INKS = [['#10131a', 'Schwarz'], ['#c1121f', 'Rot'], ['#0b4f8a', 'Blau'], ['#2a7a3b', 'Grün']];
const WIDTHS = [[2, 'Dünn'], [4, 'Mittel'], [9, 'Dick']];
function sketch(box, key, bgSrc, onChange) {
  if (!DRW[key]) DRW[key] = {ts: 0, a: 0.62, bg: nodesOf(bgSrc) ? 2 : bgSrc ? 1 : 0, s: []};
  let d = DRW[key];
  let ink = INKS[0][0], wid = 4, erase = false;
  const redo = [];
  box.innerHTML = `<div class="padbar" role="toolbar" aria-label="Zeichenwerkzeuge">
     ${INKS.map(([c, n], i) => `<button class="sw" data-c="${c}" aria-pressed="${i === 0}" aria-label="Stift ${n}" title="${n}"><i style="background:${c}"></i></button>`).join('')}
     <button data-t="erase" aria-pressed="false">Radierer</button>
     <select aria-label="Strichstärke">${WIDTHS.map(([w, n]) => `<option value="${w}" ${w === 4 ? 'selected' : ''}>${n}</option>`).join('')}</select>
     <button data-t="undo">Rückgängig</button><button data-t="redo">Wiederholen</button><button data-t="clear">Leeren</button>
     ${bgSrc ? `<label class="small">Vorlage <select data-t="bg" aria-label="Vorlage">${nodesOf(bgSrc) ? `<option value="2" ${bgMode(d, bgSrc) === 2 ? 'selected' : ''}>Nur Knoten</option>` : ''}<option value="1" ${bgMode(d, bgSrc) === 1 ? 'selected' : ''}>Ganze Abbildung</option><option value="0" ${bgMode(d, bgSrc) === 0 ? 'selected' : ''}>Leer</option></select></label>` : ''}
     <button data-t="pen" aria-pressed="${penOnly}" title="Auf dem Tablet: Stift zeichnet, Finger scrollt">✎ Nur Stift</button>
    </div>
    <div class="stage"><img alt="" hidden><canvas aria-label="Zeichenfläche: mit Maus, Finger oder Stift zeichnen"></canvas></div>
    <p class="small mute pentip" style="margin:6px 0 0"></p>`;
  const stage = box.querySelector('.stage'), img = stage.querySelector('img'), cv = stage.querySelector('canvas');
  const ctx = cv.getContext('2d');
  let W = 0, H = 0;
  const tip = box.querySelector('.pentip');
  function setTip() {
    tip.textContent = (bgSrc ? (nodesOf(bgSrc) ? 'Die Knoten sind schon eingezeichnet: Kanten, Flüsse, Schnitt oder Matching direkt dazuzeichnen. ' : 'Mit „Ganze Abbildung“ zeichnest du direkt in die Abbildung. ') : '')
      + (penOnly ? 'Stiftmodus an: Nur der Stift zeichnet, mit dem Finger scrollst du.' : 'Auf dem Tablet: „Nur Stift“ einschalten, dann zeichnet nur der Stift, nicht der Finger oder die Hand.');
  }
  setTip();
  function fit() {
    const w = stage.clientWidth; if (!w) return;
    const bf = bgFile(d, bgSrc);
    img.hidden = !bf;
    if (bf) { if (img.getAttribute('src') !== bf) img.src = bf; if (img.naturalWidth) d.a = img.naturalHeight / img.naturalWidth; }
    else d.a = 0.62;
    const h = Math.round(w * d.a);
    stage.style.height = h + 'px';
    const r = window.devicePixelRatio || 1;
    cv.width = Math.round(w * r); cv.height = Math.round(h * r);
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    W = w; H = h;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    paint();
  }
  img.addEventListener('load', () => { if (bgFile(d, bgSrc)) fit(); });
  function stroke(st) {
    const pt = st.p; if (pt.length < 2) return;
    const f = W / 2000;
    ctx.globalCompositeOperation = st.e ? 'destination-out' : 'source-over';
    ctx.strokeStyle = st.c; ctx.fillStyle = st.c;
    ctx.lineWidth = st.w * W / 1000 * (st.e ? 3 : 1);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(pt[0] * f, pt[1] * f);
    if (pt.length === 2) ctx.lineTo(pt[0] * f + 0.01, pt[1] * f);
    for (let i = 2; i < pt.length; i += 2) ctx.lineTo(pt[i] * f, pt[i + 1] * f);
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
  }
  function paint() { ctx.clearRect(0, 0, W, H); d.s.forEach(stroke); }
  function commit() { d.ts = Date.now(); saveDrw(key); onChange && onChange(); }
  let cur = null;
  const pos = e => { const b = cv.getBoundingClientRect(); return [Math.round((e.clientX - b.left) / W * 2000), Math.round((e.clientY - b.top) / W * 2000)]; };
  let pan = null;
  cv.addEventListener('pointerdown', e => {
    if (e.button && e.button !== 0) return;
    if (e.pointerType === 'pen' && !penOnly && localStorage.getItem(LSP) === null) {
      penOnly = true; localStorage.setItem(LSP, '1');
      document.querySelectorAll('[data-t=pen]').forEach(b => b.setAttribute('aria-pressed', 'true')); setTip();
    }
    if (e.pointerType === 'touch' && (penOnly || cur)) {
      // Finger/Handballen zeichnet nicht: im Stiftmodus scrollt der Finger die Seite
      if (!cur && !pan) { pan = {id: e.pointerId, y: e.clientY, x: e.clientX}; try { cv.setPointerCapture(e.pointerId); } catch (_) {} }
      e.preventDefault(); return;
    }
    if (cur) return;
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    cur = {c: ink, w: wid, e: erase ? 1 : 0, p: pos(e), id: e.pointerId};
    d.s.push(cur); redo.length = 0; stroke(cur);
    e.preventDefault();
  });
  cv.addEventListener('pointermove', e => {
    if (pan && e.pointerId === pan.id) { window.scrollBy(pan.x - e.clientX, pan.y - e.clientY); pan.x = e.clientX; pan.y = e.clientY; return; }
    if (!cur || e.pointerId !== cur.id) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) {
      const [x, y] = pos(ev), n = cur.p.length;
      if (Math.abs(x - cur.p[n - 2]) + Math.abs(y - cur.p[n - 1]) < 3) continue;
      cur.p.push(x, y);
    }
    paint();
  });
  const end = e => {
    if (pan && e.pointerId === pan.id) { pan = null; return; }
    if (cur && e.pointerId === cur.id) { delete cur.id; cur = null; commit(); }
  };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  box.querySelectorAll('.sw').forEach(b => b.addEventListener('click', () => {
    ink = b.dataset.c; erase = false;
    box.querySelectorAll('.sw,[data-t=erase]').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));
  box.querySelector('select').addEventListener('change', e => { wid = +e.target.value; });
  box.querySelectorAll('[data-t]').forEach(b => b.addEventListener(b.tagName === 'SELECT' ? 'change' : 'click', () => {
    const t = b.dataset.t;
    if (t === 'erase') { erase = true; box.querySelectorAll('.sw').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); }
    else if (t === 'undo') { if (d.s.length) { redo.push(d.s.pop()); paint(); commit(); } }
    else if (t === 'redo') { if (redo.length) { d.s.push(redo.pop()); paint(); commit(); } }
    else if (t === 'clear') { if (d.s.length && confirm('Zeichnung wirklich leeren?')) { redo.length = 0; d.s = []; paint(); commit(); } }
    else if (t === 'bg') { d.bg = +b.value; fit(); commit(); }
    else if (t === 'pen') { penOnly = !penOnly; localStorage.setItem(LSP, penOnly ? '1' : '0'); document.querySelectorAll('[data-t=pen]').forEach(x => x.setAttribute('aria-pressed', String(penOnly))); setTip(); }
  }));
  if (window.ResizeObserver) { let lw = 0; new ResizeObserver(() => { if (stage.clientWidth !== lw) { lw = stage.clientWidth; fit(); } }).observe(stage); }
  requestAnimationFrame(fit);
  loadDrw(key).then(ch => { if (ch) { d = DRW[key]; const cb = box.querySelector('[data-t=bg]'); if (cb) cb.value = String(bgMode(d, bgSrc)); fit(); onChange && onChange(); } });
  return {fit};
}
function updateExamHeader(e) {
  const ps = PARTS.filter(p => p.exam === e);
  const got = ps.reduce((a, p) => a + p.pts * pVal(p.key, S.parts[p.key]), 0);
  const b = view.querySelector('.row b'); if (b) b.textContent = `${Math.round(got)} / ${e.total} Punkte`;
  const bar = view.querySelector('.bar i'); if (bar) bar.style.width = (got / e.total * 100) + '%';
}

// ================= Claude als Tutor =================
let sample = null, sampleImgs = false;
(async () => {
  try {
    if (!window.claude?.use) return;
    sample = await claude.use('sample');
    if (sample) document.querySelectorAll('.tbtn').forEach(b => b.hidden = false);
    if (sample) { try { sampleImgs = !!(await sample.limits())?.images; } catch (e) {} }
  } catch (e) {}
})();
const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
function tutorPrompt(kind, p, task, exam, user) {
  const ctx = `Modul: Algorithmen und Datenstrukturen 2 (Goethe-Universität Frankfurt). ${exam ? 'Klausuraufgabe: ' + exam.title + ', Aufgabe ' + task.id + ' (' + task.title + ')' : 'Übungsaufgabe'}.
${task && task.intro ? 'Kontext: ' + task.intro + '\n' : ''}Aufgabe: ${p.q}
Musterlösung (Schritte): ${strip((p.steps || []).join(' | '))}
Ergebnis: ${p.answer || ''}`;
  return kind === 'check'
    ? `${ctx}\n\nLösungsversuch der/des Studierenden:\n${user || '(leer)'}\n\nBewerte den Versuch auf Deutsch wie eine faire Korrektur: Was ist richtig, was fehlt oder ist falsch, wie viele der ${p.pts || '?'} Punkte wären realistisch? Erkläre knapp und konkret, ohne Markdown-Überschriften.`
    : `${ctx}\n\nFrage/Unklarheit: ${user || 'Bitte erkläre die Lösungsidee anschaulich, mit einer Intuition und einem kleinen Beispiel.'}\n\nAntworte auf Deutsch, verständlich für Studierende im 3. Semester, ohne Markdown-Überschriften, höchstens 200 Wörter.`;
}
function openTutor(box, p, task, exam, key) {
  if (box.firstChild) { box.innerHTML = ''; return; }
  const id = 'tu-' + Math.random().toString(36).slice(2);
  box.innerHTML = `<div class="tutor">
   <label class="small" for="${id}">Dein Lösungsversuch oder deine Frage${key ? ' <span class="mute">(eine Skizze aus der Zeichenfläche wird beim Prüfen mit angesehen)</span>' : ''}</label>
   <textarea id="${id}" placeholder="z.B. meine Reduktion: … – stimmt das? Oder: Warum braucht man hier die Rückwärtskante?"></textarea>
   <div class="row" style="margin-top:8px"><button class="pri" data-k="check">Versuch prüfen lassen</button><button data-k="explain">Anders erklären</button></div>
   <div class="out small"></div></div>`;
  const ta = box.querySelector('textarea'), out = box.querySelector('.out');
  symKeys(ta);
  box.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', async () => {
    out.textContent = 'Claude denkt nach …';
    box.querySelectorAll('button').forEach(x => x.disabled = true);
    try {
      const bg = p.img || (task && (task.img || (task.parts || []).map(x => x.img).find(Boolean))) || '';
      const skl = key && b.dataset.k === 'check' ? fieldsOf(key, p, exam ? 'exam' : 'ex').filter(f => hasSkOf(f.k)).map(f => ({k: f.k, lab: f.legacy ? '' : f.lab})) : [];
      const sk = skl.length ? await sketchImages(skl, bg) : null;
      let pr = tutorPrompt(b.dataset.k, p, task, exam, ta.value.trim() || (sk ? '(nur Skizze, siehe Bild)' : ''));
      if (sk) pr += '\n\n' + sk.note + ' Beschreibe kurz, was in der Skizze stimmt und was nicht.';
      await sample(pr, Object.assign({onText: ({text}) => { out.textContent = text; }}, sk ? {images: sk.images, modelTier: 'complex'} : {}));
    } catch (err) {
      out.textContent = err?.code === 'rate_limited' ? 'Gerade zu viele Anfragen – bitte kurz warten.' : 'Claude ist hier gerade nicht verfügbar.';
    }
    box.querySelectorAll('button').forEach(x => x.disabled = false);
  }));
}

// ================= Übungsblätter =================
function renderEx(setId) {
  const set = EXSETS.find(x => x.id === (setId || S.exSet)) || EXSETS[0];
  if (S.exSet !== set.id) { S.exSet = set.id; try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }
  const items = EXITEMS.filter(x => x.set === set.id);
  const done = items.filter(x => S.ex[x.id] !== undefined).length;
  view.innerHTML = `<h1>Übungsblätter</h1>
  <div class="seg" role="group" aria-label="Semester wählen">${EXSETS.map(x => {
    const n = EXITEMS.filter(i => i.set === x.id), d = n.filter(i => S.ex[i.id] !== undefined).length;
    return `<a href="#uebungen-${x.id}" aria-current="${x === set}">${esc(x.name)} <small>${d}/${n.length}</small></a>`; }).join('')}</div>
  <p class="mute">${esc(set.note)} ${done} von ${items.length} bewertet · <b id="setpts"></b></p>
  <div class="toc" style="margin:12px 0">${set.sheets.map(s => `<a href="#" data-j="b${s.sheet}"><button class="chip">Blatt ${s.sheet}${s.items.length ? '' : ' <small>(nur Wdh.)</small>'}</button></a>`).join('')}</div>
  <div id="ex"></div>`;
  const box = $('#ex');
  set.sheets.forEach(s => {
    const sec = document.createElement('section'); sec.id = 'b' + s.sheet; sec.style.marginTop = '26px';
    sec.innerHTML = `<h2>Blatt ${s.sheet} <span class="small mute">${esc(set.name)} · ${s.items.length ? `<span class="shp" data-sheet="${esc(s.sheet)}"></span>` : 'nur Wiederholungen'}</span></h2>`;
    const files = ((window.SHEETFILES || {})[set.id] || {})[s.sheet];
    if (files) sec.appendChild(sheetViewer(files, s.sheet, set.name));
    if (s.hidden && s.hidden.length) {
      const semOf = id => EXSETS.find(x => x.id === (EXITEMS.find(i => i.id === id) || {}).set);
      const hn = document.createElement('details'); hn.className = 'small dupes';
      hn.innerHTML = `<summary>${s.items.length ? '' : 'Alle Aufgaben dieses Blatts kommen in einem neueren Semester wieder. '}${s.hidden.length} ${s.hidden.length === 1 ? 'Aufgabe ist' : 'Aufgaben sind'} als Wiederholung ausgeblendet</summary>
        <ul>${s.hidden.map(h => { const it = EXITEMS.find(i => i.id === h.to), sm = semOf(h.to);
          return `<li>${esc(h.title)} → ${it ? `<a href="#uebungen-${sm.id}" data-go="${esc(h.to)}">${esc(it.title)}</a> (${esc(sm.name)}, Blatt ${esc(it.sheet)})` : esc(h.toTitle)}</li>`; }).join('')}</ul>`;
      sec.appendChild(hn);
    }
    s.items.forEach(it => sec.appendChild(partEl(it.id, it, {id: it.title, title: it.title}, null, 'ex')));
    box.appendChild(sec);
  });
  view.querySelectorAll('[data-j]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); document.getElementById(a.dataset.j)?.scrollIntoView({behavior: 'smooth'}); }));
  view.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault(); const it = EXITEMS.find(i => i.id === a.dataset.go); if (!it) return;
    location.hash = 'uebungen-' + it.set;
    setTimeout(() => { const h = [...document.querySelectorAll('#b' + CSS.escape(String(it.sheet)) + ' h4')].find(x => x.textContent.includes(it.title)); (h || document.getElementById('b' + it.sheet))?.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 150);
  }));
  updateExPts();
}
// Original-Übungsblatt: Seitenbilder ein-/ausklappen (erst beim Öffnen geladen) + PDF-Link
function sheetViewer(files, nr, semName) {
  const box = document.createElement('div'); box.className = 'sheetbox';
  files.forEach((f, i) => {
    const lab = 'Übungsblatt ' + nr + (f.label ? ' (' + f.label + ')' : '');
    const bar = document.createElement('div'); bar.className = 'sheetbar';
    bar.innerHTML = `<button aria-expanded="false">${esc(lab)} anzeigen</button> <a href="${esc(f.pdf)}" target="_blank" rel="noopener">PDF öffnen</a> <span class="small mute">${f.pages.length} ${f.pages.length === 1 ? 'Seite' : 'Seiten'}</span>`;
    const pages = document.createElement('div'); pages.className = 'sheetpages'; pages.hidden = true;
    const btn = bar.querySelector('button');
    btn.onclick = () => {
      const open = pages.hidden;
      if (open && !pages.childElementCount) pages.innerHTML = f.pages.map((src, k) => `<img src="${esc(src)}" alt="${esc(lab)}, ${esc(semName)}, Seite ${k + 1} von ${f.pages.length}" loading="lazy">`).join('');
      pages.hidden = !open; btn.setAttribute('aria-expanded', String(open));
      btn.textContent = lab + (open ? ' ausblenden' : ' anzeigen');
    };
    box.append(bar, pages);
  });
  return box;
}
// erreichte Punkte je Blatt und Semester (Bewertung von Claude, eigene Punkte oder Selbsteinschätzung)
function updateExPts() {
  const tot = document.getElementById('setpts'); if (!tot) return;
  const set = EXSETS.find(x => x.id === S.exSet) || EXSETS[0];
  const sum = its => its.reduce((a, it) => [a[0] + (it.pts || 0) * pVal(it.id, S.ex[it.id]), a[1] + (it.pts || 0)], [0, 0]);
  let all = [0, 0];
  set.sheets.forEach(s => {
    const r = sum(s.items); all = [all[0] + r[0], all[1] + r[1]];
    const el = document.querySelector(`.shp[data-sheet="${CSS.escape(String(s.sheet))}"]`);
    if (el) el.textContent = `${fmtP(Math.round(r[0] * 2) / 2)} / ${fmtP(r[1])} P.`;
  });
  tot.textContent = `${fmtP(Math.round(all[0] * 2) / 2)} von ${fmtP(all[1])} Punkten`;
}

// ================= Skript-Beweise =================
// data_proofs.js: s = "b" im Skript bewiesen (erklärt), "u" als Übung vermerkt (Übungsaufgabe), "o" ohne Beweis
const PST = {b: 'Beweis im Skript', u: 'Übung im Skript', o: 'ohne Beweis'};
function renderProofs(topic) {
  const all = window.PROOFS || [];
  const ps = all.filter(p => !topic || p.t === topic);
  const kaps = [...new Set(all.map(p => p.t))];
  const cnt = s => ps.filter(p => p.s === s).length;
  const ex = ps.filter(p => p.s === 'u');
  const exDone = ex.filter(p => S.ex['bw-' + p.id] !== undefined).length;
  view.innerHTML = `<h1>Skript-Beweise</h1>
  <p class="mute">Alle Sätze, Lemmata und Korollare aus dem Vorlesungsskript (Kapitel 1–5; Sortieren kommt im Skript nicht vor). ${cnt('b')} Beweise stehen im Skript und sind hier Schritt für Schritt erklärt, ${cnt('u')} sind im Skript als Übung vermerkt und stehen unten als Übungsaufgaben zum Selberlösen, ${cnt('o')} Aussagen haben im Skript keinen Beweis und bekommen eine kurze Begründung.</p>
  <div class="seg" role="group" aria-label="Kapitel wählen"><a href="#beweise" aria-current="${!topic}">Alle <small>${all.length}</small></a>${kaps.map(k => `<a href="#beweise-${k}" aria-current="${topic === k}">${esc(TOP[k].name)} <small>${all.filter(p => p.t === k).length}</small></a>`).join('')}</div>
  <div class="toc" style="margin:8px 0 4px"><a href="#" data-j="pf-ov"><button class="chip">Übersicht</button></a><a href="#" data-j="pf-b"><button class="chip">Erklärte Beweise (${cnt('b')})</button></a><a href="#" data-j="pf-u"><button class="chip">Übungen (${exDone}/${cnt('u')})</button></a><a href="#" data-j="pf-o"><button class="chip">Ohne Beweis (${cnt('o')})</button></a></div>
  <section id="pf-ov" style="margin-top:20px"><h2>Übersicht</h2><div class="pfbox"><table class="pftab"><thead><tr><th>Nr.</th><th>Aussage</th><th>im Skript</th></tr></thead><tbody>
   ${ps.map(p => `<tr><td><a href="#" data-j="pf-${esc(p.id)}">${esc(p.nr)}</a></td><td>${esc(p.title)} ${topic ? '' : tag(p.t)}</td><td><span class="pf-st ${p.s}">${PST[p.s]}</span></td></tr>`).join('')}
  </tbody></table></div></section>
  <section id="pf-b" style="margin-top:26px"><h2>Erklärte Beweise</h2>
   ${ps.filter(p => p.s === 'b').map(p => `<details class="def pf" id="pf-${esc(p.id)}"><summary><b>${esc(p.nr)}</b> – ${esc(p.title)} ${topic ? '' : tag(p.t)}</summary><div class="dd">
     <div class="lab">Aussage</div><div>${esc(p.stmt)}</div>
     <div class="lab">Beweisidee</div><div>${esc(p.idea)}</div>
     <div class="lab">Beweis Schritt für Schritt</div><ol>${p.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
     ${p.note ? `<div class="hint" style="margin-top:8px"><b>Merke:</b> ${esc(p.note)}</div>` : ''}</div></details>`).join('')}
  </section>
  <section id="pf-u" style="margin-top:26px"><h2>Im Skript als Übung vermerkt</h2><p class="mute">Diese Beweise lässt das Skript offen („Beweis: Übung“). Schreib deinen Beweis selbst, lass ihn bewerten oder geh die Musterlösung Schritt für Schritt durch.</p><div id="pf-ex"></div></section>
  <section id="pf-o" style="margin-top:26px"><h2>Im Skript ohne Beweis</h2>
   ${ps.filter(p => p.s === 'o').map(p => `<details class="def pf" id="pf-${esc(p.id)}"><summary><b>${esc(p.nr)}</b> – ${esc(p.title)} ${topic ? '' : tag(p.t)}</summary><div class="dd">
     <div class="lab">Aussage</div><div>${esc(p.stmt)}</div><div class="lab">Warum es gilt</div><div>${esc(p.why)}</div></div></details>`).join('')}
  </section>`;
  const box = $('#pf-ex');
  ex.forEach(p => {
    const it = {id: 'bw-' + p.id, title: p.nr + ' · ' + p.title, topic: p.t, q: p.q, hint: p.hint, steps: p.steps.map(esc), answer: p.answer, pts: p.pts};
    const el = partEl(it.id, it, {id: it.title, title: it.title}, null, 'ex'); el.id = 'pf-' + p.id;
    box.appendChild(el);
  });
  view.querySelectorAll('[data-j]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault(); const t = document.getElementById(a.dataset.j); if (!t) return;
    if (t.tagName === 'DETAILS') t.open = true;
    t.scrollIntoView({behavior: 'smooth'});
  }));
}

// ================= Spickzettel =================
// 2 Seiten DIN A4 (data_cheat.js). Am Bildschirm auf die Breite skaliert, beim Drucken 1:1.
function renderCheat() {
  view.innerHTML = `<h1>Spickzettel</h1>
  <p class="mute noprint">Alles Wesentliche aus den 6 Kapiteln auf einem beidseitigen DIN-A4-Blatt im Querformat: Definitionen, Sätze, Beweisschemata und typische Fallen. Beim Drucken „A4“, „Querformat“, „Beidseitig (kurze Kante)“ und Skalierung 100 % wählen.</p>
  <div class="chips noprint" style="margin:10px 0 18px"><button class="pri" id="cprint">Drucken</button> <a href="spickzettel.pdf" download="ALGO2-Spickzettel.pdf" target="_blank" rel="noopener"><button tabindex="-1">PDF herunterladen</button></a></div>
  <div class="cheatpages">${(window.CHEAT || []).map((pg, i) => `<div class="a4holder"><article class="a4" aria-label="Spickzettel Seite ${i + 1} von 2"><div class="a4head"><b>ALGO2 · Spickzettel</b><span>Seite ${i + 1}/2 · ${i ? 'Kap. 4–6: LP · Approximation &amp; Matching · Sortieren' : 'Kap. 1–3: Komplexität · Entscheidbarkeit · Flüsse'}</span></div><div class="a4cols">${pg}</div></article></div>`).join('')}</div>`;
  $('#cprint').onclick = () => window.print();
  fitCheat();
}
function fitCheat() {
  document.querySelectorAll('.a4holder').forEach(h => {
    const a = h.firstElementChild, w = a.offsetWidth, k = Math.min(1, h.parentElement.clientWidth / w);
    a.style.transform = k < 1 ? `scale(${k})` : ''; h.style.width = w * k + 'px'; h.style.height = a.offsetHeight * k + 'px';
  });
}
addEventListener('resize', () => { if (document.body.classList.contains('cheatmode')) fitCheat(); });

// ================= Schnelltest =================
// 20 Multiple-Choice-Fragen je Runde. Pool: alle Multiple-Choice-Karten + aus den Wahr/Falsch-Aussagen gebaute Fragen
// („Welche Aussage ist wahr/falsch?“: die Aussage + 3 Aussagen mit umgekehrtem Wahrheitswert aus demselben Kapitel)
let quiz = null;
const QPOOL = [...QUIZ.map((q, i) => ({id: String(i), t: q.t})),
  ...CARDS.filter(c => MC[c.id]).map(c => ({id: 'm:' + c.id, t: c.t}))];
const QROUND = 20;
function poolFor(topic) { return QPOOL.filter(x => !topic || x.t === topic).map(x => x.id); }
// Ziehen ohne Zurücklegen: Eine Frage kommt erst wieder, wenn alle anderen des Pools dran waren
function newQuiz(topic) {
  const k = topic || 'all', pool = poolFor(topic);
  S.qbag = S.qbag || {};
  let bag = (S.qbag[k] || []).filter(id => pool.includes(id));
  const pick = [], last = (quiz && quiz.topic === (topic || '')) ? quiz.q.map(x => x.id) : [];
  while (pick.length < Math.min(QROUND, pool.length)) {
    if (!bag.length) { const rest = pool.filter(id => !pick.includes(id)); bag = [...shuffle(rest.filter(id => !last.includes(id))), ...shuffle(rest.filter(id => last.includes(id)))]; }
    pick.push(bag.shift());
  }
  S.qbag[k] = bag; save();
  quiz = {topic: topic || '', q: pick.map(makeQ), pos: 0, right: 0, pick: null};
}
// konkrete Frage erzeugen; Antwortreihenfolge und Ablenker werden jedes Mal neu ausgelost
function makeQ(id) {
  if (id.startsWith('m:')) {
    const cid = id.slice(2), c = CARDS.find(x => x.id === cid), m = MC[cid];
    const order = shuffle(m.o.map((_, i) => i));
    return {id, t: c.t, qh: m.q ? esc(m.q) : c.q, opts: order.map(i => esc(m.o[i])), ok: order.indexOf(0), eh: c.a};
  }
  const q = QUIZ[+id];
  let others = shuffle(QUIZ.filter(x => x !== q && x.v !== q.v && x.t === q.t));
  if (others.length < 3) others = [...others, ...shuffle(QUIZ.filter(x => x.v !== q.v && x.t !== q.t))];
  const set = shuffle([q, ...others.slice(0, 3)]);
  return {id, t: q.t, qh: q.v ? 'Welche Aussage ist <b>wahr</b>?' : 'Welche Aussage ist <b>falsch</b>?', opts: set.map(x => esc(x.s)), ok: set.indexOf(q),
    eh: `${esc(q.e)}<ul class="small" style="margin:8px 0 0;padding-left:20px">${set.filter(x => x !== q).map(x => `<li>„${esc(x.s)}“ ist ${x.v ? 'wahr' : 'falsch'}${x.e ? ': ' + esc(x.e) : ''}</li>`).join('')}</ul>`};
}
function quizPick(k, topic) {
  const q = quiz.q[quiz.pos]; if (!q || quiz.pick !== null) return;
  quiz.pick = k; const ok = k === q.ok; if (ok) quiz.right++;
  S.quiz[q.id] = ok ? 1 : 0; logDay(); save(); renderQuiz(topic);
}
function quizNext(topic) { quiz.pos++; quiz.pick = null; renderQuiz(topic); }
function renderQuiz(topic) {
  if (!quiz || quiz.topic !== (topic || '')) newQuiz(topic);
  const q = quiz.q[quiz.pos];
  const ids = poolFor(topic), total = ids.length;
  const known = ids.filter(k => S.quiz[k] === 1).length;
  const picked = quiz.pick !== null;
  view.innerHTML = `<h1>Schnelltest</h1>
  <p class="mute" style="margin-top:-6px">${quiz.q.length} Multiple-Choice-Fragen pro Runde, jedes Mal neu gezogen und gemischt.</p>
  <div class="chips" style="margin:10px 0 16px">
   <a href="#test"><button class="chip" aria-pressed="${!topic}">Gemischt</button></a>
   ${T.map(t => `<a href="#test-${t.id}"><button class="chip" aria-pressed="${topic === t.id}">${esc(t.name)}</button></a>`).join('')}
  </div>
  <div class="hero"><div>
  ${q ? `<div class="flash">
    <div class="row" style="justify-content:space-between">${tag(q.t)}<span class="small mute">Frage ${quiz.pos + 1} / ${quiz.q.length} · ${quiz.right} richtig</span></div>
    <div class="q">${q.qh}</div>
    <div class="mc" role="group" aria-label="Antwortmöglichkeiten">${q.opts.map((o, k) => {
      const cls = !picked ? '' : k === q.ok ? 'ok' : k === quiz.pick ? 'bad' : 'dim';
      return `<button data-qk="${k}" class="${cls}" ${picked ? 'disabled' : ''}><b>${'ABCD'[k]}</b> ${o}</button>`; }).join('')}</div>
    ${picked ? `<div class="${quiz.pick === q.ok ? 'ans' : 'pit'}"><b>${quiz.pick === q.ok ? 'Richtig!' : 'Leider falsch.'}</b> Richtig ist ${'ABCD'[q.ok]}.</div><div class="a">${q.eh}</div>
       <div class="row" style="justify-content:flex-end"><button class="pri" id="nx">${quiz.pos + 1 < quiz.q.length ? 'Weiter' : 'Auswertung'} <span class="small">(Enter)</span></button></div>`
     : `<p class="small mute" style="margin:0">Tasten 1–4 wählen A–D.</p>`}
   </div>` : `<div class="flash"><div class="q">${quiz.right} von ${quiz.q.length} richtig</div><div class="bar" style="margin:4px 0 10px"><i style="width:${quiz.right / Math.max(1, quiz.q.length) * 100}%;background:${quiz.right >= 0.8 * quiz.q.length ? 'var(--ok)' : 'var(--mid)'}"></i></div><p>${quiz.right >= 0.8 * quiz.q.length ? 'Stark!' : 'Schau dir die Erklärungen in den Kapiteln an und versuch es nochmal.'}</p><div><button class="pri" id="again">Neue Runde</button></div><p class="small mute">Jede Runde zieht neue Fragen: Eine Frage kommt erst wieder, wenn alle ${total} Fragen dieses Bereichs dran waren.</p></div>`}
  </div>
  <div class="box"><h3>Dein Schnelltest-Stand</h3><p><b>${known}</b> von ${total} Fragen zuletzt richtig beantwortet.</p>
   <div class="bar"><i style="width:${known / Math.max(1, total) * 100}%;background:var(--blue)"></i></div></div></div>`;
  view.querySelectorAll('[data-qk]').forEach(b => b.addEventListener('click', () => quizPick(+b.dataset.qk, topic)));
  $('#nx')?.addEventListener('click', () => quizNext(topic));
  $('#again')?.addEventListener('click', () => { newQuiz(topic); renderQuiz(topic); });
}
addEventListener('keydown', e => {
  if (!location.hash.startsWith('#test') || !quiz || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  const topic = location.hash.split('-')[1], q = quiz.q[quiz.pos]; if (!q) return;
  if (quiz.pick === null && '1234'.includes(e.key) && e.key && +e.key <= q.opts.length) quizPick(+e.key - 1, topic);
  else if (quiz.pick !== null && e.key === 'Enter') { e.preventDefault(); quizNext(topic); }
});

// Markdown-Export: Karten als Zeilen
addEventListener('claude:export', e => e.detail.setRows?.('#view', CARDS.map(c => ({Kapitel: TOP[c.t].name, Frage: strip(c.q), Antwort: strip(c.a), Fach: String(S.cards[c.id]?.b || 0)}))));

route();
}
