/* ui.js — pàgines, selecció de tipus i nivell, editor MathLive, pas a pas, estadístiques */
(function (G) {
'use strict';
const K = G.CORE, ML = G.MathLive;
const $ = s => document.querySelector(s);
const PAGES = { lim: 'Límits', der: 'Derivades', int: 'Integrals', cx: 'Integrals complexes', mix: 'Mix' };
const LV = { 1: 'Fàcil', 2: 'Mitjà', 3: 'Difícil' };
const ASK = { lim: 'Calcula el límit', der: 'Calcula la derivada', int: 'Calcula la integral', cx: 'Calcula la integral real fent servir variable complexa' };
const types = p => G.TYPES.filter(t => t.page === p).sort((a, b) => (a.order || 0) - (b.order || 0));

/* ---------- render de matemàtiques ---------- */
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
function texHTML(t, display) {
  try { return ML.convertLatexToMarkup(t, { defaultMode: display ? 'math' : 'inline-math' }); } catch (e) { return `<code>${esc(t)}</code>`; }
}
function md(s) {
  return String(s).replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => `<div class="dm">${texHTML(t, true)}</div>`).replace(/\$([^$]+?)\$/g, (_, t) => `<span class="im">${texHTML(t, false)}</span>`);
}
function tx(root) { // converteix $…$ als nodes de text d'un element ja creat
  root.querySelectorAll('.cap, label, p').forEach(n => { if (n.dataset.tx) return; n.dataset.tx = 1; if (/\$/.test(n.innerHTML)) n.innerHTML = md(n.innerHTML); });
}

/* ---------- estat ---------- */
const st = { page: 'lim', sel: {}, lvl: {}, mix: ['lim', 'der', 'int'], mode: 'directe', stats: {} };
for (const p of ['lim', 'der', 'int', 'cx']) { st.sel[p] = types(p).map(t => t.id); }
for (const p of Object.keys(PAGES)) { st.lvl[p] = 1; st.stats[p] = { ok: 0, help: 0, streak: 0 }; }
try { const s = JSON.parse(localStorage.getItem('calc2') || '{}'); for (const k of ['page', 'mode', 'mix']) if (s[k]) st[k] = s[k]; if (s.lvl) Object.assign(st.lvl, s.lvl); if (s.stats) Object.assign(st.stats, s.stats);
  if (s.sel) for (const p in s.sel) st.sel[p] = s.sel[p].filter(id => G.TYPES.some(t => t.id === id)); } catch (e) {}
const save = () => { try { localStorage.setItem('calc2', JSON.stringify({ page: st.page, mode: st.mode, mix: st.mix, lvl: st.lvl, stats: st.stats, sel: st.sel })); } catch (e) {} };
const cur = {}; // exercici actual per pàgina

/* ---------- generació ---------- */
function newEx(page) {
  let pool;
  if (page === 'mix') pool = G.TYPES.filter(t => st.mix.includes(t.page) && st.sel[t.page].includes(t.id));
  else pool = types(page).filter(t => st.sel[page].includes(t.id));
  if (!pool.length) { cur[page] = null; return; }
  const T = K.pick(pool), lvl = st.lvl[page];
  let ex; for (let i = 0; i < 5 && !ex; i++) { try { ex = T.make(lvl); } catch (e) { console.error(e); } }
  ex.type = T; ex.lvl = lvl; ex.page = T.page;
  ex.steps = ex.steps.map(s => ({ ...s, a: s.a.t === 'choice' ? perm(s.a) : s.a }));
  ex.run = { i: 0, hint: {}, rev: {}, done: false, helped: false, conf: false, tries: 0 };
  cur[page] = ex;
}
function perm(c) { const idx = K.shuffle(c.o.map((_, i) => i)); return { t: 'choice', o: idx.map(i => c.o[i]), w: idx.map(i => c.w[i] || ''), ok: idx.indexOf(c.ok) }; }

/* ---------- capçalera i pàgines ---------- */
function renderTabs() {
  $('#tabs').innerHTML = Object.entries(PAGES).map(([k, v]) => `<a href="#${k === 'cx' ? 'complexes' : k === 'lim' ? 'limits' : k === 'der' ? 'derivades' : k === 'int' ? 'integrals' : 'mix'}" data-p="${k}" ${st.page === k ? 'aria-current="page"' : ''}>${v}</a>`).join('');
}
const HASH = { limits: 'lim', derivades: 'der', integrals: 'int', complexes: 'cx', mix: 'mix' };
function go(page) {
  st.page = page; save(); renderTabs(); renderSide();
  if (!cur[page]) newEx(page);
  renderEx(); renderTheory();
}

/* ---------- barra lateral ---------- */
function renderSide() {
  const p = st.page, S = st.stats[p];
  let h = '';
  if (p === 'mix') {
    h += `<h3>Què hi entra</h3><div class="ty">${['lim', 'der', 'int', 'cx'].map(k => `<label class="tyi"><input type="checkbox" data-mix="${k}" ${st.mix.includes(k) ? 'checked' : ''}><span><b>${PAGES[k]}</b><small>${st.sel[k].length} de ${types(k).length} tipus (els que tens marcats a la seva pàgina)</small></span></label>`).join('')}</div>`;
  } else {
    h += `<h3>Tipus <span class="all"><button data-all="1">tots</button> · <button data-all="0">cap</button></span></h3><div class="ty">${types(p).map((t, i) => `<label class="tyi"><input type="checkbox" data-ty="${t.id}" ${st.sel[p].includes(t.id) ? 'checked' : ''}><span><b>${p === 'cx' ? (i + 1) + '. ' : ''}${md(t.name)}</b><small>${md(t.desc)}</small></span></label>`).join('')}</div>`;
    if (p === 'cx') h += `<p class="note">Ordenats de menys a més difícil. El nivell canvia els paràmetres dins de cada tipus.</p>`;
  }
  h += `<h3>Dificultat</h3><div class="seg" role="group">${[1, 2, 3].map(l => `<button data-lvl="${l}" aria-pressed="${st.lvl[p] === l}">${LV[l]}</button>`).join('')}</div>
    <button class="btn big" id="nou">Nou exercici <kbd>Alt+N</kbd></button>
    <div class="stats"><div><b>${S.ok}</b><span>sense ajuda</span></div><div><b>${S.help}</b><span>amb ajuda</span></div><div><b>${S.streak}</b><span>ratxa</span></div></div>
    <button class="lnk" id="reset">Posa a zero</button>`;
  $('#side').innerHTML = h;
}
$('#side').addEventListener('change', e => {
  const p = st.page, t = e.target;
  if (t.dataset.ty) { const s = new Set(st.sel[p]); t.checked ? s.add(t.dataset.ty) : s.delete(t.dataset.ty); st.sel[p] = types(p).map(x => x.id).filter(id => s.has(id)); save(); renderSide(); maybeRegen(); }
  if (t.dataset.mix) { const s = new Set(st.mix); t.checked ? s.add(t.dataset.mix) : s.delete(t.dataset.mix); st.mix = ['lim', 'der', 'int', 'cx'].filter(k => s.has(k)); save(); renderSide(); maybeRegen(); }
});
function maybeRegen() { const ex = cur[st.page]; const ok = ex && (st.page === 'mix' ? st.mix.includes(ex.page) && st.sel[ex.page].includes(ex.type.id) : st.sel[st.page].includes(ex.type.id)); if (!ok) { newEx(st.page); renderEx(); renderTheory(); } }
$('#side').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const p = st.page;
  if (b.dataset.all !== undefined) { st.sel[p] = b.dataset.all === '1' ? types(p).map(t => t.id) : []; save(); renderSide(); maybeRegen(); }
  if (b.dataset.lvl) { st.lvl[p] = +b.dataset.lvl; save(); renderSide(); newEx(p); renderEx(); renderTheory(); }
  if (b.id === 'nou') { newEx(p); renderEx(); renderTheory(); }
  if (b.id === 'reset') { st.stats[p] = { ok: 0, help: 0, streak: 0 }; save(); renderSide(); }
});

/* ---------- teclat de botons ---------- */
const KEYS = [
  [['\\frac{□}{□}', '\\frac{#0}{#?}', 'Fracció'], ['x^{□}', '#@^{#?}', 'Exponent (superíndex)'], ['x^2', '#@^{2}', 'Al quadrat'], ['x_{□}', '#@_{#?}', 'Subíndex'], ['\\sqrt{□}', '\\sqrt{#0}', 'Arrel quadrada'], ['\\sqrt[3]{□}', '\\sqrt[3]{#0}', 'Arrel cúbica'], ['\\sqrt[n]{□}', '\\sqrt[#?]{#0}', 'Arrel n-èsima'], ['(□)', '\\left(#0\\right)', 'Parèntesis'], ['|□|', '\\left|#0\\right|', 'Valor absolut'], ['e^{□}', 'e^{#0}', 'Exponencial']],
  [['\\sin', '\\sin\\left(#0\\right)', 'Sinus'], ['\\cos', '\\cos\\left(#0\\right)', 'Cosinus'], ['\\tan', '\\tan\\left(#0\\right)', 'Tangent'], ['\\arcsin', '\\arcsin\\left(#0\\right)', 'Arcsinus'], ['\\arctan', '\\arctan\\left(#0\\right)', 'Arctangent'], ['\\ln', '\\ln\\left(#0\\right)', 'Logaritme neperià'], ['\\log_{□}', '\\log_{#?}\\left(#?\\right)', 'Logaritme en base a'], ['\\cdot', '\\cdot', 'Producte']],
  [['x', 'x'], ['y', 'y'], ['u', 'u'], ['e', 'e', 'Nombre e'], ['\\pi', '\\pi', 'Pi'], ['i', 'i', 'Unitat imaginària'], ['\\infty', '\\infty', 'Infinit'], ['\\nexists', '\\nexists', 'No existeix'], ['\\leftarrow', '@left', 'Esquerra'], ['\\rightarrow', '@right', 'Dreta'], ['\\text{⌫}', '@del', 'Esborra un caràcter'], ['\\text{buida}', '@clear', 'Esborra-ho tot']]
];
let keyHTML = null;
function keypad() {
  if (!keyHTML) keyHTML = KEYS.map(r => `<div class="kr">${r.map(([l, c, t]) => `<button type="button" class="key" data-c="${esc(c)}" title="${t || l}" tabindex="-1">${texHTML(l.replace(/□/g, '\\square'), false)}</button>`).join('')}</div>`).join('');
  return `<div class="kp">${keyHTML}</div>`;
}
function answerBox(key, spec) {
  if (spec.t === 'choice') return `<div class="opts" data-k="${key}">${spec.o.map((o, i) => `<button class="opt" data-i="${i}">${md(o)}</button>`).join('')}</div><p class="fb" id="fb-${key}" aria-live="polite"></p>`;
  return `<div class="ans" data-k="${key}"><div class="mfrow"><math-field id="mf-${key}" class="mf" default-mode="math" smart-fence math-virtual-keyboard-policy="manual"></math-field><button class="btn" data-check="${key}">Comprova</button></div>${keypad()}</div><p class="fb" id="fb-${key}" aria-live="polite"></p>`;
}
let activeMF = null;
document.addEventListener('focusin', e => { if (e.target.tagName === 'MATH-FIELD') activeMF = e.target; });
document.addEventListener('mousedown', e => { if (e.target.closest('.key')) e.preventDefault(); });
document.addEventListener('click', e => {
  const k = e.target.closest('.key'); if (!k) return;
  const mf = k.closest('.ans').querySelector('math-field'); if (!mf) return;
  const c = k.dataset.c;
  if (c === '@left') mf.executeCommand('moveToPreviousChar');
  else if (c === '@right') mf.executeCommand('moveToNextChar');
  else if (c === '@del') mf.executeCommand('deleteBackward');
  else if (c === '@clear') mf.value = '';
  else mf.insert(c, { focus: true, selectionMode: 'placeholder', insertionMode: 'replaceSelection' });
  mf.focus(); fireAnswer();
});
let answerCbs = [];
const fireAnswer = () => answerCbs.forEach(f => f());

/* ---------- panell de l'exercici ---------- */
const finPrompt = ex => ex.fin || (ex.page === 'lim' ? 'Quant val el límit?' : ex.page === 'der' ? (ex.q.startsWith('f(x)') ? "Escriu $f'(x)$:" : 'Escriu la derivada:') : ex.ans.t === 'anti' ? 'Escriu una primitiva (la $+C$ és opcional):' : 'Quant val la integral?');
const allSteps = ex => [...ex.steps, { p: finPrompt(ex), a: ex.ans, final: true }];
function revealTex(a) { return a.t === 'choice' ? a.o[a.ok] : `$${a.r}$`; }
function renderEx() {
  const ex = cur[st.page], P = $('#ex');
  answerCbs = [];
  if (!ex) { P.innerHTML = `<div class="empty">Marca almenys un tipus d'exercici a l'esquerra.</div>`; return; }
  const r = ex.run;
  let body = '';
  if (st.mode === 'directe') {
    body = `<p class="pr">${md(finPrompt(ex))}</p>${r.done ? `<p class="got">✓ ${md(revealTex(ex.ans))}</p>` : answerBox('d', ex.ans)}
      <div class="tools">${r.done ? '' : `<button data-act="topas">Fes-ho pas a pas</button><button data-act="sol">Mostra la solució</button>`}</div>${r.done ? solBox(ex) : ''}`;
  } else {
    const S = allSteps(ex);
    body = S.map((s, k) => {
      if (k > r.i) return '';
      const lab = s.final ? 'Resultat' : `Pas ${k + 1} de ${S.length - 1}`;
      if (k < r.i) return `<div class="step done"><p class="h">${lab}</p><p>${md(s.p)}</p><p class="got ${r.rev[k] ? 'rev' : ''}">${r.rev[k] ? 'Mostrat' : '✓'}: ${md(revealTex(s.a))}</p></div>`;
      const hs = (s.h || []).slice(0, r.hint[k] || 0);
      return `<div class="step cur"><p class="h">${lab}</p><p>${md(s.p)}</p>${answerBox('s' + k, s.a)}${hs.map(x => `<p class="hint"><b>Pista.</b> ${md(x)}</p>`).join('')}
        <div class="tools">${(s.h || []).length > (r.hint[k] || 0) ? `<button data-act="hint" data-k="${k}">Pista (${(r.hint[k] || 0) + 1}/${s.h.length})</button>` : ''}<button data-act="reveal" data-k="${k}">${s.final ? (r.conf ? 'Segur? Mostra el resultat' : 'Mostra el resultat') : 'Mostra aquest pas'}</button></div></div>`;
    }).join('') + (r.done ? solBox(ex) : '');
  }
  P.innerHTML = `<div class="card"><header><p class="meta">${PAGES[ex.page]} · ${md(ex.type.name)} · ${LV[ex.lvl]}</p><p class="ask">${md((ex.ask || ASK[ex.page]).replace(/:\s*$/, ''))}:</p><div class="stmt">${texHTML(ex.q, true)}</div>
    <div class="mode" role="group"><button data-mode="directe" aria-pressed="${st.mode === 'directe'}">Resposta directa</button><button data-mode="pas" aria-pressed="${st.mode === 'pas'}">Pas a pas</button></div></header>
    <div class="body">${body}</div><footer><button class="btn ${r.done ? '' : 'ghost'}" id="nou2">Nou exercici →</button><span class="help">Escriu amb el teclat de l'ordinador (<kbd>/</kbd> fracció, <kbd>^</kbd> exponent, <kbd>_</kbd> subíndex, <kbd>sqrt</kbd>, <kbd>pi</kbd>, <kbd>sin</kbd>, <kbd>ln</kbd>…) o amb els botons. <kbd>Enter</kbd> comprova.</span></footer></div>`;
  P.querySelectorAll('math-field').forEach(mf => {
    mf.mathVirtualKeyboardPolicy = 'manual';
    mf.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); submit(mf.id.slice(3)); } }, { capture: true });
    mf.addEventListener('input', fireAnswer);
  });
  const f = P.querySelector('.step.cur math-field, .ans math-field');
  if (f && document.activeElement && P.contains(document.activeElement) || f && st.focusNext) { setTimeout(() => f.focus(), 30); st.focusNext = false; }
}
function solBox(ex) { return `<div class="sol"><h3>${ex.run.helped ? 'Resolució' : 'Correcte! Resolució'}</h3>${md(ex.sol)}</div>`; }
function feedback(key, res, okMsg) { const fb = document.getElementById('fb-' + key); if (!fb) return; fb.className = 'fb ' + (res.ok ? 'ok' : 'no'); fb.innerHTML = md(res.ok ? (okMsg || 'Correcte!') : (res.err || 'No és correcte. Torna-ho a provar o demana una pista.')); }
function finish(ex) {
  const r = ex.run; if (r.done) return; r.done = true;
  const S = st.stats[st.page];
  if (r.helped) { S.help++; S.streak = 0; } else { S.ok++; S.streak++; }
  save(); renderSide();
}
function submit(key) {
  const ex = cur[st.page]; if (!ex || ex.run.done) return;
  const mf = document.getElementById('mf-' + key); if (!mf) return;
  const val = mf.getValue('latex-expanded') || mf.value;
  if (key === 'd') {
    const res = K.check(ex.ans, val); ex.run.tries++;
    feedback('d', res);
    if (res.ok) { finish(ex); st.focusNext = false; setTimeout(renderEx, 350); }
    else if (!res.err && ex.run.tries >= 2) { const fb = $('#fb-d'); fb.innerHTML += ' Si et costa, prova el mode <b>pas a pas</b>.'; }
    return;
  }
  const n = +key.slice(1), s = allSteps(ex)[n], res = K.check(s.a, val);
  feedback(key, res);
  if (res.ok) setTimeout(() => stepOk(ex, n), 380);
}
function stepOk(ex, n) { const r = ex.run; r.i = n + 1; r.conf = false; if (r.i >= allSteps(ex).length) finish(ex); st.focusNext = true; renderEx(); }
$('#ex').addEventListener('click', e => {
  const ex = cur[st.page]; const t = e.target.closest('button'); if (!t || !ex) return;
  if (t.dataset.check) { submit(t.dataset.check); return; }
  if (t.dataset.mode) { st.mode = t.dataset.mode; save(); renderEx(); return; }
  if (t.id === 'nou2') { newEx(st.page); renderEx(); renderTheory(); return; }
  if (t.classList.contains('opt')) {
    const box = t.closest('.opts'), k = box.dataset.k, i = +t.dataset.i, a = allSteps(ex)[+k.slice(1)].a;
    if (i === a.ok) { t.classList.add('yes'); feedback(k, { ok: true }); setTimeout(() => stepOk(ex, +k.slice(1)), 380); }
    else { t.classList.add('no'); feedback(k, { ok: false, err: a.w[i] || 'No és aquesta. Pensa-hi una mica més.' }); }
    return;
  }
  const act = t.dataset.act, r = ex.run;
  if (act === 'topas') { st.mode = 'pas'; save(); renderEx(); }
  if (act === 'sol') { r.helped = true; finish(ex); renderEx(); }
  if (act === 'hint') { const k = +t.dataset.k; r.hint[k] = (r.hint[k] || 0) + 1; renderEx(); }
  if (act === 'reveal') { const k = +t.dataset.k, S = allSteps(ex); if (S[k].final && !r.conf) { r.conf = true; renderEx(); return; } r.rev[k] = true; r.helped = true; stepOk(ex, k); }
});

/* ---------- columna de teoria ---------- */
let demI = 1;
function renderTheory() {
  const ex = cur[st.page], B = $('#th');
  if (!ex) { B.innerHTML = ''; return; }
  const th = G.THEORY[ex.type.id] || { idea: '', dem: [] };
  demI = 1;
  B.innerHTML = `<h2>Teoria: ${md(ex.type.name)}</h2><div class="idea">${md(th.idea)}</div><div id="figbox"></div>
    ${th.dem.length ? `<section class="dem"><h3>Demostració pas a pas</h3><ol id="demol"></ol><div class="tools"><button id="demn">Següent pas</button><button id="dema">Mostra-ho tot</button><button id="demr">Torna a començar</button></div></section>` : ''}`;
  drawDem(th);
  G.FIG.render($('#figbox'), ex.viz, { answer: () => { const mf = $('#mf-d'); return mf ? mf.value : ''; }, onAnswer: f => answerCbs.push(f) });
  B.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'demn') demI = Math.min(th.dem.length, demI + 1); if (b.id === 'dema') demI = th.dem.length; if (b.id === 'demr') demI = 1; if (/^dem/.test(b.id)) drawDem(th); };
}
function drawDem(th) {
  const ol = $('#demol'); if (!ol) return;
  ol.innerHTML = th.dem.slice(0, demI).map((d, i) => `<li class="${i === demI - 1 ? 'new' : ''}">${md(d)}</li>`).join('');
  const n = $('#demn'); if (n) n.disabled = demI >= th.dem.length;
}

/* ---------- inici ---------- */
document.addEventListener('keydown', e => { if (e.altKey && (e.key === 'n' || e.key === 'N' || e.code === 'KeyN')) { e.preventDefault(); newEx(st.page); renderEx(); renderTheory(); } });
addEventListener('hashchange', () => { const p = HASH[location.hash.slice(1)]; if (p && p !== st.page) go(p); });
G.UI = { tx, md, texHTML, cur: () => cur[st.page] };
const h0 = HASH[location.hash.slice(1)]; go(h0 || st.page);
})(window);
