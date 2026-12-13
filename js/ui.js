/* ui.js — pàgines, selecció de tipus i nivell, editor MathLive, pas a pas, teoria i estadístiques */
(function (G) {
'use strict';
const K = G.CORE, ML = G.MathLive;
const $ = s => document.querySelector(s);
const PAGES = { lim: 'Límits', der: 'Derivades', int: 'Integrals', cx: 'Integrals complexes', mix: 'Mix', own: 'El meu exercici', ex: 'Examen', th: 'Teoria' };
const MATH = ['lim', 'der', 'int', 'cx'];
const PR = ['lim', 'der', 'int', 'cx', 'mix'];
// temari de batxillerat (PAU de Catalunya): tot menys les integrals complexes i les racionals d'ampliació
const NOPAU = new Set(['i-rac2']);
const isPau = T => T.page !== 'cx' && !NOPAU.has(T.id);
const pauTag = T => isPau(T) ? '<span class="tag tb" title="Entra al temari de batxillerat (PAU)">Batx.</span>' : '<span class="tag tu" title="No entra a la PAU: nivell universitari">Univ.</span>';
const TOP = [['pr', 'Pràctica'], ['own', 'El meu exercici'], ['ex', 'Examen'], ['th', 'Teoria']];
const LV = { 1: 'Fàcil', 2: 'Mitjà', 3: 'Difícil' };
const ASK = { lim: 'Calcula el límit', der: 'Calcula la derivada', int: 'Calcula la integral', cx: 'Calcula la integral real fent servir variable complexa' };
const HASH = { inici: 'home', limits: 'lim', derivades: 'der', integrals: 'int', complexes: 'cx', mix: 'mix', propi: 'own', examen: 'ex', teoria: 'th' };
const HASHOF = Object.fromEntries(Object.entries(HASH).map(([a, b]) => [b, a]));
// els tipus amb prob:true (recta tangent, àrees) es reserven per a la futura secció «Problemes»
const types = p => G.TYPES.filter(t => t.page === p && !t.prob).sort((a, b) => (a.order || 0) - (b.order || 0));
const typeById = id => G.TYPES.find(t => t.id === id);

/* ---------- render de matemàtiques ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// parèntesis normals que envolten fraccions, arrels o integrals → \left( \right), perquè s'adaptin a l'alçada
function autoLR(t) {
  const st_ = [], mark = new Set();
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c !== '(' && c !== ')') continue;
    const before = t.slice(Math.max(0, i - 6), i);
    if (/\\(left|right|bigl?|bigr?|Bigl?|Bigr?)$/.test(before)) continue;
    if (c === '(') st_.push(i);
    else if (st_.length) { const j = st_.pop(); if (/\\(frac|dfrac|int|sum|prod)|\\sqrt\{[^}]*\\frac/.test(t.slice(j + 1, i))) { mark.add(j); mark.add(i); } }
  }
  if (!mark.size) return t;
  let o = '';
  for (let i = 0; i < t.length; i++) o += mark.has(i) ? (t[i] === '(' ? '\\left(' : '\\right)') : t[i];
  return o;
}
// coeficients ±1 escrits pels generadors (1x, -1\cos x, \sqrt{1x^2…}) → x, -\cos x…; només a la presentació
const tidy = t => String(t).replace(/(^|[-+={(\[\s])1(?=[a-zA-Z(]|\\(?:sin|cos|tan|ln|log|sqrt|arctan|arcsin|arccos|pi|left)\b)/g, (m, a, i, s) => /\\cdot\s*$|[\d.,]\s*$/.test(s.slice(0, i + (a ? a.length : 0)).replace(/\s$/, a === ' ' ? '' : '')) && a === ' ' ? m : a);
function texHTML(t, display) {
  try { return ML.convertLatexToMarkup(autoLR(tidy(t)), { defaultMode: display ? 'math' : 'inline-math' }); } catch (e) { return `<code>${esc(t)}</code>`; }
}
function gloss(s) {
  return s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, k, t) => {
    const d = (G.GLOSS || {})[k.toLowerCase()];
    return d ? `<span class="gl" tabindex="0">${t || k}<sup>?</sup><span class="tip" role="tooltip">${d}</span></span>` : (t || k);
  });
}
function md(s) {
  return gloss(String(s)).replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => `<div class="dm">${texHTML(t, true)}</div>`).replace(/(\(?)\$([^$]+?)\$([.,;:)]*)/g, (_, a, t, b) => `<span class="im">${a}${texHTML(t, false)}${b}</span>`);
}
function tx(root) {
  root.querySelectorAll('.cap, label, p').forEach(n => { if (n.dataset.tx) return; n.dataset.tx = 1; if (/\$/.test(n.innerHTML)) n.innerHTML = md(n.innerHTML); });
}

// les definicions es col·loquen en posició fixa perquè no les talli cap columna amb desplaçament
document.addEventListener('mouseover', e => { const g = e.target.closest && e.target.closest('.gl'); if (g) placeTip(g); });
document.addEventListener('focusin', e => { const g = e.target.closest && e.target.closest('.gl'); if (g) placeTip(g); });
function placeTip(g) { const t = g.querySelector('.tip'); if (!t) return; const r = g.getBoundingClientRect(); const w = Math.min(320, innerWidth - 24);
  t.style.width = w + 'px'; t.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + 'px';
  t.style.top = (r.bottom + 8) + 'px'; t.style.bottom = 'auto';
  requestAnimationFrame(() => { const h = t.offsetHeight; if (r.bottom + 8 + h > innerHeight - 8) t.style.top = Math.max(8, r.top - h - 8) + 'px'; }); }

/* ---------- estat ---------- */
const st = { page: 'lim', sel: {}, lvl: {}, mix: ['lim', 'der', 'int'], mode: 'directe', stats: {}, tst: {}, side: true, th: true, kp: false, thSel: 'ch-lim', exam: { n: [4, 4, 2], pages: ['lim', 'der', 'int'], time: 0 }, ehist: [], own: { kind: 'der', f: '', a: '', b: '', side: 0 }, ohist: [], lastPr: 'lim', theme: 'auto', prOpen: {} };
for (const p of MATH) st.sel[p] = types(p).map(t => t.id);
for (const p of Object.keys(PAGES)) { st.lvl[p] = 1; st.stats[p] = { ok: 0, help: 0, streak: 0 }; }
try {
  const s = JSON.parse(localStorage.getItem('calc2') || '{}');
  for (const k of ['page', 'mode', 'mix', 'side', 'th', 'thSel', 'tst', 'exam', 'ehist', 'own', 'ohist', 'lastPr', 'theme', 'prOpen']) if (s[k] !== undefined) st[k] = s[k];
  if (s.kp2 !== undefined) st.kp = s.kp2;
  if (!['directe', 'buits', 'pas'].includes(st.mode)) st.mode = st.mode === 'seg' ? 'buits' : 'directe';
  if (s.lvl) Object.assign(st.lvl, s.lvl); if (s.stats) Object.assign(st.stats, s.stats);
  if (s.sel) for (const p in s.sel) st.sel[p] = s.sel[p].filter(id => typeById(id) && !typeById(id).prob);
  if (!/^ch-(lim|der|int|cx)$/.test(st.thSel) && (!typeById(st.thSel) || typeById(st.thSel).prob)) st.thSel = 'ch-lim';
  if (!['lim', 'der', 'prim', 'def'].includes(st.own.kind)) st.own.kind = 'der';
} catch (e) {}
const save = () => { try { localStorage.setItem('calc2', JSON.stringify({ page: st.page, mode: st.mode, mix: st.mix, lvl: st.lvl, stats: st.stats, sel: st.sel, side: st.side, th: st.th, kp2: st.kp, thSel: st.thSel, tst: st.tst, exam: st.exam, ehist: st.ehist, own: st.own, ohist: st.ohist, lastPr: st.lastPr, theme: st.theme, prOpen: st.prOpen })); } catch (e) {} };
if (!PR.includes(st.lastPr)) st.lastPr = 'lim';
const cur = {};

/* ---------- mode clar / fosc ---------- */
const darkNow = () => st.theme === 'dark' || (st.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
function applyTheme() {
  if (st.theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = st.theme;
  const b = $('#theme'); if (b) { b.textContent = darkNow() ? '☀' : '☾'; b.title = darkNow() ? 'Passa a mode clar' : 'Passa a mode fosc'; }
}
$('#theme').addEventListener('click', () => { st.theme = darkNow() ? 'light' : 'dark'; save(); applyTheme(); });
applyTheme();

/* ---------- generació ---------- */
function makeEx(T, lvl) {
  let ex; for (let i = 0; i < 5 && !ex; i++) { try { ex = T.make(lvl); } catch (e) { console.error(e); } }
  ex.type = T; ex.lvl = lvl; ex.page = T.page;
  return prepEx(ex);
}
function prepEx(ex) {
  ex.steps = ex.steps.map(s => ({ ...s, a: s.a.t === 'choice' ? perm(s.a) : s.a }));
  ex.run = { i: 0, hint: {}, rev: {}, shown: 0, done: false, helped: false, counted: false, conf: false, tries: 0, miss: 0, okk: {}, vals: {} };
  return ex;
}
function newEx(page) {
  if (page === 'own') return;
  const pool = page === 'mix' ? G.TYPES.filter(t => st.mix.includes(t.page) && st.sel[t.page].includes(t.id)) : types(page).filter(t => st.sel[page].includes(t.id));
  cur[page] = pool.length ? makeEx(K.pick(pool), st.lvl[page]) : null;
}
function perm(c) { const idx = K.shuffle(c.o.map((_, i) => i)); return { t: 'choice', o: idx.map(i => c.o[i]), w: idx.map(i => c.w[i] || ''), ok: idx.indexOf(c.ok) }; }

/* ---------- pàgines ---------- */
function renderTabs() {
  const inPr = PR.includes(st.page);
  $('#tabs').innerHTML = TOP.map(([k, v]) => k === 'pr'
    ? `<a href="#${HASHOF[st.lastPr]}" data-top="pr" ${inPr ? 'aria-current="page"' : ''}>${v}</a>`
    : `<a href="#${HASHOF[k]}" data-p="${k}" ${st.page === k ? 'aria-current="page"' : ''}>${v}</a>`).join('');
  const sub = $('#sub'); sub.hidden = !inPr;
  sub.innerHTML = inPr ? PR.map(k => `<a href="#${HASHOF[k]}" data-p="${k}" ${st.page === k ? 'aria-current="page"' : ''}>${PAGES[k]}</a>`).join('') : '';
}
// color del tema: el de l'exercici que es veu (a Mix, el del tema de l'exercici; a Teoria, el del tipus triat)
function topic() {
  const p = st.page;
  const t = MATH.includes(p) ? p : p === 'mix' && cur.mix ? cur.mix.page : p === 'th' ? thPage() : '';
  if (t && t !== 'lim') document.body.dataset.topic = t; else delete document.body.dataset.topic;
}
function layout() {
  const exRun = st.page === 'ex' && EXM && !EXM.done, one = (st.page === 'ex' && !exRun) || st.page === 'home';
  const thp = st.page === 'th' || exRun;
  document.body.classList.toggle('thpage', thp);
  document.body.dataset.pg = st.page;
  document.body.classList.toggle('onecol', one);
  document.body.classList.toggle('noside', !st.side && !thp);
  document.body.classList.toggle('noth', !st.th && !thp);
}
function go(page) {
  st.page = page; if (PR.includes(page)) st.lastPr = page; save(); renderTabs(); layout();
  if (page === 'home') { $('#side').innerHTML = ''; $('#th').innerHTML = ''; topic(); renderHome(); return; }
  renderSide();
  if (page === 'th') { thChap = null; thJump = true; $('#th').innerHTML = ''; topic(); goSection(st.thSel); return; }
  if (page === 'ex') { $('#th').innerHTML = ''; topic(); renderExamAll(); return; }
  if (!cur[page]) newEx(page);
  renderEx(); renderTheory();
  if (page === 'own' && !cur.own) setTimeout(() => { const f = document.getElementById('of-f'); if (f) f.focus(); }, 60);
}
const refresh = () => { renderEx(); renderTheory(); };
const foldBtn = (w, lab) => `<button class="fold" data-toggle="${w}" title="Amaga aquesta columna (Alt+${w === 'th' ? 'T' : 'L'})" aria-label="${lab}">${w === 'th' ? '»' : '«'}</button>`;

/* ---------- pantalla d'entrada ---------- */
function renderHome() {
  const done = PR.reduce((a, p) => a + (st.stats[p] ? st.stats[p].ok + st.stats[p].help : 0), 0);
  const card = (href, cls, title, txt, extra = '') => `<a class="hcard ${cls}" href="${href}"><h3>${title}</h3><p>${txt}</p>${extra}</a>`;
  $('#ex').innerHTML = `<section class="home"><h2>Què vols fer?</h2><p class="lead">Tria una opció. Sempre pots canviar-la amb les pestanyes de dalt.</p><div class="hgrid">
    <div class="hcard hpr"><h3>Pràctica</h3><p>Exercicis generats a l'atzar, sempre diferents. Tries els tipus i el nivell, i els resols com a repte, omplint els buits de la resolució o amb el tutor pas a pas, amb la teoria al costat.</p>
      <div class="hchips">${PR.map(k => `<a href="#${HASHOF[k]}" data-p="${k}">${PAGES[k]}</a>`).join('')}</div>${done ? `<p class="hnote">Portes ${done} exercici${done === 1 ? '' : 's'} resolt${done === 1 ? '' : 's'}.</p>` : ''}</div>
    ${card('#propi', 'hown', 'El meu exercici', 'Escriu el teu propi límit, derivada, primitiva o integral definida i resol-lo amb la mateixa ajuda: pas a pas, pistes, correcció i teoria.')}
    ${card('#examen', 'hex', 'Examen', "Tries quants exercicis vols de cada nivell, els temes i, si vols, un temps límit. Sense pistes: només pots demanar el pas següent, i et resta punts. En lliurar-la, nota i correcció detallada.")}
    ${card('#teoria', 'hth', 'Teoria', "L'explicació de cada tipus d'exercici, amb una figura interactiva, la demostració pas a pas i un exemple resolt.")}
  </div></section>`;
}

/* ---------- barra lateral ---------- */
const tdot = id => { const s = st.tst[id]; if (!s || !s.n) return ''; const q = s.ok / s.n, c = q >= .8 ? 'g' : q >= .5 ? 'a' : 'r';
  return `<span class="pdot ${c}" title="${s.ok} de ${s.n} ${s.n === 1 ? 'resolt' : 'resolts'} sense ajuda"></span>`; };
const tstat = id => { const s = st.tst[id]; return s && s.n ? `<span class="tst" title="Resolts sense ajuda / resolts en total">${s.ok}/${s.n}</span>` : ''; };
const railBtn = (which, label) => `<button class="rail" data-toggle="${which}" title="Mostra: ${label}" aria-label="Mostra: ${label}"><span>${label}</span></button>`;
function renderSide() {
  const p = st.page, S = st.stats[p];
  if (p === 'home') { $('#side').innerHTML = ''; return; }
  if (p === 'th') { renderTheoryIndex(); return; }
  if (p === 'ex') { renderExamSide(); return; }
  if (p === 'own') { renderOwnSide(); return; }
  if (!st.side) { $('#side').innerHTML = railBtn('side', 'Tipus i nivell'); return; }
  let h = `<div class="phead"><h3>Dificultat</h3>${foldBtn('side', 'Amaga la columna de tipus')}</div><div class="seg" role="group">${[1, 2, 3].map(l => `<button data-lvl="${l}" aria-pressed="${st.lvl[p] === l}">${LV[l]}</button>`).join('')}</div>`;
  if (p === 'mix') {
    h += `<h3>Què hi entra</h3><div class="ty">${MATH.map(k => `<label class="tyi"><input type="checkbox" data-mix="${k}" ${st.mix.includes(k) ? 'checked' : ''}><span><b>${PAGES[k]}</b><small>${st.sel[k].length} de ${types(k).length} tipus (els marcats a la seva pàgina)</small></span></label>`).join('')}</div>`;
  } else {
    h += `<div class="phead"><h3>Tipus</h3><p class="all"><button data-all="1">Tots</button> · <button data-all="0">Cap</button></p></div><div class="ty">${types(p).map((t, i) => `<label class="tyi tyd"><input type="checkbox" data-ty="${t.id}" ${st.sel[p].includes(t.id) ? 'checked' : ''}><span><b><span>${p === 'cx' ? (i + 1) + '. ' : ''}${md(t.name)}${isPau(t) ? '' : ' ' + pauTag(t)}</span>${tdot(t.id)}</b><small>${md(t.desc.replace(/\.$/, ''))}</small></span></label>`).join('')}</div>`;
    if (p === 'cx') h += `<p class="note">Ordenats de menys a més difícil. El nivell canvia els paràmetres dins de cada tipus.</p>`;
  }
  const nd = S.ok + S.help;
  h += `<div class="stats2">${nd ? `<p><b>${nd}</b> ${nd === 1 ? 'exercici fet' : 'exercicis fets'} · <b>${S.ok}</b> sense ajuda${S.streak > 1 ? ` · ratxa <b>${S.streak}</b>` : ''}</p><p class="lg"><span class="pdot g"></span>ho domines <span class="pdot a"></span>gairebé <span class="pdot r"></span>cal repassar<button class="lnk" id="reset">Posa a zero</button></p>` : '<p class="lg">Quan resolguis exercicis, cada tipus tindrà un punt de color segons com et va.</p>'}</div>`;
  $('#side').innerHTML = h;
}
function maybeRegen() { const ex = cur[st.page]; const ok = ex && (st.page === 'mix' ? st.mix.includes(ex.page) && st.sel[ex.page].includes(ex.type.id) : st.sel[st.page].includes(ex.type.id)); if (!ok) { newEx(st.page); refresh(); } }
$('#side').addEventListener('change', e => {
  const p = st.page, t = e.target;
  if (t.dataset.ty) { const s = new Set(st.sel[p]); t.checked ? s.add(t.dataset.ty) : s.delete(t.dataset.ty); st.sel[p] = types(p).map(x => x.id).filter(id => s.has(id)); save(); renderSide(); maybeRegen(); }
  if (t.dataset.mix) { const s = new Set(st.mix); t.checked ? s.add(t.dataset.mix) : s.delete(t.dataset.mix); st.mix = MATH.filter(k => s.has(k)); save(); renderSide(); maybeRegen(); }
});
$('#side').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const p = st.page;
  if (b.dataset.all !== undefined) { st.sel[p] = b.dataset.all === '1' ? types(p).map(t => t.id) : []; save(); renderSide(); maybeRegen(); }
  if (b.dataset.lvl) { st.lvl[p] = +b.dataset.lvl; save(); renderSide(); newEx(p); refresh(); }
  if (b.id === 'reset') { st.stats[p] = { ok: 0, help: 0, streak: 0 }; (p === 'mix' ? G.TYPES : types(p)).forEach(t => delete st.tst[t.id]); save(); renderSide(); }
  if (p === 'ex' && EXM && !EXM.done) {
    if (b.dataset.eg !== undefined) { saveCur(); EXM.i = +b.dataset.eg; renderExamAll(); }
    if (b.dataset.efin) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Segur? Lliura-ho'; return; } finishExam(); }
    if (b.dataset.eabort) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Segur? Es perdran les respostes'; return; } clearInterval(timerId); EXM = null; renderExamAll(); }
  }
  if (b.dataset.thsel) { st.thSel = b.dataset.thsel; save(); topic(); goSection(st.thSel); return; }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-toggle]'); if (!b) return;
  const w = b.dataset.toggle; st[w] = !st[w]; save(); layout();
  if (w === 'side') renderSide(); else renderTheory();
});

/* ---------- teclat de botons ---------- */
const KEYS = [
  [['\\frac{□}{□}', '\\frac{#0}{#?}', 'Fracció'], ['x^{□}', '#@^{#?}', 'Exponent (superíndex)'], ['x^2', '#@^{2}', 'Al quadrat'], ['x_{□}', '#@_{#?}', 'Subíndex'], ['\\sqrt{□}', '\\sqrt{#0}', 'Arrel quadrada'], ['\\sqrt[3]{□}', '\\sqrt[3]{#0}', 'Arrel cúbica'], ['\\sqrt[n]{□}', '\\sqrt[#?]{#0}', 'Arrel n-èsima'], ['(□)', '\\left(#0\\right)', 'Parèntesis'], ['|□|', '\\left|#0\\right|', 'Valor absolut'], ['e^{□}', 'e^{#0}', 'Exponencial']],
  [['\\sin', '\\sin\\left(#0\\right)', 'Sinus'], ['\\cos', '\\cos\\left(#0\\right)', 'Cosinus'], ['\\tan', '\\tan\\left(#0\\right)', 'Tangent'], ['\\arcsin', '\\arcsin\\left(#0\\right)', 'Arcsinus'], ['\\arctan', '\\arctan\\left(#0\\right)', 'Arctangent'], ['\\ln', '\\ln\\left(#0\\right)', 'Logaritme neperià'], ['\\log_{□}', '\\log_{#?}\\left(#?\\right)', 'Logaritme en base a'], ['\\cdot', '\\cdot', 'Producte']],
  [['x', 'x'], ['y', 'y'], ['u', 'u'], ['e', 'e', 'Nombre e'], ['\\pi', '\\pi', 'Pi'], ['i', 'i', 'Unitat imaginària'], ['\\infty', '\\infty', 'Infinit'], ['\\nexists', '\\nexists', 'No existeix'], ['\\leftarrow', '@left', 'Esquerra'], ['\\rightarrow', '@right', 'Dreta'], ['\\text{⌫}', '@del', 'Esborra un caràcter'], ['\\text{buida}', '@clear', 'Esborra-ho tot']]
];
let keyHTML = null;
function keypad() {
  if (!st.kp) return '';
  if (!keyHTML) keyHTML = KEYS.map(r => `<div class="kr">${r.map(([l, c, t]) => `<button type="button" class="key" data-c="${esc(c)}" title="${t || l}" tabindex="-1">${texHTML(l.replace(/□/g, '\\square'), false)}</button>`).join('')}</div>`).join('');
  return `<div class="kp">${keyHTML}</div>`;
}
function answerBox(key, spec, bare) {
  if (spec.t === 'choice') return `<div class="opts" data-k="${key}">${spec.o.map((o, i) => `<button class="opt" data-i="${i}">${md(o)}</button>`).join('')}</div><p class="fb" id="fb-${key}" aria-live="polite"></p>`;
  return `<div class="ans" data-k="${key}"><div class="mfrow"><math-field id="mf-${key}" class="mf" default-mode="math" smart-fence math-virtual-keyboard-policy="manual"></math-field>${kbtns()}<button class="btn" data-check="${key}">Comprova</button></div>${bare ? '' : keypad() + (showHelp ? helpBox(false) : '')}</div><p class="fb" id="fb-${key}" aria-live="polite"></p>`;
}
function kbtns() { return `<button class="kbt" data-kp="1" title="${st.kp ? 'Amaga' : 'Mostra'} el teclat de botons" aria-pressed="${st.kp}">⌨</button><button class="kbt" data-hlp="1" title="Com s'escriu?" aria-label="Com s'escriu?" aria-pressed="${showHelp}">?</button>`; }
let lastMF = null;
document.addEventListener('focusin', e => { const m = e.composedPath().find(n => n.tagName === 'MATH-FIELD'); if (m) lastMF = m; }, true);
document.addEventListener('pointerdown', e => { const m = e.target.closest && e.target.closest('math-field'); if (m) lastMF = m; }, true);
document.addEventListener('mousedown', e => { if (e.target.closest('.key')) e.preventDefault(); });
document.addEventListener('click', e => {
  const k = e.target.closest('.key'); if (!k) return;
  const mf = (lastMF && document.contains(lastMF)) ? lastMF : (k.closest('.ans') || k.closest('.card') || document).querySelector('.ans math-field'); if (!mf) return;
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
const revealTex = a => a.t === 'choice' ? a.o[a.ok] : a.r == null ? '<i>no es pot mostrar la primitiva simbòlicament; comprova-la derivant</i>' : `$${a.r}$`;
const HELP = `<p class="helpx"><b>Com s'escriu.</b> <kbd>/</kbd> fracció · <kbd>^</kbd> exponent · <kbd>_</kbd> subíndex · <kbd>sqrt</kbd> arrel · <kbd>pi</kbd>, <kbd>sin</kbd>, <kbd>ln</kbd>, <kbd>infty</kbd>… o fes servir els botons. <kbd>Tab</kbd> o les fletxes passen d'una casella a l'altra. Es treballa en radians, i s'accepta qualsevol expressió equivalent (es comprova numèricament).</p>`;
const KEYS_LINE = `<span class="keys"><b>Dreceres.</b> <kbd>Enter</kbd> comprova · <kbd>Alt</kbd>+<kbd>N</kbd> nou exercici · <kbd>Alt</kbd>+<kbd>P</kbd> canvia de mode (repte → omple els buits → tutor) · <kbd>Alt</kbd>+<kbd>T</kbd> teoria · <kbd>Alt</kbd>+<kbd>L</kbd> llista de tipus</span>`;
let showHelp = false, uidN = 0;
// pistes graduades: primer les del generador (o una de genèrica), i al final la «forma» de la resposta amb els nombres amagats
function skel(a) {
  if (!a || a.t === 'choice' || a.r == null) return null;
  const t = String(a.r), sk = t.replace(/\d+(?:\.\d+)?/g, '\\square');
  return sk === t || /^\s*-?\\square\s*$/.test(sk) ? null : sk;
}
function hintsFor(s) {
  const H = (s.h || []).map(x => ['Pista', x]);
  if (!H.length) H.push(['Pista', s.a.t === 'choice' ? 'Descarta primer les opcions que segur que no hi encaixen.' : "Rellegeix què demana aquest pas i pensa-ho en un paper; la idea clau és a la teoria del costat."]);
  const sk = skel(s.a); if (sk) H.push(['Forma de la resposta', `Ha de quedar així, on cada $\\square$ és un nombre: $${sk}$`]);
  return H;
}
const started = r => r.i > 0 || r.shown > 0 || r.done || r.tries > 0 || Object.keys(r.hint).length > 0 || Object.keys(r.okk || {}).length > 0 || Object.keys(r.rev).length > 0;
const restartBtn = r => started(r) ? '<button class="lnk2" data-act="restart" title="Esborra el que has fet i torna a començar aquest exercici">↺ Torna a començar</button>' : '';
const helpBox = exam => HELP.replace('</p>', `<br>${exam ? '<span class="keys"><b>Dreceres.</b> <kbd>Enter</kbd> desa i passa al següent exercici.</span>' : KEYS_LINE}</p>`);
const askTxt = ex => { const a = (ex.ask || ASK[ex.page]).replace(/:\s*$/, ''); return /[?]\s*$/.test(a) ? a : a + ':'; };
function renderEx() {
  const ex = cur[st.page], P = $('#ex');
  answerCbs = [];
  topic();
  if (!ex) { P.innerHTML = st.page === 'own' ? `<div class="empty"><b>Proposa el teu exercici</b><br>Tria a l'esquerra si és un límit, una derivada, una primitiva o una integral definida, escriu la funció i prem «Crea l'exercici». El resoldràs igual que els aleatoris: com a repte, omplint els buits o amb el tutor, amb la teoria al costat.</div>` : `<div class="empty">Marca almenys un tipus d'exercici${st.side ? ' a l\'esquerra' : ' (obre la columna «Tipus»)'}.</div>`; return; }
  const r = ex.run; r.vals = r.vals || {}; r.okk = r.okk || {};
  if (P.dataset.exid === String(ex.uid)) P.querySelectorAll('math-field').forEach(m => { if (m.id) r.vals[m.id] = m.value; });
  let body = '';
  const S = allSteps(ex);
  if (st.mode === 'directe') {
    const miss = r.miss || 0, streak = (st.stats[st.page] || {}).streak || 0;
    const dots = [0, 1].map(j => `<span class="dot${j < miss ? ' x' : r.done && !r.failed && j === miss ? ' v' : ''}"></span>`).join('');
    body = `<div class="rhead"><p class="pr">${md(finPrompt(ex))}</p><span class="rmeta" title="Tens dos intents. Les respostes que no s'entenen o que només són «gairebé» no en gasten cap."><span class="dots">${dots}</span>${r.done ? '' : `${2 - miss} ${2 - miss === 1 ? 'intent' : 'intents'}`}${streak ? ` · ratxa <b>${streak}</b>` : ''}</span></div>${r.done ? doneBanner(ex) : answerBox('d', ex.ans)}
      ${r.done ? `<div class="tools">${r.failed ? `<button class="lnk2" data-act="totutor">Fes-lo amb el tutor</button>` : ''}${restartBtn(r)}</div>${solBox(ex)}` : (restartBtn(r) ? `<div class="tools">${restartBtn(r)}</div>` : '')}`;
  } else if (st.mode === 'buits') {
    const okk = r.okk || {}, nOk = S.filter((_, k) => okk[k] || r.rev[k]).length;
    body = `<p class="note bn">Aquesta és la resolució amb forats. Omple'ls en l'ordre que vulguis: cada forat es corregeix sol.</p><ol class="sheet">${S.map((s, k) => {
      const ok = okk[k] || r.rev[k], H = hintsFor(s), nh = Math.min(r.hint[k] || 0, H.length);
      return `<li class="ln${ok ? ' ok' : ''}${s.final ? ' fin' : ''}"><div class="lq">${s.final ? '<b>Resultat.</b> ' : ''}${md(s.p)}</div>${ok ? `<p class="got ${r.rev[k] ? 'rev' : ''}">${r.rev[k] ? 'Mostrat' : '✓'}: ${md(revealTex(s.a))}</p>` : `${answerBox('s' + k, s.a, true)}${H.slice(0, nh).map(([t, x]) => `<p class="hint"><b>${t}.</b> ${md(x)}</p>`).join('')}<div class="lt">${nh < H.length ? `<button class="lnk2" data-act="hint" data-k="${k}">${nh === 0 ? 'Pista' : H[nh][0] === 'Pista' ? 'Una altra pista' : 'Forma de la resposta'}</button>` : ''}<button class="lnk2" data-act="reveal" data-k="${k}">Mostra-ho</button></div>`}</li>`;
    }).join('')}</ol>${r.done ? '' : `<div class="sheetkp">${keypad()}${showHelp ? helpBox(false) : ''}</div>`}<p class="sprog">${nOk} de ${S.length} forats omplerts</p>${r.done ? (r.helped ? '' : doneBanner(ex)) + solBox(ex) : ''}${restartBtn(r) ? `<div class="tools">${restartBtn(r)}</div>` : ''}`;
  } else {
    const bar = `<div class="tbar" aria-hidden="true">${S.map((_, k) => `<span class="${k < r.i || r.done ? (r.rev[k] ? 'rv' : 'ok') : k === r.i ? 'cur' : ''}"></span>`).join('')}</div>`;
    body = bar + S.map((s, k) => {
      if (k > r.i) return '';
      const lab = s.final ? 'Resultat' : `Pas ${k + 1} de ${S.length - 1}`;
      if (k < r.i) return `<div class="step done"><p class="h">${lab}<button class="lnk back" data-act="back" data-k="${k}" title="Torna a fer el procés des d'aquest pas">↺ torna aquí</button></p><p>${md(s.p)}</p><p class="got ${r.rev[k] ? 'rev' : ''}">${r.rev[k] ? 'Mostrat' : '✓'}: ${md(revealTex(s.a))}</p></div>`;
      const H = hintsFor(s), nh = Math.min(r.hint[k] || 0, H.length);
      return `<div class="step cur"><p class="h">${lab}</p><p>${md(s.p)}</p>${answerBox('s' + k, s.a)}${H.slice(0, nh).map(([t, x], j) => `<p class="hint h${j === H.length - 1 && t !== 'Pista' ? 'f' : ''}"><b>${t}${t === 'Pista' && H.filter(h => h[0] === 'Pista').length > 1 ? ' ' + (j + 1) : ''}.</b> ${md(x)}</p>`).join('')}
        <div class="tools">${nh < H.length ? `<button class="lnk2" data-act="hint" data-k="${k}">${nh === 0 ? 'Pista' : H[nh][0] === 'Pista' ? 'Una altra pista' : 'Forma de la resposta'} <small>(${nh + 1} de ${H.length})</small></button>` : ''}<button class="lnk2" data-act="reveal" data-k="${k}">${s.final ? (r.conf ? 'Segur? Mostra el resultat' : 'Mostra el resultat') : 'Mostra aquest pas'}</button>${restartBtn(r)}</div></div>`;
    }).join('') + (r.done ? (r.helped ? '' : doneBanner(ex)) + `<div class="tools">${restartBtn(r)}</div>` + solBox(ex) : '');
  }
  const fresh = P.dataset.exid !== String(ex.uid || (ex.uid = ++uidN)); P.dataset.exid = ex.uid;
  P.innerHTML = `<div class="card topic${fresh ? ' fade' : ''}"><header><div class="mrow"><p class="meta">${PAGES[ex.page]} · ${md(ex.type.name)}${ex.lvl ? ' · ' + LV[ex.lvl] : ''}</p><button class="btn ${r.done ? '' : 'ghost'}" id="nou2">${ex.own ? 'Proposa\'n un altre' : 'Nou exercici →'}</button></div><p class="ask">${md(askTxt(ex))}</p><div class="stmt">${texHTML(ex.q, true)}</div>
    <div class="hrow">${modeCards()}</div></header>
    <div class="body">${body}</div></div>`;
  P.querySelectorAll('math-field').forEach(mf => {
    mf.mathVirtualKeyboardPolicy = 'manual'; if (r.vals[mf.id]) mf.value = r.vals[mf.id];
    mf.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); submit(mf.id.slice(3)); } }, { capture: true });
    mf.addEventListener('input', fireAnswer);
  });
  const f = P.querySelector('.step.cur math-field, .ans math-field');
  if (f && (st.focusNext || (document.activeElement && P.contains(document.activeElement)))) setTimeout(() => f.focus(), 30);
  st.focusNext = false;
}
const MODES = [
  ['directe', 'Repte', 'Només el resultat, dos intents', '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>'],
  ['buits', 'Omple els buits', 'Tota la resolució, amb forats', '<rect x="3.5" y="5" width="7" height="5" rx="1.2" stroke-dasharray="2 1.6"/><rect x="13.5" y="5" width="7" height="5" rx="1.2"/><rect x="3.5" y="14" width="17" height="5" rx="1.2" stroke-dasharray="2 1.6"/>'],
  ['pas', 'Tutor', 'Un pas cada vegada, amb pistes', '<path d="M4 6.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H9l-3 2.5v-2.5a2 2 0 0 1-2-2z"/><path d="M18 9.5h.5a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2v2.5l-3-2.5h-4a2 2 0 0 1-2-1.6"/>']];
const modeCards = () => `<div class="modes" role="group" aria-label="Manera de resoldre">${MODES.map(([id, t, d, ic]) => `<button class="mc" data-mode="${id}" aria-pressed="${st.mode === id}" title="${d}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div>`;
function solBox(ex) { return `<div class="sol"><h3>Resolució</h3>${md(ex.sol)}</div>`; }
const nrm = t => String(t).replace(/\\left|\\right|\\[,;!]|\s|[{}]/g, '').replace(/\\dfrac/g, '\\frac');
function doneBanner(ex) {
  const r = ex.run, ref = md(revealTex(ex.ans));
  if (r.failed) return `<div class="fb no still"><span class="ic">✗</span><span class="tx"><b>Aquesta vegada no.</b> La resposta era ${ref}<span class="you">Mira la resolució i torna-ho a provar amb un altre exercici, o fes aquest amb el tutor.</span></span></div>`;
  if (r.helped) return `<div class="fb rev"><span class="ic">i</span><span class="tx"><b>Resposta:</b> ${ref}</span></div>`;
  return `<div class="fb ok"><span class="ic">✓</span><span class="tx"><b>Correcte!</b>${r.user ? ` La teva resposta: ${texHTML(r.user, false)}` : ''}${r.user && ex.ans.r && nrm(r.user) !== nrm(ex.ans.r) ? `<span class="you">Forma de referència: ${ref}</span>` : ''}${r.noC ? `<span class="you">Recorda: en una primitiva escriu sempre la constant, ${texHTML('+C', false)} (a la PAU es valora).</span>` : ''}</span></div>`;
}
function feedback(key, res, val) {
  const fb = document.getElementById('fb-' + key); if (!fb) return;
  const cls = res.ok ? 'ok' : res.hint ? 'almost' : 'no';
  fb.className = 'fb'; void fb.offsetWidth; fb.className = 'fb ' + cls;   // reinicia l'animació
  const head = res.ok ? 'Correcte!' : res.err ? 'No ho entenc.' : res.hint ? 'Gairebé.' : 'No és correcte.';
  let msg = res.ok ? '' : res.err || (res.hint ? res.hint.replace(/^Gairebé:\s*/, '') : 'Torna-ho a provar o demana una pista.');
  fb.innerHTML = `<span class="ic">${res.ok ? '✓' : res.hint ? '!' : '✗'}</span><span class="tx"><b>${head}</b>${md(msg)}${val && !res.err && !res.ok ? `<span class="you">Has escrit: ${texHTML(val, false)}</span>` : ''}</span>`;
  const mf = document.getElementById('mf-' + key); if (mf) { mf.classList.remove('good', 'bad'); mf.classList.add(res.ok ? 'good' : 'bad'); }
}
function finish(ex) {
  const r = ex.run; if (r.done) return; r.done = true;
  if (st.th) setTimeout(renderTheory, 0);   // ara la figura ja pot ensenyar els valors
  if (r.counted) return; r.counted = true;
  const S = st.stats[st.page], T = ex.own ? { ok: 0, n: 0 } : (st.tst[ex.type.id] || (st.tst[ex.type.id] = { ok: 0, n: 0 }));
  T.n++;
  if (r.helped) { S.help++; S.streak = 0; } else { S.ok++; S.streak++; T.ok++; }
  save(); renderSide();
}
function submit(key) {
  const ex = cur[st.page]; if (!ex || ex.run.done) return;
  const mf = document.getElementById('mf-' + key); if (!mf) return;
  const val = mf.getValue('latex-expanded') || mf.value;
  if (key === 'd') {
    const res = K.check(ex.ans, val); ex.run.tries++;
    feedback('d', res, val);
    if (res.ok) { ex.run.user = val; ex.run.noC = ex.ans.t === 'anti' && !/C/.test(val); finish(ex); setTimeout(renderEx, 600); }
    else if (!res.err && !res.hint) {
      ex.run.miss = (ex.run.miss || 0) + 1;
      if (ex.run.miss >= 2) { ex.run.failed = true; ex.run.helped = true; finish(ex); setTimeout(renderEx, 900); }
      else { const d = document.querySelector('.rmeta'); if (d) d.outerHTML = `<span class="rmeta"><span class="dots"><span class="dot x"></span><span class="dot"></span></span>Et queda 1 intent</span>`; }
    }
    return;
  }
  const n = +key.slice(1), s = allSteps(ex)[n], res = K.check(s.a, val);
  feedback(key, res, val);
  if (res.ok) { if (s.final) { ex.run.user = val; ex.run.noC = s.a.t === 'anti' && !/C/.test(val); } setTimeout(() => stepOk(ex, n), 500); }
}
function buitOk(ex, n) {
  const r = ex.run; r.okk[n] = true;
  const S = allSteps(ex); if (S.every((_, k) => r.okk[k] || r.rev[k])) finish(ex);
  // conserva el que s'ha escrit als altres forats
  document.querySelectorAll('#ex .sheet math-field').forEach(m => { r.vals[m.id] = m.value; });
  st.focusNext = true; renderEx();
}
function stepOk(ex, n) { if (st.mode === 'buits') return buitOk(ex, n); const r = ex.run; r.i = n + 1; r.conf = false; if (r.i >= allSteps(ex).length) finish(ex); st.focusNext = true; renderEx(); }
$('#ex').addEventListener('click', e => {
  if (st.page === 'th') return;
  const ex = cur[st.page]; const t = e.target.closest('button'); if (!t || !ex) return;
  if (t.dataset.check) { submit(t.dataset.check); return; }
  if (t.dataset.kp) { st.kp = !st.kp; save(); renderEx(); return; }
  if (t.dataset.hlp) { showHelp = !showHelp; renderEx(); return; }
  if (t.dataset.mode) { st.mode = t.dataset.mode; save(); renderEx(); return; }
  if (t.id === 'nou2') { if (st.page === 'own') { const f = document.getElementById('of-f'); if (!st.side) { st.side = true; save(); layout(); renderSide(); } setTimeout(() => { const g = document.getElementById('of-f'); if (g) g.focus(); }, 30); return; } newEx(st.page); refresh(); return; }
  if (t.classList.contains('opt')) {
    const box = t.closest('.opts'), k = box.dataset.k, i = +t.dataset.i, a = allSteps(ex)[+k.slice(1)].a;
    if (i === a.ok) { t.classList.add('yes'); feedback(k, { ok: true }); setTimeout(() => stepOk(ex, +k.slice(1)), 380); }
    else { t.classList.add('no'); feedback(k, { ok: false, err: a.w[i] || 'No és aquesta. Pensa-hi una mica més.' }); }
    return;
  }
  const act = t.dataset.act, r = ex.run;
  if (act === 'totutor') { st.mode = 'pas'; save(); Object.assign(r, { i: 0, hint: {}, rev: {}, done: false, conf: false, failed: false }); renderEx(); renderTheory(); return; }
  if (act === 'sol') { r.helped = true; finish(ex); renderEx(); }
  if (act === 'next') { r.shown = (r.shown || 0) + 1; r.helped = true; renderEx(); return; }
  if (act === 'restart') { $('#ex').querySelectorAll('math-field').forEach(m => { m.value = ''; }); const was = r.done; Object.assign(r, { i: 0, hint: {}, rev: {}, shown: 0, done: false, conf: false, tries: 0, miss: 0, okk: {}, vals: {}, failed: false, user: null }); st.focusNext = true; renderEx(); if (was) renderTheory(); return; }
  if (act === 'back') { $('#ex').querySelectorAll('math-field').forEach(m => { m.value = ''; }); const k = +t.dataset.k, was = r.done; r.i = k; for (const o of [r.rev, r.hint]) for (const j in o) if (+j >= k) delete o[j]; r.done = false; r.conf = false; st.focusNext = true; renderEx(); if (was) renderTheory(); return; }
  if (act === 'hint') { const k = +t.dataset.k; r.hint[k] = (r.hint[k] || 0) + 1; renderEx(); }
  if (act === 'reveal') { const k = +t.dataset.k, S = allSteps(ex); if (st.mode === 'buits') { r.rev[k] = true; r.helped = true; buitOk(ex, k); return; } if (S[k].final && !r.conf) { r.conf = true; renderEx(); return; } r.rev[k] = true; r.helped = true; stepOk(ex, k); }
});

/* ---------- teoria (columna i pàgina) ---------- */
function theoryBlock(box, T, viz, ctx) {
  const th = G.THEORY[T.id] || { idea: '', dem: [] };
  let demI = 1;
  const pm = (G.PRIMER || {})[T.page];
  box.insertAdjacentHTML('beforeend', `${pm ? `<details class="primer" ${st.prOpen && st.prOpen[T.page] ? 'open' : ''} data-pm="${T.page}"><summary>${pm.title}</summary><div class="pmb">${md(pm.body)}</div></details>` : ''}<div class="idea">${md(th.idea)}</div><div class="figbox"></div>
    ${th.dem.length ? `<section class="dem"><h3>Demostració pas a pas</h3><ol></ol><div class="tools"><button data-d="n">Següent pas</button><button data-d="a">Mostra-ho tot</button><button data-d="r">Torna a començar</button></div></section>` : ''}`);
  const pd = box.querySelector('details.primer'); if (pd) pd.addEventListener('toggle', () => { st.prOpen = st.prOpen || {}; st.prOpen[pd.dataset.pm] = pd.open; save(); });
  const ol = box.querySelector('.dem ol');
  const draw = () => { if (!ol) return; ol.innerHTML = th.dem.slice(0, demI).map((d, i) => `<li class="${i === demI - 1 ? 'new' : ''}">${md(d)}</li>`).join(''); box.querySelector('[data-d=n]').disabled = demI >= th.dem.length; };
  draw();
  box.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => { const d = b.dataset.d; demI = d === 'n' ? Math.min(th.dem.length, demI + 1) : d === 'a' ? th.dem.length : 1; draw(); }));
  G.FIG.render(box.querySelector('.figbox'), viz, ctx);
}
function renderTheory() {
  const B = $('#th');
  if (st.page === 'th' || st.page === 'home') { B.innerHTML = ''; return; }
  if (!st.th) { B.innerHTML = railBtn('th', 'Teoria'); return; }
  const ex = cur[st.page];
  if (!ex) { B.innerHTML = `<div class="phead"><h2>${st.page === 'own' ? 'Què en faré' : 'Teoria'}</h2>${foldBtn('th', 'Amaga la teoria')}</div>` + (st.page === 'own' ? md(OGUIDE) : ''); return; }
  B.innerHTML = `<div class="phead"><h2>${md(ex.type.name)}</h2>${foldBtn('th', 'Amaga la teoria')}</div>`;
  theoryBlock(B, ex.type, ex.viz, { hide: !ex.run.done, answer: () => { const mf = $('#mf-d'); return mf ? mf.value : ''; }, onAnswer: f => answerCbs.push(f) });
  B.insertAdjacentHTML('beforeend', `<p class="more"><a href="#teoria" data-goth="${ex.type.id}">Obre-ho a la pàgina de teoria →</a></p>`);
}
document.addEventListener('click', e => { const a = e.target.closest('[data-goth]'); if (!a) return; e.preventDefault(); st.thSel = a.dataset.goth; save(); history.replaceState(null, '', '#teoria'); go('th'); });
// pàgina Teoria: un capítol per tema. st.thSel és 'ch-<tema>' (introducció) o l'id d'un tipus.
const thPage = () => String(st.thSel).startsWith('ch-') ? st.thSel.slice(3) : (typeById(st.thSel) || { page: 'lim' }).page;
const secId = id => 's-' + id;
function renderTheoryIndex() {
  const cp = thPage();
  $('#side').innerHTML = `<div class="phead"><h3>Capítols</h3></div>` + MATH.map(p => `<div class="chx${p === cp ? ' open' : ''}" style="--mat:var(--c-${p})"><button class="chh" data-thsel="ch-${p}"><span class="chn">${G.CH[p].n}</span>${G.CH[p].title}${p === 'cx' ? ' <span class="tag tu" title="No entra a la PAU">Univ.</span>' : ''}</button>
    ${p === cp ? `<div class="ix"><button data-thsel="ch-${p}" aria-current="${st.thSel === 'ch-' + p}"><span>Conceptes i teoremes</span></button>${types(p).map((t, i) => `<button data-thsel="${t.id}" aria-current="${st.thSel === t.id}"><span>${p === 'cx' ? (i + 1) + '. ' : ''}${md(t.name)} ${pauTag(t)}</span>${tstat(t.id)}</button>`).join('')}</div>` : ''}</div>`).join('');
}
const shuf = a => { const b = a.map((x, i) => [x, i]); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
function quizHTML(list, key) {
  if (!list || !list.length) return '';
  return `<section class="qzs"><h4>Comprova-ho</h4>${list.map((q, n) => `<div class="qz" data-qk="${key}:${n}"><p class="qq">${md(q.q)}</p><div class="qopts">${shuf(q.o).map(([o, i]) => `<button data-qo="${i}">${md(o)}</button>`).join('')}</div><p class="qfb"></p></div>`).join('')}</section>`;
}
let thObs = null, thChap = null;
function renderTheoryPage() {
  const p = thPage(), C = G.CH[p], P = $('#ex'), list = types(p), k = MATH.indexOf(p);
  if (thChap !== p) {
    thChap = p;
    P.innerHTML = `<article class="tpage chap"><p class="meta">Capítol ${C.n} de ${MATH.length}</p><h2>${C.title}</h2>${p === 'cx' ? '<p class="pnote"><span class="tag tu">Univ.</span> Tot aquest capítol és de nivell universitari: no entra a la PAU.</p>' : `<p class="pnote">Les etiquetes indiquen què entra a la PAU: <span class="tag tb">Batx.</span> temari de batxillerat, <span class="tag tu">Univ.</span> ampliació universitària.</p>`}<p class="lead">${md(C.lead)}</p>
      <section class="tsec" id="${secId('ch-' + p)}"><div class="sh"><h3>Conceptes i teoremes</h3></div>
        <div class="txt">${md(C.intro)}</div><div class="figbox"></div>
        <aside class="conn"><span class="bt">Connexions</span>${md(C.conn)}</aside><aside class="hist"><span class="bt">Una mica d'història</span>${md(C.hist)}</aside>
        ${quizHTML(C.quiz, 'ch-' + p)}</section>
      ${list.map((T, i) => `<section class="tsec" id="${secId(T.id)}" data-ty="${T.id}"><div class="sh"><h3>${p === 'cx' ? (i + 1) + '. ' : ''}${md(T.name)} ${pauTag(T)}</h3><button class="btn ghost" data-prac="${T.id}">Practica aquest tipus →</button></div><p class="lead2">${md(T.desc)}</p><div class="tsb"><p class="cap">Carregant…</p></div></section>`).join('')}
      <nav class="pn">${k > 0 ? `<button data-thsel2="ch-${MATH[k - 1]}">← ${G.CH[MATH[k - 1]].title}</button>` : '<span></span>'}${k < MATH.length - 1 ? `<button data-thsel2="ch-${MATH[k + 1]}">${G.CH[MATH[k + 1]].title} →</button>` : '<span></span>'}</nav></article>`;
    G.FIG.chapter(P.querySelector(`#${secId('ch-' + p)} .figbox`), p);
    if (thObs) thObs.disconnect();
    thObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { thObs.unobserve(e.target); fillSection(e.target); } }), { rootMargin: '500px 0px' });
    P.querySelectorAll('.tsec[data-ty]').forEach(s => thObs.observe(s));
  }
}
function fillSection(sec) {
  if (sec.dataset.f) return; sec.dataset.f = 1;
  const T = typeById(sec.dataset.ty), tb = sec.querySelector('.tsb'), th = G.THEORY[T.id] || { idea: '', dem: [] };
  const exs = [1, 2, 3].map(l => makeEx(T, l));
  tb.innerHTML = `<div class="idea">${md(th.idea)}</div><div class="figbox"></div>
    ${th.dem.length ? `<details class="deep"><summary>Aprofundeix: demostració pas a pas</summary><div class="dpb"><ol class="dsteps">${th.dem.map(d => `<li>${md(d)}</li>`).join('')}</ol></div></details>` : ''}
    <section class="wexs"><div class="phead"><h4>Exemples resolts</h4><button class="lnk" data-regen="${T.id}">Genera'n uns altres</button></div><div class="wexl">${exHTML(exs)}</div></section>
    ${(G.ERR[T.id] || []).length ? `<section class="errs"><h4>Errors típics</h4><ul>${G.ERR[T.id].map(e => `<li>${md(e)}</li>`).join('')}</ul></section>` : ''}
    ${quizHTML(G.QZ[T.id], T.id)}`;
  G.FIG.render(tb.querySelector('.figbox'), exs[0].viz, { answer: () => '', onAnswer: () => {}, noAnswer: true });
}
function exHTML(exs) {
  return exs.map((ex, i) => `<details class="wex" ${i === 0 ? 'open' : ''}><summary><span class="lv lv${ex.lvl}">${LV[ex.lvl]}</span>${ex.ask ? md(ex.ask) + ' ' : ''}${texHTML(ex.q, false)}</summary>
    <ol class="wsteps">${ex.steps.map(s => `<li>${md(s.p)} <span class="got">→ ${md(revealTex(s.a))}</span></li>`).join('')}</ol><div class="sol">${md(ex.sol)}</div></details>`).join('');
}
function goSection(id) {
  const p = thPage(); renderTheoryIndex(); renderTheoryPage();
  const el = document.getElementById(secId(id));
  // omple ara les seccions anteriors perquè la posició no es mogui en carregar-les
  if (el) for (const s of document.querySelectorAll('.tsec[data-ty]')) { if (s.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING) break; if (!s.dataset.f) { thObs && thObs.unobserve(s); fillSection(s); } }
  if (el) setTimeout(() => el.scrollIntoView({ behavior: thJump ? 'auto' : 'smooth', block: 'start' }), 30);
  thJump = false;
}
let thJump = true;
// en desplaçar-se, l'índex marca la secció que es llegeix
addEventListener('scroll', () => {
  if (st.page !== 'th') return;
  const secs = [...document.querySelectorAll('.tsec')]; let curS = null;
  for (const s of secs) if (s.getBoundingClientRect().top < 140) curS = s;
  if (!curS) return;
  const id = curS.id.slice(2);
  if (id !== st.thSel) { st.thSel = id; document.querySelectorAll('#side .ix [data-thsel]').forEach(b => b.setAttribute('aria-current', b.dataset.thsel === id)); }
}, { passive: true });
$('#ex').addEventListener('click', e => {
  if (st.page !== 'th') return;
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.qo !== undefined) {
    const q = b.closest('.qz'), [key, n] = q.dataset.qk.split(':'), item = (key.startsWith('ch-') ? G.CH[key.slice(3)].quiz : G.QZ[key])[+n];
    const ok = +b.dataset.qo === 0, fb = q.querySelector('.qfb');
    b.classList.add(ok ? 'yes' : 'no');
    if (ok) q.querySelectorAll('[data-qo]').forEach(x => x.disabled = true);
    fb.className = 'qfb ' + (ok ? 'ok' : 'no'); fb.innerHTML = ok ? `<b>Correcte.</b> ${md(item.w)}` : '<b>No és aquesta.</b> Torna-ho a provar.';
    return;
  }
  if (b.dataset.regen) { const T = typeById(b.dataset.regen), sec = b.closest('.tsec'); sec.querySelector('.wexl').innerHTML = exHTML([1, 2, 3].map(l => makeEx(T, l))); return; }
  if (b.dataset.thsel2) { st.thSel = b.dataset.thsel2; save(); topic(); thJump = true; goSection(st.thSel); }
  if (b.dataset.prac) {
    const T = typeById(b.dataset.prac);
    if (!st.sel[T.page].includes(T.id)) st.sel[T.page] = types(T.page).map(t => t.id).filter(id => id === T.id || st.sel[T.page].includes(id));
    cur[T.page] = makeEx(T, st.lvl[T.page]); history.replaceState(null, '', '#' + HASHOF[T.page]); go(T.page);
  }
});


/* ---------- el meu exercici ---------- */
const OK = { lim: 'Límit', der: 'Derivada', prim: 'Primitiva', def: 'Integral definida' };
const OEX = [
  { kind: 'lim', f: '\\frac{\\sin(3x)}{x}', a: '0', label: '\\lim_{x\\to0}\\frac{\\sin 3x}{x}' },
  { kind: 'lim', f: '\\left(1+\\frac{2}{x}\\right)^{x}', a: '\\infty', label: '\\lim_{x\\to\\infty}\\left(1+\\frac{2}{x}\\right)^{x}' },
  { kind: 'der', f: 'x^2e^{\\sin x}', label: '\\left(x^2e^{\\sin x}\\right)\'' },
  { kind: 'prim', f: 'x\\cos x', label: '\\int x\\cos x\\,dx' },
  { kind: 'def', f: '\\frac{1}{x^2+1}', a: '-\\infty', b: '\\infty', label: '\\int_{-\\infty}^{\\infty}\\frac{dx}{x^2+1}' }];
const OGUIDE = `<ul class="oguide">
  <li><b>Límit:</b> detecto la forma ($\\frac00$, $\\frac\\infty\\infty$, $\\frac k0$, $\\infty-\\infty$, $0\\cdot\\infty$, $1^\\infty$) i et proposo la tècnica.</li>
  <li><b>Derivada:</b> reconec les regles que calen (suma, producte, quocient, cadena) i et guio regla a regla.</li>
  <li><b>Primitiva:</b> et suggereixo el mètode; la teva resposta es comprova derivant-la.</li>
  <li><b>Integral definida o impròpia:</b> en calculo el valor, exacte si el reconec.</li></ul>
  <p class="oguide">Quan creïs l'exercici, aquí hi apareixerà la teoria corresponent.</p>`;
const ofield = (id, label, ph) => `<label class="ofl" for="${id}">${label}</label><math-field id="${id}" class="mf of" default-mode="math" smart-fence math-virtual-keyboard-policy="manual" placeholder="${ph || ''}"></math-field>`;
function renderOwnSide() {
  const S = $('#side');
  if (!st.side) { S.innerHTML = railBtn('side', 'Proposa un exercici'); return; }
  const o = st.own, k = o.kind;
  S.innerHTML = `<div class="phead"><h3>Proposa un exercici</h3><button class="fold" data-toggle="side" title="Amaga aquesta columna" aria-label="Amaga la columna">«</button></div>
    <div class="okinds">${Object.entries(OK).map(([key, v]) => `<button data-ok="${key}" aria-pressed="${k === key}">${v}</button>`).join('')}</div>
    ${ofield('of-f', k === 'prim' || k === 'def' ? 'Integrand $f(x)$' : '$f(x)=$')}
    ${k === 'lim' ? ofield('of-a', '$x\\to$') + `<div class="seg sm oside">${[[0, 'Bilateral', 'Límit bilateral'], [1, 'Dreta', 'Límit per la dreta, x → a⁺'], [-1, 'Esquerra', 'Límit per l\'esquerra, x → a⁻']].map(([v, l, t]) => `<button data-oside="${v}" aria-pressed="${o.side === v}" title="${t}">${l}</button>`).join('')}</div>` : ''}
    ${k === 'def' ? ofield('of-a', 'Límit inferior $a$') + ofield('of-b', 'Límit superior $b$') : ''}
    ${k === 'tan' ? ofield('of-a', 'Punt $x=a$') : ''}
    <p class="note ohint">Variable $x$. Pots escriure <kbd>pi</kbd>, <kbd>e</kbd>, <kbd>infty</kbd> (∞) i fer servir el teclat de botons de l'exercici.</p>
    <button class="btn big" id="ocreate">Crea l'exercici</button><p class="fb no" id="ofb" aria-live="polite"></p>
    <h3>Exemples</h3><div class="ix">${OEX.map((e, i) => `<button data-oex="${i}">${texHTML(e.label, false)}</button>`).join('')}</div>
    ${st.ohist.filter(h => OK[h.kind]).length ? `<div class="phead ohh"><h3>Els teus últims exercicis</h3><button class="lnk" data-oclr="1">Neteja</button></div><div class="ix">${st.ohist.map((h, i) => !OK[h.kind] ? '' : `<button data-oh="${i}">${OK[h.kind]}: ${texHTML(h.f, false)}</button>`).join('')}</div>` : ''}`;
  tx(S);
  S.querySelectorAll('math-field.of').forEach(mf => {
    const key = mf.id.slice(3); mf.mathVirtualKeyboardPolicy = 'manual'; mf.value = o[key] || '';
    mf.addEventListener('input', () => {
      o[key] = mf.value; save();
      // si s'esborra la funció, la pàgina torna a l'estat inicial (sense exercici)
      if (key === 'f' && !mf.value.trim() && cur.own) { cur.own = null; renderEx(); renderTheory(); }
    });
    mf.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); createOwn(); } }, { capture: true });
  });
}
function createOwn() {
  const o = st.own, fb = $('#ofb');
  ['f', 'a', 'b'].forEach(k => { const mf = document.getElementById('of-' + k); if (mf) o[k] = mf.value; });
  const ex = G.OWN.build(o.kind, { f: o.f, a: o.a, b: o.b, side: o.side });
  if (!ex || ex.error) { if (fb) fb.innerHTML = md(ex ? ex.error : 'No he pogut crear l\'exercici.'); return; }
  ex.page = 'own'; ex.own = true; ex.lvl = 0;
  ex.ask = ex.ask || { lim: 'Calcula el límit', der: 'Calcula la derivada', prim: 'Calcula la integral', def: 'Calcula la integral', tan: '' }[o.kind];
  ex.fin = ex.fin || { lim: 'Quant val el límit? (si cal, «no existeix», botó $\\nexists$)', der: "Escriu $f'(x)$:", def: 'Quant val la integral?' }[o.kind];
  cur.own = prepEx(ex);
  const h = { kind: o.kind, f: o.f, a: o.a, b: o.b, side: o.side };
  st.ohist = [h, ...st.ohist.filter(x => JSON.stringify(x) !== JSON.stringify(h))].slice(0, 6); save();
  renderOwnSide(); renderEx(); renderTheory();
  setTimeout(() => { const f = document.querySelector('#ex .step.cur math-field, #ex .ans math-field'); if (f) f.focus(); }, 40);
}
$('#side').addEventListener('click', e => {
  if (st.page !== 'own') return;
  const b = e.target.closest('button'); if (!b) return; const o = st.own;
  ['f', 'a', 'b'].forEach(k => { const mf = document.getElementById('of-' + k); if (mf) o[k] = mf.value; });
  if (b.dataset.ok) { o.kind = b.dataset.ok; save(); renderOwnSide(); }
  if (b.dataset.oside !== undefined) { o.side = +b.dataset.oside; save(); renderOwnSide(); }
  if (b.id === 'ocreate') createOwn();
  if (b.dataset.oclr) { st.ohist = []; save(); renderOwnSide(); }
  if (b.dataset.oex !== undefined) { const x = OEX[+b.dataset.oex]; Object.assign(o, { kind: x.kind, f: x.f, a: x.a || '', b: x.b || '', side: 0 }); save(); renderOwnSide(); createOwn(); }
  if (b.dataset.oh !== undefined) { Object.assign(o, st.ohist[+b.dataset.oh]); save(); renderOwnSide(); createOwn(); }
});

/* ---------- mode examen ---------- */

let EXM = null, timerId = 0;
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const frac1 = d => d === 2 ? 'la meitat' : d === 3 ? 'un terç' : d === 4 ? 'un quart' : `1/${d}`;
const nota = (ok, n) => String(Math.round(ok / n * 100) / 10).replace('.', ',');
const examPool = () => G.TYPES.filter(t => !t.prob && st.exam.pages.includes(t.page) && st.sel[t.page].includes(t.id) && (!st.exam.pau || isPau(t)));
function startExam() {
  const pool = examPool(); if (!pool.length) return;
  const items = [];
  [1, 2, 3].forEach((l, k) => { for (let i = 0; i < st.exam.n[k]; i++) items.push({ ex: makeEx(K.pick(pool), l), tex: '' }); });
  if (!items.length) return;
  items.forEach(it => { it.shown = 0; });
  EXM = { items, i: 0, t0: Date.now(), limit: st.exam.time * 60, done: false };
  renderExamAll(); clearInterval(timerId); timerId = setInterval(tick, 1000);
}
function tick() {
  if (!EXM || EXM.done) { clearInterval(timerId); return; }
  const el = Math.floor((Date.now() - EXM.t0) / 1000), t = document.getElementById('etime');
  if (EXM.limit) { const r = EXM.limit - el; if (r <= 0) { finishExam(); return; } if (t) { t.textContent = mmss(r); t.classList.toggle('low', r < 60); } }
  else if (t) t.textContent = mmss(el);
}
function saveCur() { if (!EXM || EXM.done) return; const mf = document.getElementById('mf-e'); if (mf) EXM.items[EXM.i].tex = mf.getValue('latex-expanded') || mf.value; }
function finishExam() {
  saveCur(); EXM.done = true; clearInterval(timerId); EXM.el = Math.floor((Date.now() - EXM.t0) / 1000);
  // cada pas demanat resta 1/(m+1) del valor de l'exercici, on m és el nombre de passos intermedis
  EXM.items.forEach(it => { it.ok = it.tex.trim() ? K.check(it.ex.ans, it.tex).ok : false; it.pts = it.ok ? Math.max(0, 1 - (it.shown || 0) / (it.ex.steps.length + 1)) : 0; });
  const ok = Math.round(EXM.items.reduce((t, i) => t + i.pts, 0) * 100) / 100;
  st.ehist = [{ d: new Date().toLocaleDateString('ca'), ok, n: EXM.items.length }, ...(st.ehist || [])].slice(0, 8); save();
  if (st.page === 'ex') renderExamAll();
}
function renderExamAll() { if (st.page !== 'ex') return; layout(); renderExamSide(); renderExam(); }
function renderExamSide() {
  const S = $('#side');
  if (EXM && !EXM.done) {
    const nA = EXM.items.filter(i => i.tex.trim()).length;
    S.innerHTML = `<div class="phead"><h3>Examen en curs</h3></div><p class="etime"><span>${EXM.limit ? 'Temps restant' : 'Temps'}</span><b id="etime">${mmss(EXM.limit || 0)}</b></p>
      <div class="enav">${EXM.items.map((it, k) => `<button data-eg="${k}" class="${it.tex.trim() ? 'done' : ''}" aria-current="${k === EXM.i}" title="${LV[it.ex.lvl]}">${k + 1}</button>`).join('')}</div>
      <p class="note" id="ecount">${nA} de ${EXM.items.length} contestades</p><button class="btn big" data-efin="1">Lliura l'examen</button><p><button class="lnk" data-eabort="1">Abandona l'examen</button></p>`;
    tick(); return;
  }
  S.innerHTML = `<div class="phead"><h3>Exàmens fets</h3></div>` + ((st.ehist || []).length ? `<ol class="ehist">${st.ehist.map(h => `<li><b>${nota(h.ok, h.n)}</b><span>${String(h.ok).replace('.', ',')}/${h.n} · ${h.d}</span></li>`).join('')}</ol>` : `<p class="note">Encara no n'has fet cap.</p>`);
}
function renderExam() {
  const P = $('#ex'); answerCbs = []; topic();
  if (!EXM) {
    const n = st.exam.n, tot = n[0] + n[1] + n[2], pool = examPool();
    P.innerHTML = `<article class="card esetup"><header><h2>Mode examen</h2><p class="meta">Sense solucions. Pots anar endavant i enrere i canviar respostes; la correcció arriba quan lliures. Si t'encalles, «Pas següent» et mostra un pas resolt, però en resta una part del valor de l'exercici.</p></header><div class="body">
      <h3>Quants exercicis de cada nivell?</h3>
      <div class="elv">${[1, 2, 3].map((l, k) => `<div><span>${LV[l]}</span><div class="stp"><button data-estep="${k}" data-d="-1" aria-label="Un menys">−</button><b>${n[k]}</b><button data-estep="${k}" data-d="1" aria-label="Un més">+</button></div></div>`).join('')}<div class="tot"><span>Total</span><b>${tot}</b></div></div>
      <label class="pausw"><input type="checkbox" data-epau="1" ${st.exam.pau ? 'checked' : ''}><span class="tgl" aria-hidden="true"></span><span><b>Batxillerat</b> — només temari de la PAU<small>Deixa fora les integrals complexes i les racionals d'ampliació (les marcades <span class="tag tu">Univ.</span>).</small></span></label>
      <h3>Temes</h3><div class="echk">${MATH.map(k => { const off = st.exam.pau && k === 'cx', nk = st.sel[k].filter(id => !st.exam.pau || isPau(typeById(id))).length; return `<label class="chk${off ? ' off' : ''}"><input type="checkbox" data-epg="${k}" ${st.exam.pages.includes(k) && !off ? 'checked' : ''} ${off ? 'disabled' : ''}> ${PAGES[k]} <small>(${off ? 'no entra a la PAU' : nk + ' tipus marcats'})</small></label>`; }).join('')}</div>
      <p class="note">Surten els tipus que tens marcats a la pàgina de cada tema${st.exam.pau ? ', només els de batxillerat' : ''}.</p>
      <h3>Temps</h3><div class="seg sm">${[0, 10, 20, 30, 45, 60].map(m => `<button data-etime="${m}" aria-pressed="${st.exam.time === m}">${m ? m + ' min' : 'Sense límit'}</button>`).join('')}</div>
      <div class="estart"><button class="btn big" data-estart="1" ${tot && pool.length ? '' : 'disabled'}>Comença l'examen (${tot} exercicis)</button></div>
      <h3>Exàmens fets</h3>${(st.ehist || []).length ? `<ol class="ehist">${st.ehist.map(h => `<li><b>${nota(h.ok, h.n)}</b><span>${String(h.ok).replace('.', ',')}/${h.n} correctes · ${h.d}</span></li>`).join('')}</ol>` : `<p class="note">Encara no n'has fet cap.</p>`}</div></article>`;
    return;
  }
  if (EXM.done) {
    const ok = Math.round(EXM.items.reduce((t, i) => t + (i.pts || 0), 0) * 100) / 100, nOk = EXM.items.filter(i => i.ok).length, n = EXM.items.length, nSh = EXM.items.reduce((t, i) => t + (i.shown || 0), 0);
    const byL = [1, 2, 3].map(l => { const a = EXM.items.filter(i => i.ex.lvl === l); return a.length ? `${LV[l]} ${a.filter(i => i.ok).length}/${a.length}` : ''; }).filter(Boolean).join(' · ');
    P.innerHTML = `<article class="card eres"><header><p class="meta">Resultat de l'examen</p><div class="score"><b>${nota(ok, n)}</b><span>${nOk} de ${n} correctes${nSh ? ` · ${nSh} pas${nSh === 1 ? '' : 'sos'} demanat${nSh === 1 ? '' : 's'}` : ''}<br>${byL}<br>Temps: ${mmss(EXM.el)}</span></div></header><div class="body">
      <p class="note">Clica cada exercici per veure la teva resposta, la correcta i la resolució.</p>
      <ol class="elist">${EXM.items.map(it => `<li class="${it.ok ? 'ok' : 'no'}"><details><summary><span class="mk">${it.ok ? '✓' : '✗'}</span><span class="eq">${texHTML(it.ex.q, false)}</span><small>${md(it.ex.type.name)} · ${LV[it.ex.lvl]}${it.shown ? ` · ${it.shown} pas${it.shown === 1 ? '' : 'sos'} demanat${it.shown === 1 ? '' : 's'} · ${String(Math.round(it.pts * 100) / 100).replace('.', ',')} punts` : ''}</small></summary>
        <div class="ed"><p>La teva resposta: ${it.tex.trim() ? texHTML(it.tex, false) : '<i>en blanc</i>'}</p><p>Resposta correcta: ${md(revealTex(it.ex.ans))}</p><div class="sol">${md(it.ex.sol)}</div></div></details></li>`).join('')}</ol>
      <div class="tools"><button data-eagain="1">Un altre examen igual</button><button data-enew="1">Canvia la configuració</button></div></div></article>`;
    return;
  }
  const it = EXM.items[EXM.i], ex = it.ex, last = EXM.i === EXM.items.length - 1;
  if (ex.page !== 'lim') document.body.dataset.topic = ex.page; else delete document.body.dataset.topic;
  P.innerHTML = `<div class="card topic fade"><header><p class="meta">Exercici ${EXM.i + 1} de ${EXM.items.length} · ${PAGES[ex.page]} · ${LV[ex.lvl]}</p><p class="ask">${md(askTxt(ex))}</p><div class="stmt">${texHTML(ex.q, true)}</div></header>
    <div class="body">${ex.steps.slice(0, it.shown || 0).map((s, k) => `<div class="step done"><p class="h">Pas ${k + 1} de ${ex.steps.length}</p><p>${md(s.p)}</p><p class="got rev">Resultat: ${md(revealTex(s.a))}</p></div>`).join('')}<p class="pr">${md(finPrompt(ex))}</p><div class="ans"><div class="mfrow"><math-field id="mf-e" class="mf" default-mode="math" smart-fence math-virtual-keyboard-policy="manual"></math-field>${kbtns()}</div>${keypad()}${showHelp ? helpBox(true) : ''}</div>${(it.shown || 0) < ex.steps.length ? `<div class="tools"><button class="nextb" data-enext="1" title="Mostra el pas següent ja resolt">Pas següent <small>(resta ${frac1(ex.steps.length + 1)} del valor d'aquest exercici)</small></button></div>` : ''}</div>
    <footer class="enavf"><button class="btn ghost" data-emove="-1" ${EXM.i ? '' : 'disabled'}>← Anterior</button><button class="btn" data-emove="1">${last ? 'Desa la resposta' : 'Desa i següent →'}</button></footer></div>`;
  const mf = document.getElementById('mf-e'); mf.mathVirtualKeyboardPolicy = 'manual'; mf.value = it.tex;
  mf.addEventListener('input', () => { it.tex = mf.getValue('latex-expanded') || mf.value; const b = document.querySelector(`[data-eg="${EXM.i}"]`); if (b) b.classList.toggle('done', !!it.tex.trim()); const c = document.getElementById('ecount'); if (c) c.textContent = `${EXM.items.filter(i => i.tex.trim()).length} de ${EXM.items.length} contestades`; });
  mf.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); moveExam(1); } }, { capture: true });
  setTimeout(() => mf.focus(), 30);
}
function moveExam(d) { saveCur(); const j = EXM.i + d; if (j >= 0 && j < EXM.items.length) EXM.i = j; renderExamAll(); }
$('#ex').addEventListener('click', e => {
  if (st.page !== 'ex') return;
  const b = e.target.closest('button'); if (!b || b.classList.contains('key')) return; const D = b.dataset;
  if (D.estep !== undefined) { const k = +D.estep; st.exam.n[k] = Math.max(0, Math.min(20, st.exam.n[k] + +D.d)); save(); renderExam(); }
  if (D.etime !== undefined) { st.exam.time = +D.etime; save(); renderExam(); }
  if (D.estart) startExam();
  if (D.enext) { saveCur(); const it = EXM.items[EXM.i]; it.shown = (it.shown || 0) + 1; renderExam(); }
  if (D.emove) moveExam(+D.emove);
  if (D.kp) { saveCur(); st.kp = !st.kp; save(); renderExam(); }
  if (D.hlp) { saveCur(); showHelp = !showHelp; renderExam(); }
  if (D.eagain) { EXM = null; startExam(); }
  if (D.enew) { EXM = null; renderExamAll(); }
});
$('#ex').addEventListener('change', e => {
  if (st.page !== 'ex') return; const t = e.target;
  if (t.dataset.epau) { st.exam.pau = t.checked; save(); renderExam(); return; }
  if (t.dataset.epg) { const s2 = new Set(st.exam.pages); t.checked ? s2.add(t.dataset.epg) : s2.delete(t.dataset.epg); st.exam.pages = MATH.filter(k => s2.has(k)); save(); renderExam(); }
});

/* ---------- inici ---------- */
document.addEventListener('keydown', e => {
  if (!e.altKey || st.page === 'th' || st.page === 'ex' || st.page === 'home') return;
  if (e.code === 'KeyN') { e.preventDefault(); if (st.page === 'own') { const f = document.getElementById('of-f'); if (f) f.focus(); return; } newEx(st.page); refresh(); }
  if (e.code === 'KeyP') { e.preventDefault(); st.mode = { directe: 'buits', buits: 'pas', pas: 'directe' }[st.mode] || 'directe'; save(); renderEx(); }
  if (e.code === 'KeyT') { e.preventDefault(); st.th = !st.th; save(); layout(); renderTheory(); }
  if (e.code === 'KeyL') { e.preventDefault(); st.side = !st.side; save(); layout(); renderSide(); }
});
addEventListener('hashchange', () => { const p = HASH[location.hash.slice(1)]; if (p && p !== st.page) go(p); });
G.UI = { tx, md, texHTML, cur: () => cur[st.page] };
// en entrar sense adreça concreta, es mostra la pantalla per triar
const h0 = HASH[location.hash.slice(1)]; go(h0 || 'home');
})(window);
