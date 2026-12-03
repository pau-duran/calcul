/* fig.js — figures interactives de la columna de teoria */
(function (G) {
'use strict';
const K = G.CORE;
const W = 440, H = 280, P = 30;
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const num = v => String(v).replace('-', '−').replace('.', ',');
// notació científica a la catalana: 2,39·10⁵
const sci = (v, m = 2) => { let e = Math.floor(Math.log10(Math.abs(v))), t = +(v / 10 ** e).toFixed(m); if (Math.abs(t) >= 10) { t /= 10; e++; } const p = '10' + String(e).split('').map(c => SUP[c]).join(''); return t === 1 ? p : t === -1 ? '−' + p : num(t) + '·' + p; };
const fmt = (v, d = 4) => {
  if (typeof v !== 'number') return '—'; if (!isFinite(v)) return v > 0 ? '+∞' : v < 0 ? '−∞' : '—';
  if (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-4 && v !== 0)) return sci(v);
  const ip = Math.abs(v) >= 1 ? Math.floor(Math.log10(Math.abs(v))) + 1 : 1;
  return num(+v.toFixed(Math.min(d, Math.max(0, 7 - ip))));
};
const fmtT = t => Math.abs(t) >= 1e4 ? sci(t, 1) : fmt(t, 3);
const fmtC = (z, d = 4) => { const re = Math.abs(z.re) < 5e-5 ? 0 : z.re, im = Math.abs(z.im) < 5e-5 ? 0 : z.im; if (!im) return fmt(re, d); if (!re) return fmt(im, d) + 'i'; return fmt(re, d) + (im < 0 ? ' − ' : ' + ') + fmt(Math.abs(im), d) + 'i'; };
const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
function scale(x0, x1, y0, y1) { return { sx: x => P + (x - x0) / (x1 - x0) * (W - 2 * P), sy: y => H - P + 8 - (y - y0) / (y1 - y0) * (H - 2 * P), x0, x1, y0, y1 }; }
function autoY(fs, x0, x1, extra = []) {
  const v = [...extra];
  for (const f of fs) for (let i = 0; i <= 300; i++) { const y = f(x0 + (x1 - x0) * i / 300); if (isFinite(y)) v.push(y); }
  if (!v.length) return [-1, 1];
  v.sort((a, b) => a - b);
  let lo = v[Math.floor(v.length * 0.04)], hi = v[Math.ceil(v.length * 0.96) - 1];
  for (const e of extra) if (isFinite(e)) { lo = Math.min(lo, e); hi = Math.max(hi, e); }
  if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
  const m = (hi - lo) * 0.18; return [lo - m, hi + m];
}
function path(f, S, n = 400) {
  let d = '', pen = false; const span = S.y1 - S.y0;
  for (let i = 0; i <= n; i++) {
    const x = S.x0 + (S.x1 - S.x0) * i / n, y = f(x);
    if (!isFinite(y) || y < S.y0 - 3 * span || y > S.y1 + 3 * span) { pen = false; continue; }
    d += (pen ? 'L' : 'M') + S.sx(x).toFixed(1) + ' ' + S.sy(y).toFixed(1); pen = true;
  }
  return d;
}
function ticks(a, b, n = 5) { const s = (b - a) / n, p = 10 ** Math.floor(Math.log10(s)), m = [1, 2, 5, 10].find(k => k * p >= s) * p; const t = []; for (let v = Math.ceil(a / m) * m; v <= b + 1e-12; v += m) t.push(+v.toPrecision(12)); return t; }
function axes(S) {
  let s = '';
  const tx = ticks(S.x0, S.x1), ty = ticks(S.y0, S.y1, 4);
  for (const t of tx) s += `<line x1="${S.sx(t)}" y1="${P - 14}" x2="${S.sx(t)}" y2="${H - P + 8}" class="gr"/><text x="${S.sx(t)}" y="${H - 6}" class="tk" text-anchor="middle">${fmtT(t)}</text>`;
  for (const t of ty) s += `<line x1="${P}" y1="${S.sy(t)}" x2="${W - P}" y2="${S.sy(t)}" class="gr"/><text x="${P - 4}" y="${S.sy(t) + 4}" class="tk" text-anchor="end">${fmtT(t)}</text>`;
  if (S.y0 < 0 && S.y1 > 0) s += `<line x1="${P}" y1="${S.sy(0)}" x2="${W - P}" y2="${S.sy(0)}" class="ax"/>`;
  if (S.x0 < 0 && S.x1 > 0) s += `<line x1="${S.sx(0)}" y1="${P - 14}" x2="${S.sx(0)}" y2="${H - P + 8}" class="ax"/>`;
  return s;
}
const add = (box, h) => { const w = el(h); box.append(w); return w; };
const svgBox = () => `<svg viewBox="0 0 ${W} ${H}" class="plot"></svg>`;
function slider(id, label, min, max, step, val) { return `<label class="sl"><span>${label}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output id="${id}-o"></output></label>`; }

/* ---------- límits ---------- */
function figLim(box, v) {
  const inf = !isFinite(v.a);
  box = add(box, `<div class="fig">${svgBox()}${inf ? slider('zx', 'Fins a x =', 1, 4, 0.01, 1.5) : slider('zd', 'Zoom: δ =', -3, 0.3, 0.01, -0.3)}<table class="tbl" id="ltab"></table><p class="cap">${inf ? 'Allunya la finestra: el valor de f(x) s\'estabilitza (o no).' : 'Apropa\'t al punt: la taula mostra f(x) a banda i banda.'}</p></div>`);
  const svg = box.querySelector('svg'), sl = box.querySelector('input'), out = box.querySelector('output'), tab = box.querySelector('#ltab');
  const L = typeof v.L === 'number' && isFinite(v.L) ? v.L : null;
  function draw() {
    let x0, x1, xs;
    if (inf) { const X = 10 ** +sl.value; const sg = v.a > 0 ? 1 : -1; x0 = sg > 0 ? 0 : -X; x1 = sg > 0 ? X : 0; out.textContent = (sg > 0 ? '' : '−') + fmt(X, 0); xs = [2, 3, 4, 5].map(k => sg * 10 ** k); }
    else { const d = 10 ** +sl.value; x0 = v.side === 1 ? v.a : v.a - d; x1 = v.a + d; out.textContent = fmt(d, 4); xs = v.side === 1 ? [d, d / 10, d / 100, d / 1000].map(t => v.a + t) : [d / 10, d / 1000].map(t => v.a + t).concat([d / 10, d / 1000].map(t => v.a - t)); }
    const [y0, y1] = autoY([v.f], x0, x1, L !== null ? [L] : []);
    const S = scale(x0, x1, y0, y1);
    let s = axes(S);
    if (L !== null) s += `<line x1="${P}" y1="${S.sy(L)}" x2="${W - P}" y2="${S.sy(L)}" class="lim"/><text x="${W - P}" y="${S.sy(L) - 5}" class="lbl" text-anchor="end">L = ${fmt(L)}</text>`;
    if (!inf) s += `<line x1="${S.sx(v.a)}" y1="${P - 14}" x2="${S.sx(v.a)}" y2="${H - P + 8}" class="lim"/>`;
    s += `<path d="${path(v.f, S)}" class="fn"/>`;
    if (!inf && L !== null) s += `<circle cx="${S.sx(v.a)}" cy="${S.sy(L)}" r="5" class="hole"/>`;
    svg.innerHTML = s;
    tab.innerHTML = '<tr><th>x</th><th>f(x)</th></tr>' + xs.map(x => `<tr><td>${fmt(x, 6)}</td><td>${fmt(v.f(x), 6)}</td></tr>`).join('');
  }
  sl.addEventListener('input', draw); draw();
}
/* ---------- circumferència unitat: sin x ≤ x ≤ tan x ---------- */
function figCircle(box) {
  box = add(box, `<div class="fig">${svgBox()}${slider('cx', 'Angle x =', 0.05, 1.45, 0.01, 0.9)}<p class="cap" id="crd"></p></div>`);
  const svg = box.querySelector('svg'), sl = box.querySelector('input'), out = box.querySelector('output'), rd = box.querySelector('#crd');
  function draw() {
    const x = +sl.value, c = Math.cos(x), s = Math.sin(x), t = Math.tan(x); out.textContent = fmt(x, 2) + ' rad';
    const k = 170, ox = 90, oy = H - 30, X = u => ox + u * k, Y = u => oy - u * k;
    const tt = Math.min(t, 1.55);
    let g = `<line x1="${X(-0.3)}" y1="${oy}" x2="${X(1.9)}" y2="${oy}" class="ax"/><line x1="${ox}" y1="${Y(-0.1)}" x2="${ox}" y2="${Y(1.55)}" class="ax"/>`;
    g += `<path d="M${X(1)} ${oy} A${k} ${k} 0 0 0 ${X(Math.cos(1.5))} ${Y(Math.sin(1.5))}" class="gr2"/>`;
    g += `<polygon points="${X(0)},${Y(0)} ${X(1)},${Y(0)} ${X(1)},${Y(tt)}" class="r3"/>`;
    g += `<path d="M${X(0)} ${Y(0)} L${X(1)} ${Y(0)} A${k} ${k} 0 0 0 ${X(c)} ${Y(s)} Z" class="r2"/>`;
    g += `<polygon points="${X(0)},${Y(0)} ${X(1)},${Y(0)} ${X(c)},${Y(s)}" class="r1"/>`;
    g += `<line x1="${X(c)}" y1="${Y(0)}" x2="${X(c)}" y2="${Y(s)}" class="lim"/>`;
    g += `<text x="${X(0) - 8}" y="${oy + 16}" class="lbl">O</text><text x="${X(1) + 4}" y="${oy + 16}" class="lbl">A</text><text x="${X(c) - 4}" y="${Y(s) - 8}" class="lbl">P</text><text x="${X(1) + 6}" y="${Y(tt) + 4}" class="lbl">T</text>`;
    g += `<g class="leg"><rect x="300" y="20" width="12" height="12" class="r1"/><text x="318" y="31">½ sin x = ${fmt(s / 2, 3)}</text><rect x="300" y="40" width="12" height="12" class="r2"/><text x="318" y="51">½ x = ${fmt(x / 2, 3)}</text><rect x="300" y="60" width="12" height="12" class="r3"/><text x="318" y="71">½ tan x = ${fmt(t / 2, 3)}</text></g>`;
    svg.innerHTML = g;
    rd.innerHTML = `cos x = ${fmt(c)} ≤ sin x / x = <b>${fmt(s / x)}</b> ≤ 1`;
  }
  sl.addEventListener('input', draw); draw();
}
/* ---------- derivades: secant → tangent ---------- */
function figDer(box, v, ctx) {
  const pos = v.dom && v.dom.every(t => t > 0), lo = pos ? Math.max(0.02, Math.min(...v.dom) - 0.3) : v.x0 - 2.5, hi = pos ? Math.max(...v.dom) + 0.5 : v.x0 + 2.5;
  box = add(box, `<div class="fig">${svgBox()}${slider('dx0', 'Punt a =', lo + 0.2, hi - 0.2, 0.01, Math.min(Math.max(v.x0, lo + 0.2), hi - 0.2))}${slider('dh', 'h =', -1.5, 1.5, 0.01, 1.2)}
    <p class="cap" id="drd"></p>${ctx.noAnswer ? '<input type="checkbox" id="dcmp" hidden>' : `<label class="chk"><input type="checkbox" id="dcmp"> Compara $f'$ amb la teva resposta</label>`}</div>`);
  G.UI.tx(box);
  const svg = box.querySelector('svg'), a = box.querySelector('#dx0'), h = box.querySelector('#dh'), rd = box.querySelector('#drd'), cmp = box.querySelector('#dcmp');
  function draw() {
    const x0 = +a.value; let hh = +h.value; if (Math.abs(hh) < 0.005) hh = 0.005;
    box.querySelector('#dx0-o').textContent = fmt(x0, 2); box.querySelector('#dh-o').textContent = fmt(hh, 3);
    const fs = [v.f]; let uf = null;
    if (cmp.checked) { fs.push(v.fp); const t = ctx.answer(); uf = t ? K.userFn(t) : null; }
    const [y0, y1] = autoY(fs, lo, hi);
    const S = scale(lo, hi, y0, y1);
    const fa = v.f(x0), fb = v.f(x0 + hh), m = (fb - fa) / hh, m0 = v.fp(x0);
    const ln = (mm, cls) => `<line x1="${S.sx(lo)}" y1="${S.sy(fa + mm * (lo - x0))}" x2="${S.sx(hi)}" y2="${S.sy(fa + mm * (hi - x0))}" class="${cls}"/>`;
    const okS = isFinite(m) && isFinite(fa), okT = isFinite(m0) && isFinite(fa);
    let s = axes(S) + `<g clip-path="url(#clip)">${cmp.checked ? `<path d="${path(v.fp, S)}" class="fp"/>` + (uf ? `<path d="${path(uf, S)}" class="uf"/>` : '') : ''}${okT ? ln(m0, 'tan') : ''}${okS ? ln(m, 'sec') : ''}</g><path d="${path(v.f, S)}" class="fn"/>`;
    s = `<defs><clipPath id="clip"><rect x="${P}" y="${P - 14}" width="${W - 2 * P}" height="${H - 2 * P + 22}"/></clipPath></defs>` + s;
    if (isFinite(fa)) s += `<circle cx="${S.sx(x0)}" cy="${S.sy(fa)}" r="5" class="pt"/>`;
    if (isFinite(fb)) s += `<circle cx="${S.sx(x0 + hh)}" cy="${S.sy(fb)}" r="5" class="pt2"/>`;
    svg.innerHTML = s;
    rd.innerHTML = `pendent de la secant <b class="c-sec">${fmt(m)}</b> → pendent de la tangent f′(a) = <b>${fmt(m0)}</b>` + (cmp.checked ? `<br><span class="c-fp">— f′(x) correcta</span> &nbsp; <span class="c-uf">--- la teva resposta</span>${uf ? '' : ' (encara no hi ha cap resposta vàlida al quadre)'}` : '');
  }
  [a, h, cmp].forEach(e => e.addEventListener('input', draw)); ctx.onAnswer(() => { if (cmp.checked) draw(); }); draw();
}
/* ---------- corbes implícites ---------- */
function figImpl(box, v) {
  box = add(box, `<div class="fig">${svgBox()}<p class="cap">La corba $${v.q}$. Cada punt té la seva pendent $y'$: per això la derivada depèn de $x$ i de $y$.</p></div>`);
  G.UI.tx(box);
  const svg = box.querySelector('svg');
  const [l, r] = v.q.split('=');
  let F;
  try { const a = G.math.compile(K.toMath(l)), b = G.math.compile(K.toMath(r)); F = (x, y) => a.evaluate({ x, y }) - b.evaluate({ x, y }); } catch (e) { return; }
  const ext = 6, S = scale(-ext, ext, -ext * 0.62, ext * 0.62); let s = axes(S), n = 160, m = 100;
  const gx = i => -ext + 2 * ext * i / n, gy = j => -ext * 0.62 + 1.24 * ext * j / m;
  const val = []; for (let i = 0; i <= n; i++) { val[i] = []; for (let j = 0; j <= m; j++) val[i][j] = F(gx(i), gy(j)); }
  let d = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const c = [val[i][j], val[i + 1][j], val[i + 1][j + 1], val[i][j + 1]], pts = []; if (!c.every(isFinite)) continue;
    const E = [[0, 1, gx(i), gy(j), gx(i + 1), gy(j)], [1, 2, gx(i + 1), gy(j), gx(i + 1), gy(j + 1)], [3, 2, gx(i), gy(j + 1), gx(i + 1), gy(j + 1)], [0, 3, gx(i), gy(j), gx(i), gy(j + 1)]];
    for (const [p, q, xa, ya, xb, yb] of E) if ((c[p] > 0) !== (c[q] > 0)) { const t = c[p] / (c[p] - c[q]); pts.push([xa + t * (xb - xa), ya + t * (yb - ya)]); }
    if (pts.length >= 2) d += `M${S.sx(pts[0][0]).toFixed(1)} ${S.sy(pts[0][1]).toFixed(1)}L${S.sx(pts[1][0]).toFixed(1)} ${S.sy(pts[1][1]).toFixed(1)}`;
  }
  svg.innerHTML = s + `<path d="${d}" class="fn"/>`;
}
/* ---------- integrals: Riemann i funció àrea ---------- */
function figInt(box, v, tfc) {
  const a = v.a, b = v.b, pad = (b - a) * 0.25, x0 = tfc ? Math.min(a, -1.5) - 0.3 : a - pad, x1 = tfc ? Math.max(a, 2.5) + 0.3 : b + pad;
  const h = v.g ? (x => v.f(x) - v.g(x)) : v.f;
  const exact = K.simpson(h, a, b, 2000);
  box = add(box, `<div class="fig"><div class="seg2" role="group"><button data-m="r" aria-pressed="${!tfc}">Sumes de Riemann</button><button data-m="g" aria-pressed="${!!tfc}">Funció àrea (TFC)</button></div>${svgBox()}
    <div id="ir">${slider('in', 'n =', 1, 80, 1, 6)}<div class="seg2 sm" role="group"><button data-r="l">esquerra</button><button data-r="m" aria-pressed="true">punt mig</button><button data-r="d">dreta</button></div></div>
    <div id="ig">${slider('ix', 'x =', tfc ? x0 + 0.3 : a, tfc ? x1 - 0.3 : b, 0.01, tfc ? (a + x1) / 2 : (a + b) / 2)}</div><p class="cap" id="ird"></p></div>`);
  const svg = box.querySelector('svg'), rd = box.querySelector('#ird');
  let mode = tfc ? 'g' : 'r', rule = 'm';
  const lo = tfc ? x0 + 0.3 : a;
  const Gf = x => K.simpson(h, lo === a ? a : a, x, 200);
  function draw() {
    box.querySelector('#ir').style.display = mode === 'r' ? '' : 'none'; box.querySelector('#ig').style.display = mode === 'g' ? '' : 'none';
    box.querySelectorAll('[data-m]').forEach(bt => bt.setAttribute('aria-pressed', bt.dataset.m === mode));
    box.querySelectorAll('[data-r]').forEach(bt => bt.setAttribute('aria-pressed', bt.dataset.r === rule));
    const fs = v.g ? [v.f, v.g] : [v.f]; if (mode === 'g') fs.push(Gf);
    const [y0, y1] = autoY(fs, x0, x1, [0]);
    const S = scale(x0, x1, y0, y1);
    let s = axes(S);
    if (mode === 'r') {
      const n = +box.querySelector('#in').value; box.querySelector('#in-o').textContent = n;
      const dx = (b - a) / n; let sum = 0;
      for (let i = 0; i < n; i++) {
        const xi = a + i * dx, t = rule === 'l' ? xi : rule === 'd' ? xi + dx : xi + dx / 2, hy = h(t); sum += hy * dx;
        const base = v.g ? v.g(t) : 0, top = v.g ? v.f(t) : hy;
        s += `<rect x="${S.sx(xi)}" y="${S.sy(Math.max(base, top))}" width="${Math.max(0.5, S.sx(xi + dx) - S.sx(xi))}" height="${Math.abs(S.sy(base) - S.sy(top))}" class="${hy >= 0 ? 'rp' : 'rn'}"/>`;
      }
      rd.innerHTML = `Σ f(xᵢ)Δx = <b>${fmt(sum, 5)}</b> &nbsp;·&nbsp; integral = <b>${fmt(exact, 5)}</b> &nbsp;·&nbsp; error = ${fmt(sum - exact, 5)}`;
    } else {
      const x = +box.querySelector('#ix').value; box.querySelector('#ix-o').textContent = fmt(x, 2);
      let d = `M${S.sx(a)} ${S.sy(v.g ? v.g(a) : 0)}`; const N = 120;
      for (let i = 0; i <= N; i++) { const t = a + (x - a) * i / N; d += `L${S.sx(t).toFixed(1)} ${S.sy(v.f(t)).toFixed(1)}`; }
      if (v.g) for (let i = N; i >= 0; i--) { const t = a + (x - a) * i / N; d += `L${S.sx(t).toFixed(1)} ${S.sy(v.g(t)).toFixed(1)}`; } else d += `L${S.sx(x)} ${S.sy(0)}`;
      s += `<path d="${d}Z" class="rp"/><path d="${path(Gf, S, 160)}" class="gf"/>`;
      const Gx = Gf(x);
      s += `<circle cx="${S.sx(x)}" cy="${S.sy(Gx)}" r="5" class="pt2"/>`;
      rd.innerHTML = `<span class="c-gf">G(x) = ∫<sub>${fmt(a, 2)}</sub><sup>x</sup> f</span> = <b>${fmt(Gx)}</b> &nbsp;·&nbsp; ritme de creixement G′(x) ≈ ${fmt((Gf(x + 1e-3) - Gf(x - 1e-3)) / 2e-3)} &nbsp;=&nbsp; f(x) = <b>${fmt(h(x))}</b>`;
    }
    s += `<path d="${path(v.f, S)}" class="fn"/>` + (v.g ? `<path d="${path(v.g, S)}" class="fn2"/>` : '');
    svg.innerHTML = s;
  }
  box.addEventListener('input', draw);
  box.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.m) mode = t.dataset.m; if (t.dataset.r) rule = t.dataset.r; draw(); });
  draw();
}
/* ---------- pla complex: contorns ---------- */
function figCx(box, v) {
  const hasEps = v.contour === 'indent' || v.contour === 'key';
  box = add(box, `<div class="fig">${svgBox().replace('class="plot"', 'class="plot cxp"')}${slider('cR', v.param === 'r' ? 'Radi r =' : 'R =', v.Rmin, v.Rmax, 0.01, v.R)}${hasEps ? slider('cE', 'ε =', v.epsMin, v.epsMax, 0.005, v.eps) : ''}
    <table class="tbl cxt" id="ctab"></table><p class="cap" id="cwarn"></p></div>`);
  const svg = box.querySelector('svg'), tab = box.querySelector('#ctab'), warn = box.querySelector('#cwarn');
  const sR = box.querySelector('#cR'), sE = box.querySelector('#cE');
  let raf = 0;
  function draw() {
    const R = +sR.value, eps = sE ? +sE.value : 0.3;
    box.querySelector('#cR-o').textContent = fmt(R, 2); if (sE) box.querySelector('#cE-o').textContent = fmt(eps, 3);
    const ext = Math.max(R * 1.18, ...v.poles.map(p => K.cabs(p.z) * 1.25), v.contour === 'rect' ? v.h * 1.2 : 0, 1.2);
    const ylo = Math.min(v.contour === 'circ' || v.contour === 'key' ? -ext : v.contour === 'rect' ? -ext * 0.35 : -ext * 0.4, ...v.poles.map(p => p.z.im * 1.3 - 0.3));
    const yhi = v.contour === 'rect' ? Math.max(v.h * 1.25, ext * 0.6) : ext;
    const ar = (W - 2 * P) / (H - 2 * P), span = Math.max(yhi - ylo, 2 * ext / ar);
    const S = scale(-span * ar / 2, span * ar / 2, ylo, ylo + span);
    const r = G.CONTOUR.evaluate(v, R, eps, 500);
    let s = `<defs><marker id="arw" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arwh"/></marker></defs>` + axes(S);
    if (v.contour === 'key') s += `<line x1="${S.sx(0)}" y1="${S.sy(0)}" x2="${W - P}" y2="${S.sy(0)}" class="cut"/><text x="${W - P}" y="${S.sy(0) + 16}" class="lbl" text-anchor="end">tall</text>`;
    for (const q of r.pieces) {
      let d = ''; const n = 120;
      for (let i = 0; i <= n; i++) { const z = q.p.z(i / n); const off = v.contour === 'key' && q.p.kind === 'line' ? (i, q.name.includes('dalt') ? -3 : 3) : 0; d += (i ? 'L' : 'M') + S.sx(z.re).toFixed(1) + ' ' + (S.sy(z.im) + off).toFixed(1); }
      const zm = q.p.z(0.5), zm2 = q.p.z(0.52);
      s += `<path d="${d}" class="ct${q.real ? ' ctr' : ''}"/><line x1="${S.sx(zm.re)}" y1="${S.sy(zm.im)}" x2="${S.sx(zm2.re)}" y2="${S.sy(zm2.im)}" class="ct" marker-end="url(#arw)"/>`;
    }
    for (const p of v.poles) {
      const inn = !p.onAxis && G.CONTOUR.inside(v, p.z, R, eps), X = S.sx(p.z.re), Y = S.sy(p.z.im);
      if (X < P - 5 || X > W - P + 5 || Y < P - 14 || Y > H - P + 8) continue;
      s += p.onAxis ? `<path d="M${X - 5} ${Y - 5}L${X + 5} ${Y + 5}M${X - 5} ${Y + 5}L${X + 5} ${Y - 5}" class="pon"/>` : `<circle cx="${X}" cy="${Y}" r="5" class="${inn ? 'pin' : 'pout'}"/>`;
    }
    svg.innerHTML = s;
    const near = v.poles.some(p => !p.onAxis && minDist(v, p.z, R, eps) < 0.02 * Math.max(R, 1));
    warn.textContent = near ? 'Hi ha un pol sobre el contorn: la integral no està definida en aquesta posició.' : `Pols dins el contorn: ${r.inside.length}. Ple = dins, buit = fora${v.poles.some(p => p.onAxis) ? ', × = sobre l\'eix (esquivat)' : ''}.`;
    tab.innerHTML = '<tr><th>tram</th><th>∫ f(z) dz</th></tr>' + r.pieces.map(q => `<tr class="${q.real ? 'hl' : ''}"><td>${q.name}</td><td>${fmtC(q.val)}</td></tr>`).join('')
      + `<tr class="tot"><td>total ∮</td><td>${fmtC(r.total)}</td></tr><tr class="tot"><td>2πi · Σ Res (dins)</td><td>${fmtC(r.residues)}</td></tr>`;
  }
  function minDist(v, z, R, eps) {
    const ps = G.CONTOUR.pieces(v, R, eps); let m = Infinity;
    for (const q of ps) for (let i = 0; i <= 200; i++) { const w = q.p.z(i / 200); m = Math.min(m, Math.hypot(w.re - z.re, w.im - z.im)); }
    return m;
  }
  const sched = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
  sR.addEventListener('input', sched); if (sE) sE.addEventListener('input', sched); draw();
}

function render(box, v, ctx) {
  box.innerHTML = '';
  if (!v) return;
  try {
    if (v.kind === 'lim') figLim(box, v);
    else if (v.kind === 'circle') { figCircle(box); figLim(box, v); }
    else if (v.kind === 'der') figDer(box, v, ctx);
    else if (v.kind === 'impl') figImpl(box, v);
    else if (v.kind === 'int') figInt(box, v, false);
    else if (v.kind === 'tfc') figInt(box, { f: v.f, a: v.a, b: v.a + 2 }, true);
    else if (v.kind === 'cx') figCx(box, v);
  } catch (e) { box.innerHTML = '<p class="cap">No s\'ha pogut dibuixar la figura.</p>'; console.error(e); }
}
G.FIG = { render, fmt, fmtC };
})(window);
