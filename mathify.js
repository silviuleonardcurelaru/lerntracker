// Formeln wie in LaTeX setzen (KaTeX, lokal in vendor/katex)
// - Aufgabentexte: Indizes/Exponenten wie K_3, H_ε, f_max, 2^{k+1}, Σ_{i=1}^n werden gesetzt
// - Abgabefelder: Vorschau, in der jeder LaTeX-Befehl funktioniert ($…$ für ganze Formeln)
(function () {
  const K = () => window.katex;
  const BR = String.raw`\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}`;
  const PA = String.raw`\((?:[^()]|\([^()]*\))*\)`;
  const CMD = String.raw`\\[a-zA-Z]+\*?`;
  const BASE = String.raw`(?:${CMD}(?:${BR})*|[\p{L}\p{N}]+[\u0303\u0304]?[*∗′']?|[^\s_^\\$])`;
  // loose (Aufgabentexte): f_max = f_{max}, ^(…) = ^{…}
  const ATOM_L = String.raw`(?:${BR}|${CMD}|${PA}|\p{Lu}+|[\p{Ll}\p{Lo}]+|[\p{N}]+|[+\-−*∗′⊥'])`;
  // strict (eigene Eingabe): wie LaTeX, ein Zeichen oder {…}
  const ATOM_S = String.raw`(?:${BR}|${CMD}|[\p{L}\p{N}+\-−*∗′⊥'])`;
  const RX_L = new RegExp(String.raw`${BASE}?(?:[_^]${ATOM_L})+`, 'gu');
  const RX_S = new RegExp(String.raw`${BASE}?(?:[_^]${ATOM_S})+|${CMD}(?:${BR}|\[[^\]]*\])*`, 'gu');
  const isWord = s => /^[\p{L}]{2,}$/u.test(s);
  const baseTex = b => {
    if (!b) return '{}';
    const SYM = {'⟩': '\\rangle', '∼': '\\sim', '≡': '\\equiv', '∑': '\\sum', '∏': '\\prod', '⋃': '\\bigcup', '⋂': '\\bigcap', '|': '\\vert', '‖': '\\Vert', '≤': '\\le', '≥': '\\ge', '±': '\\pm', '{': '\\{', '}': '\\}', '#': '\\#', '%': '\\%', '&': '\\&', '~': '\\sim'};
    if (SYM[b]) return SYM[b];
    if (b[0] === '\\' || b === ')' || b === ']') return b;
    const m2 = b.match(/^(.*?)([*∗′']?)$/u); if (m2[2]) return baseTex(m2[1]) + (m2[2] === '′' || m2[2] === "'" ? "'" : '^{*}');
    if (b.endsWith('\u0304')) return String.raw`\bar{${b.slice(0, -1)}}`;
    if (b.endsWith('\u0303')) return String.raw`\tilde{${b.slice(0, -1)}}`;
    return isWord(b) ? String.raw`\mathrm{${b}}` : b;
  };
  const atomTex = (a, loose) => {
    if (a[0] === '{') return a;
    if (a[0] === '\\') return a;
    if (loose && a[0] === '(') return '{' + a.slice(1, -1) + '}';
    if (isWord(a)) return String.raw`{\mathrm{${a}}}`;
    return '{' + a + '}';
  };
  function toTex(tok, loose) {
    const m = tok.match(new RegExp('^(' + BASE + ')?((?:[_^].*)?)$', 'u'));
    if (!m) return tok;
    let base = m[1] || '', rest = m[2] || '';
    if (!rest) return tok;   // reiner Befehl wie \frac{a}{b}
    const atom = new RegExp(String.raw`([_^])(${loose ? ATOM_L : ATOM_S})`, 'uy');
    let out = baseTex(base), r;
    atom.lastIndex = 0;
    while (atom.lastIndex < rest.length && (r = atom.exec(rest))) out += r[1] + atomTex(r[2], loose);
    return out;
  }
  // Unicode-Indizes (K₃, n², Aᵀ, x⁽ᵏ⁾) in _{…}/^{…} umschreiben, mit Rückabbildung der Positionen
  const SUBM = {'₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '-', '₌': '=', '₍': '(', '₎': ')', 'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', 'ₕ': 'h', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₚ': 'p', 'ₛ': 's', 'ₜ': 't', 'ᵢ': 'i', 'ⱼ': 'j', 'ᵣ': 'r', 'ᵤ': 'u', 'ᵥ': 'v'};
  const SUPM = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-', '⁼': '=', '⁽': '(', '⁾': ')', 'ⁿ': 'n', 'ⁱ': 'i', 'ᵏ': 'k', 'ᵀ': 'T', 'ᵐ': 'm', 'ᵗ': 't', 'ʰ': 'h', 'ˣ': 'x', 'ʸ': 'y', 'ᶻ': 'z', 'ᵃ': 'a', 'ᵇ': 'b', 'ᶜ': 'c', 'ᵈ': 'd', 'ᵉ': 'e', 'ᶠ': 'f', 'ᵍ': 'g', 'ʲ': 'j', 'ˡ': 'l', 'ᵒ': 'o', 'ᵖ': 'p', 'ʳ': 'r', 'ˢ': 's', 'ᵘ': 'u', 'ᵛ': 'v', 'ʷ': 'w'};
  const UNI = new RegExp('[' + Object.keys(SUBM).join('') + Object.keys(SUPM).join('') + ']');
  function norm(s) {
    if (!UNI.test(s)) return [s, null];
    let out = ''; const pos = [];
    for (let i = 0; i < s.length;) {
      const map = SUBM[s[i]] !== undefined ? SUBM : SUPM[s[i]] !== undefined ? SUPM : null;
      if (!map) { out += s[i]; pos.push(i); i++; continue; }
      let j = i, inner = '';
      while (j < s.length && (map[s[j]] !== undefined || s[j] === ',' && map[s[j + 1]] !== undefined)) { inner += map[s[j]] ?? ','; j++; }
      const piece = (map === SUBM ? '_' : '^') + '{' + inner + '}';
      for (let k = 0; k < piece.length; k++) pos.push(k < 2 ? i : Math.min(i + k - 2, j - 1));
      out += piece; i = j;
    }
    pos.push(s.length);
    return [out, pos];
  }
  const render = (tex, disp) => { try { return K().renderToString(tex, {throwOnError: false, strict: 'ignore', displayMode: !!disp, output: 'html'}); } catch (e) { return null; } };
  const escH = s => s.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  // --- Aufgabentexte: Textknoten durchgehen ---
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|BUTTON|svg|SVG|text)$/;
  const bad = e => SKIP.test(e.tagName) || e.classList.contains('katex') || e.classList.contains('mx') || e.classList.contains('nomx') || e.isContentEditable;
  function mathifyNode(root) {
    if (!K() || !root || !root.isConnected && root !== document.body) return;
    for (let e = root.nodeType === 3 ? root.parentElement : root; e; e = e.parentElement) if (bad(e)) return;
    const nodes = [];
    if (root.nodeType === 3) { if (/[_^]/.test(root.nodeValue) || UNI.test(root.nodeValue)) nodes.push(root); }
    else {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode: n => n.nodeType === 1 ? (bad(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : (/[_^]/.test(n.nodeValue) || UNI.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP)
      });
      while (walker.nextNode()) nodes.push(walker.currentNode);
    }
    nodes.forEach(n => {
      // Spickzettel: Unicode-Indizes bleiben (Platz auf A4), nur _/^ werden gesetzt
      const orig = n.nodeValue, keepUni = n.parentElement && n.parentElement.closest('.a4cols');
      const [s, pos] = keepUni ? [orig, null] : norm(orig), at = k => pos ? pos[k] : k; RX_L.lastIndex = 0;
      if (!/[_^]/.test(s)) return;
      let last = 0, m, frag = null;
      while ((m = RX_L.exec(s))) {
        const tok = m[0], start = m.index;
        if (!/[_^]/.test(tok) || /^[_^]/.test(tok) && !/^[_^]\{/.test(tok)) continue;
        const html = render(toTex(tok, true));
        if (!html) continue;
        frag = frag || document.createDocumentFragment();
        if (at(start) > last) frag.appendChild(document.createTextNode(orig.slice(last, at(start))));
        const sp = document.createElement('span'); sp.className = 'mx'; sp.innerHTML = html; sp.title = orig.slice(at(start), at(start + tok.length));
        frag.appendChild(sp); last = at(start + tok.length);
      }
      if (!frag) return;
      if (last < orig.length) frag.appendChild(document.createTextNode(orig.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }
  let mo = null;
  window.mathify = root => { mathifyNode(root); if (mo) mo.takeRecords(); };

  // --- eigene Eingabe: Vorschau-HTML ($$…$$, $…$, \(…\), \[…\] und einzelne Befehle/Indizes) ---
  window.texPreview = function (text) {
    if (!K()) return escH(text).replace(/\n/g, '<br>');
    const parts = [];
    const rx = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g;
    let last = 0, m;
    const plain = s0 => {
      const s = norm(s0)[0];
      let o = '', l = 0, t; RX_S.lastIndex = 0;
      while ((t = RX_S.exec(s))) {
        const tex = toTex(t[0], false), h = render(tex);
        o += escH(s.slice(l, t.index)) + (h || escH(t[0])); l = t.index + t[0].length;
      }
      return (o + escH(s.slice(l))).replace(/\n/g, '<br>');
    };
    while ((m = rx.exec(text))) {
      parts.push(plain(text.slice(last, m.index)));
      const disp = m[1] !== undefined || m[4] !== undefined;
      parts.push(render(m[1] ?? m[2] ?? m[3] ?? m[4], disp) || escH(m[0]));
      last = m.index + m[0].length;
    }
    parts.push(plain(text.slice(last)));
    return parts.join('');
  };
  window.hasTex = t => /[\\_^$]/.test(t) || UNI.test(t);

  // Alles, was neu in die Seite kommt, automatisch setzen
  const start = () => {
    mo = new MutationObserver(recs => {
      const set = new Set();
      recs.forEach(r => r.addedNodes.forEach(n => { if ((n.nodeType === 1 || n.nodeType === 3) && n.isConnected) set.add(n); }));
      // nur äußerste neue Knoten bearbeiten
      const roots = [...set].filter(n => { for (let e = n.parentNode; e; e = e.parentNode) if (set.has(e)) return false; return true; });
      roots.forEach(mathifyNode);
      mo.takeRecords();   // eigene Änderungen nicht noch einmal bearbeiten
    });
    mo.observe(document.body, {childList: true, subtree: true});
    window.mathify(document.body);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
