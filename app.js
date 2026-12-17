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
const EXITEMS = [];
EXS.forEach(s => s.items.forEach(it => EXITEMS.push(Object.assign({sheet: s.sheet}, it))));

// ================= Zustand & Speicherung =================
const blank = () => ({v: 1, ts: 0, cards: {}, parts: {}, ex: {}, quiz: {}, days: {}, examDate: '', newPerDay: 15});
let S = blank();
try { const raw = localStorage.getItem(LS); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
let db = null, docRef = null, writing = false, pending = false, timerId = null;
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
    db = dbn;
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
function stats(topic) {
  const cs = CARDS.filter(c => !topic || c.t === topic);
  const ps = PARTS.filter(p => !topic || p.topic === topic);
  const xs = EXITEMS.filter(p => !topic || p.topic === topic);
  const qs = QUIZ.map((q, i) => [q, i]).filter(([q]) => !topic || q.t === topic);
  const cardScore = cs.length ? cs.reduce((a, c) => a + cardVal(c), 0) / cs.length : 0;
  const ptsTot = ps.reduce((a, p) => a + p.pts, 0);
  const ptsGot = ps.reduce((a, p) => a + p.pts * sVal(S.parts[p.key]), 0);
  const examScore = ptsTot ? ptsGot / ptsTot : 0;
  const exScore = xs.length ? xs.reduce((a, x) => a + sVal(S.ex[x.id]), 0) / xs.length : 0;
  const qScore = qs.length ? qs.filter(([q, i]) => S.quiz[i] === 1).length / qs.length : 0;
  const mastered = cs.filter(c => (S.cards[c.id]?.b || 0) >= 3).length;
  const seen = cs.filter(c => S.cards[c.id]).length;
  const partsDone = ps.filter(p => S.parts[p.key] !== undefined).length;
  const overall = 0.4 * cardScore + 0.4 * examScore + 0.1 * exScore + 0.1 * qScore;
  return {cs, ps, cardScore, examScore, exScore, qScore, overall, mastered, seen, partsDone, ptsTot, ptsGot};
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
  else if (base === 'uebungen') renderEx();
  else if (base === 'test') renderQuiz(h.split('-')[1]);
  else renderHome();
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
      <div><b>${st}</b> ${st === 1 ? 'Tag' : 'Tage'} in Folge gelernt</div>
     </div>
    </div>
    <div class="box">
     <h3>Kapitel</h3>
     ${T.map(t => { const s = stats(t.id); return `<div class="chap">
       <a href="#thema-${t.id}">${t.nr}. ${esc(t.name)}</a>
       <div class="bar" title="Karten ${pct(s.cardScore)} %, Klausur ${pct(s.examScore)} %"><i style="width:${pct(s.overall)}%;background:${t.color}"></i></div>
       <span class="small">${pct(s.overall)} %</span></div>`; }).join('')}
     <p class="small mute" style="margin:10px 0 0">Gewichtung: 40 % Karteikarten, 40 % Altklausur-Punkte, 10 % Übungsblätter, 10 % Schnelltest.</p>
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
  const got = ps.reduce((a, p) => a + p.pts * sVal(S.parts[p.key]), 0);
  const done = ps.filter(p => S.parts[p.key] !== undefined).length;
  return `<a class="box examcard" href="#klausur-${e.id}">
   <h3>${esc(e.title)}</h3><div class="small mute">${esc(e.sem)} · ${e.total} Punkte · ${e.minutes} Min.</div>
   <div class="bar" style="margin:12px 0 6px"><i style="width:${got / e.total * 100}%;background:var(--ok)"></i></div>
   <div class="small">${Math.round(got)} / ${e.total} Punkte · ${done}/${ps.length} Teilaufgaben bearbeitet</div></a>`;
}

// ================= Karteikarten =================
let session = null;
function startSession(topic, mode) {
  let q;
  if (mode === 'alle') q = CARDS.filter(c => !topic || c.t === topic).map(c => c.id);
  else if (mode === 'schwach') q = CARDS.filter(c => (!topic || c.t === topic) && S.cards[c.id] && S.cards[c.id].b <= 2).map(c => c.id);
  else q = [...dueCards(topic).map(c => c.id), ...newCards(topic).slice(0, S.newPerDay).map(c => c.id)];
  for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
  session = {topic: topic || '', mode, q, done: 0, shown: false, total: q.length};
}
function renderCards(topic) {
  if (!session || session.topic !== (topic || '')) startSession(topic, 'faellig');
  const boxes = [0, 1, 2, 3, 4, 5].map(b => CARDS.filter(c => (!topic || c.t === topic) && ((S.cards[c.id]?.b) || 0) === b).length);
  const cur = session.q[0] ? CARDS.find(c => c.id === session.q[0]) : null;
  view.innerHTML = `
  <h1>Karteikarten</h1>
  <div class="chips" style="margin:10px 0 14px">
   <a href="#karten"><button class="chip" aria-pressed="${!topic}">Alle Kapitel</button></a>
   ${T.map(t => `<a href="#karten-${t.id}"><button class="chip" aria-pressed="${topic === t.id}">${t.nr}. ${esc(t.name)}</button></a>`).join('')}
  </div>
  <div class="hero">
   <div>
    ${cur ? `<div class="flash" id="flash">
      <div class="row" style="justify-content:space-between">${tag(cur.t)}<span class="small mute">${session.done + 1} / ${session.done + session.q.length}</span></div>
      <div class="q">${cur.q}</div>
      ${session.shown ? `<div class="a">${cur.a}</div>
      <div class="rate">
       <button data-r="0" class="red">Nochmal<small>Taste 1</small></button>
       <button data-r="1">Schwer<small>Taste 2</small></button>
       <button data-r="2" class="pri">Gut<small>Taste 3</small></button>
       <button data-r="3">Leicht<small>Taste 4</small></button>
      </div>` : `<div style="margin-top:auto"><button class="pri" id="show">Antwort zeigen <span class="small">(Leertaste)</span></button></div>`}
     </div>` : `<div class="flash"><div class="q">Fertig für jetzt! 🎉</div><p>${session.total ? `Du hast ${session.done} Karten wiederholt.` : 'In dieser Auswahl ist gerade nichts fällig.'} Wähle unten einen anderen Modus oder ein Kapitel.</p></div>`}
    <div class="row" style="margin-top:14px">
     <button data-m="faellig">Fällige + neue</button>
     <button data-m="schwach">Nur schwache Karten</button>
     <button data-m="alle">Alle durchgehen</button>
    </div>
   </div>
   <div class="box">
    <h3>Lernkartei</h3>
    <p class="small mute">Karten wandern bei „Gut“ ein Fach weiter und kommen später wieder (1, 2, 4, 8, 16 Tage). „Nochmal“ schickt sie zurück in Fach 1.</p>
    ${boxes.map((n, b) => `<div class="chap" style="grid-template-columns:minmax(0,7em) minmax(0,1fr) auto"><span>${b === 0 ? 'Neu' : 'Fach ' + b}</span><div class="bar"><i style="width:${Math.min(100, n / Math.max(1, CARDS.length) * 250)}%;background:${b === 0 ? 'var(--line)' : b < 3 ? 'var(--mid)' : 'var(--ok)'}"></i></div><span class="small">${n}</span></div>`).join('')}
    <div class="row" style="margin-top:14px"><label for="npd" class="small">Neue Karten pro Sitzung</label><input id="npd" type="number" min="1" max="100" value="${S.newPerDay}" style="width:90px"></div>
   </div>
  </div>`;
  $('#show')?.addEventListener('click', () => { session.shown = true; renderCards(topic); });
  view.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => rate(+b.dataset.r, topic)));
  view.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { startSession(topic, b.dataset.m); renderCards(topic); }));
  $('#npd').addEventListener('change', e => { S.newPerDay = Math.max(1, Math.min(100, +e.target.value || 15)); save(); });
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
  session.shown = false;
  logDay(); save(); renderCards(topic);
}
addEventListener('keydown', e => {
  if (!location.hash.startsWith('#karten') || !session || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  if (e.key === ' ' && !session.shown && session.q.length) { e.preventDefault(); session.shown = true; route(); }
  else if (session.shown && '1234'.includes(e.key) && e.key) rate(+e.key - 1, (location.hash.split('-')[1]));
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
     <div class="small" style="margin-top:8px">Schnelltest</div><div class="bar"><i style="width:${pct(s.qScore)}%;background:var(--blue)"></i></div>
    </div>
    <div class="box"><h3>Typische Fehler</h3><ul>${t.pitfalls.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
   </div>
  </div>
  <h2 style="margin-top:30px">Kochrezepte</h2>
  <div class="grid g2">${t.recipes.map(r => `<div class="box recipe"><h3>${esc(r.title)}</h3><ol>${r.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>`;
}

// ================= Altklausuren =================
function renderExams(topic) {
  const ps = topic ? PARTS.filter(p => p.topic === topic) : null;
  view.innerHTML = `<h1>Altklausuren</h1>
  <p class="mute">Jede Teilaufgabe: erst selbst versuchen, dann Hinweis, dann Lösung Schritt für Schritt aufdecken und ehrlich bewerten. Lösungen 2025 nach offizieller Skizze (ausführlich ergänzt), 2026 selbst ausgearbeitet.</p>
  <div class="chips" style="margin:12px 0 18px">
   <a href="#klausuren"><button class="chip" aria-pressed="${!topic}">Nach Klausur</button></a>
   ${T.map(t => `<a href="#klausuren-${t.id}"><button class="chip" aria-pressed="${topic === t.id}">${esc(t.name)}</button></a>`).join('')}
  </div>
  ${topic ? `<h2>${esc(TOP[topic].name)}: alle Aufgaben</h2><div id="parts"></div>` : `<div class="grid g3">${EXAMS.map(examCard).join('')}</div>`}`;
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
  const got = ps.reduce((a, p) => a + p.pts * sVal(S.parts[p.key]), 0);
  view.innerHTML = `<p><a href="#klausuren">← Alle Klausuren</a></p>
  <h1>${esc(e.title)}</h1>
  <p class="mute">${esc(e.sem)} · ${e.total} Punkte · ${e.minutes} Minuten · Lösung: ${esc(e.source)}</p>
  <div class="row" style="margin:10px 0 6px"><b>${Math.round(got)} / ${e.total} Punkte</b> <span class="mute small">(gelöst = volle, teilweise = halbe Punkte)</span>
   <button id="sim">${timerEnd ? 'Simulation beenden' : 'Klausursimulation starten (180 Min.)'}</button></div>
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
  const draw = () => {
    const st = store[key];
    el.innerHTML = `
     <h4><span class="dot ${st === undefined ? '' : 's' + st}"></span>${isEx ? esc(p.title) + ' ' + tag(p.topic) : esc(p.id) + ')'} ${p.pts ? `<span class="small mute">${p.pts} P.</span>` : ''}</h4>
     <div>${esc(p.q)}</div>
     ${p.img ? `<figure><img src="${p.img}" alt="Abbildung"></figure>` : ''}
     ${hint && p.hint ? `<div class="hint"><b>Hinweis:</b> ${esc(p.hint)}</div>` : ''}
     ${shown ? `<ol class="steps">${steps.slice(0, shown).map(x => `<li>${x}</li>`).join('')}</ol>` : ''}
     ${shown >= steps.length && shown ? `<div class="ans"><b>Ergebnis:</b> ${esc(p.answer || '')}</div>${p.pitfall ? `<div class="pit"><b>Achtung:</b> ${esc(p.pitfall)}</div>` : ''}` : ''}
     <div class="row" style="margin-top:8px">
      ${p.hint && !hint ? `<button data-a="hint">Hinweis</button>` : ''}
      ${shown < steps.length ? `<button data-a="next" class="pri">${shown ? 'Nächster Schritt' : 'Lösung Schritt für Schritt'}</button><button data-a="all">Alles zeigen</button>` : `<button data-a="hide">Lösung verbergen</button>`}
      <button data-a="tutor" class="tbtn" hidden>Frag Claude</button>
     </div>
     <div class="row" style="margin-top:10px"><span class="small mute">Wie lief es?</span>
      <span class="st">
       <button class="s2" data-s="2" aria-pressed="${st === 2}">Gelöst</button>
       <button class="s1" data-s="1" aria-pressed="${st === 1}">Teilweise</button>
       <button class="s0" data-s="0" aria-pressed="${st === 0}">Nicht gelöst</button>
      </span></div>
     <div class="tutorbox"></div>`;
    el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
      const a = b.dataset.a;
      if (a === 'hint') hint = true;
      else if (a === 'next') shown++;
      else if (a === 'all') shown = steps.length;
      else if (a === 'hide') shown = 0;
      else if (a === 'tutor') { openTutor(el.querySelector('.tutorbox'), p, task, exam); return; }
      draw();
    }));
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => {
      const v = +b.dataset.s;
      if (store[key] === v) delete store[key]; else { store[key] = v; logDay(); }
      save(); draw();
      if (kind === 'exam') updateExamHeader(exam);
    }));
    if (sample) el.querySelector('.tbtn').hidden = false;
  };
  draw();
  el._draw = draw;
  return el;
}
function updateExamHeader(e) {
  const ps = PARTS.filter(p => p.exam === e);
  const got = ps.reduce((a, p) => a + p.pts * sVal(S.parts[p.key]), 0);
  const b = view.querySelector('.row b'); if (b) b.textContent = `${Math.round(got)} / ${e.total} Punkte`;
  const bar = view.querySelector('.bar i'); if (bar) bar.style.width = (got / e.total * 100) + '%';
}

// ================= Claude als Tutor =================
let sample = null;
(async () => {
  try {
    if (!window.claude?.use) return;
    sample = await claude.use('sample');
    if (sample) document.querySelectorAll('.tbtn').forEach(b => b.hidden = false);
  } catch (e) {}
})();
const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
function openTutor(box, p, task, exam) {
  if (box.firstChild) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="tutor">
   <label class="small" for="tu-${Math.random().toString(36).slice(2)}">Dein Lösungsversuch oder deine Frage</label>
   <textarea placeholder="z.B. meine Reduktion: … – stimmt das? Oder: Warum braucht man hier die Rückwärtskante?"></textarea>
   <div class="row" style="margin-top:8px"><button class="pri" data-k="check">Versuch prüfen lassen</button><button data-k="explain">Anders erklären</button></div>
   <div class="out small"></div></div>`;
  const ta = box.querySelector('textarea'), out = box.querySelector('.out');
  ta.id = box.querySelector('label').htmlFor;
  box.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', async () => {
    const kind = b.dataset.k;
    const ctx = `Modul: Algorithmen und Datenstrukturen 2 (Goethe-Universität Frankfurt). ${exam ? 'Klausuraufgabe: ' + exam.title + ', Aufgabe ' + task.id + ' (' + task.title + ')' : 'Übungsaufgabe'}.
${task && task.intro ? 'Kontext: ' + task.intro + '\n' : ''}Aufgabe: ${p.q}
Musterlösung (Schritte): ${strip((p.steps || []).join(' | '))}
Ergebnis: ${p.answer || ''}`;
    const user = ta.value.trim();
    const prompt = kind === 'check'
      ? `${ctx}\n\nLösungsversuch der/des Studierenden:\n${user || '(leer)'}\n\nBewerte den Versuch auf Deutsch wie eine faire Korrektur: Was ist richtig, was fehlt oder ist falsch, wie viele der ${p.pts || '?'} Punkte wären realistisch? Erkläre knapp und konkret, ohne Markdown-Überschriften.`
      : `${ctx}\n\nFrage/Unklarheit: ${user || 'Bitte erkläre die Lösungsidee anschaulich, mit einer Intuition und einem kleinen Beispiel.'}\n\nAntworte auf Deutsch, verständlich für Studierende im 3. Semester, ohne Markdown-Überschriften, höchstens 200 Wörter.`;
    out.textContent = 'Claude denkt nach …';
    box.querySelectorAll('button').forEach(x => x.disabled = true);
    try {
      await sample(prompt, {onText: ({text}) => { out.textContent = text; }});
    } catch (err) {
      out.textContent = err?.code === 'rate_limited' ? 'Gerade zu viele Anfragen – bitte kurz warten.' : 'Claude ist hier gerade nicht verfügbar.';
    }
    box.querySelectorAll('button').forEach(x => x.disabled = false);
  }));
}

// ================= Übungsblätter =================
function renderEx() {
  const done = EXITEMS.filter(x => S.ex[x.id] !== undefined).length;
  view.innerHTML = `<h1>Übungsblätter WiSe 2026/27</h1>
  <p class="mute">Ausgewählte Aufgaben der aktuellen Blätter 2–10 mit Lösungsweg (selbst ausgearbeitet, nicht die offizielle Lösung). ${done} von ${EXITEMS.length} bewertet.</p>
  <div class="toc" style="margin:12px 0">${EXS.map(s => `<a href="#" data-j="b${s.sheet}"><button class="chip">Blatt ${s.sheet}</button></a>`).join('')}</div>
  <div id="ex"></div>`;
  const box = $('#ex');
  EXS.forEach(s => {
    const sec = document.createElement('section'); sec.id = 'b' + s.sheet; sec.style.marginTop = '26px';
    sec.innerHTML = `<h2>Blatt ${s.sheet}</h2>`;
    s.items.forEach(it => sec.appendChild(partEl(it.id, it, {id: it.title, title: it.title}, null, 'ex')));
    box.appendChild(sec);
  });
  view.querySelectorAll('[data-j]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); document.getElementById(a.dataset.j)?.scrollIntoView({behavior: 'smooth'}); }));
}

// ================= Schnelltest =================
let quiz = null;
function newQuiz(topic) {
  const idx = QUIZ.map((q, i) => i).filter(i => !topic || QUIZ[i].t === topic);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  quiz = {topic: topic || '', q: idx.slice(0, 10), pos: 0, right: 0, answered: null};
}
function renderQuiz(topic) {
  if (!quiz || quiz.topic !== (topic || '')) newQuiz(topic);
  const i = quiz.q[quiz.pos];
  const q = QUIZ[i];
  const total = QUIZ.filter((x, k) => (!topic || x.t === topic)).length;
  const known = QUIZ.filter((x, k) => (!topic || x.t === topic) && S.quiz[k] === 1).length;
  view.innerHTML = `<h1>Schnelltest: wahr oder falsch?</h1>
  <div class="chips" style="margin:10px 0 16px">
   <a href="#test"><button class="chip" aria-pressed="${!topic}">Gemischt</button></a>
   ${T.map(t => `<a href="#test-${t.id}"><button class="chip" aria-pressed="${topic === t.id}">${esc(t.name)}</button></a>`).join('')}
  </div>
  <div class="hero"><div>
  ${q ? `<div class="flash">
    <div class="row" style="justify-content:space-between">${tag(q.t)}<span class="small mute">Frage ${quiz.pos + 1} / ${quiz.q.length}</span></div>
    <div class="qz">${esc(q.s)}</div>
    ${quiz.answered === null ? `<div class="row" style="margin-top:auto"><button class="pri" data-v="1">Wahr</button><button class="red" data-v="0">Falsch</button></div>`
     : `<div class="${quiz.answered ? 'ans' : 'pit'}"><b>${quiz.answered ? 'Richtig!' : 'Leider falsch.'}</b> Die Aussage ist <b>${q.v ? 'wahr' : 'falsch'}</b>. ${esc(q.e)}</div>
        <div><button class="pri" id="nx">${quiz.pos + 1 < quiz.q.length ? 'Weiter' : 'Auswertung'}</button></div>`}
   </div>` : `<div class="flash"><div class="q">${quiz.right} von ${quiz.q.length} richtig</div><p>${quiz.right >= 8 ? 'Stark!' : 'Schau dir die Erklärungen in den Kapiteln an und versuch es nochmal.'}</p><div><button class="pri" id="again">Neue Runde</button></div></div>`}
  </div>
  <div class="box"><h3>Dein Schnelltest-Stand</h3><p><b>${known}</b> von ${total} Aussagen zuletzt richtig beantwortet.</p>
   <div class="bar"><i style="width:${known / Math.max(1, total) * 100}%;background:var(--blue)"></i></div></div></div>`;
  view.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => {
    const ok = (b.dataset.v === '1') === q.v;
    quiz.answered = ok; if (ok) quiz.right++;
    S.quiz[i] = ok ? 1 : 0; logDay(); save(); renderQuiz(topic);
  }));
  $('#nx')?.addEventListener('click', () => { quiz.pos++; quiz.answered = null; renderQuiz(topic); });
  $('#again')?.addEventListener('click', () => { newQuiz(topic); renderQuiz(topic); });
}

// Markdown-Export: Karten als Zeilen
addEventListener('claude:export', e => e.detail.setRows?.('#view', CARDS.map(c => ({Kapitel: TOP[c.t].name, Frage: strip(c.q), Antwort: strip(c.a), Fach: String(S.cards[c.id]?.b || 0)}))));

route();
}
