/* core.js — atzar, format TeX, nombres complexos, lector LaTeX→math.js i corrector de respostes */
(function (G) {
'use strict';
/* ---------- atzar ---------- */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let v; do { v = ri(a, b); } while (v === 0); return v; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const byLvl = (lvl, a, b, c) => lvl === 1 ? a : lvl === 2 ? b : c;

/* ---------- format TeX ---------- */
// fracció reduïda p/q
function fr(p, q = 1) {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q) || 1; p /= g; q /= g;
  if (q === 1) return String(p);
  return (p < 0 ? '-' : '') + `\\frac{${Math.abs(p)}}{${q}}`;
}
// terme amb coeficient racional k=p/q: signe + coeficient + cos
function term(p, q, body, first) {
  if (p === 0) return '';
  const neg = (p < 0) !== (q < 0); p = Math.abs(p); q = Math.abs(q);
  const g = gcd(p, q); p /= g; q /= g;
  let c;
  if (!body) c = q === 1 ? String(p) : `\\frac{${p}}{${q}}`;
  else if (q === 1) c = (p === 1 ? '' : String(p)) + body;
  else c = `\\frac{${p === 1 ? '' : p}${body}}{${q}}`;
  return (neg ? '-' : first ? '' : '+') + c;
}
// suma de termes [[p,q,body],...]
function sum(ts) {
  let s = '';
  for (const t of ts) { const x = term(t[0], t[1] === undefined ? 1 : t[1], t[2] || '', s === ''); s += x; }
  return s || '0';
}
// polinomi amb coeficients enters (grau alt → baix)
function poly(c, v = 'x') {
  const n = c.length - 1;
  return sum(c.map((k, i) => { const p = n - i; return [k, 1, p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`]; }));
}
const polyF = c => x => c.reduce((s, k) => s * x + k, 0);
const xm = (r, v = 'x') => r === 0 ? v : r > 0 ? `${v}-${r}` : `${v}+${-r}`;   // x - r
const xp = (s, v = 'x') => xm(-s, v);                                         // x + s
const pm = k => k < 0 ? `-${-k}` : `+${k}`;                                     // +k / -k
const dec = v => String(+v.toFixed(4)).replace('.', '{,}');
const cf = (k, body) => (k === 1 ? '' : k === -1 ? '-' : String(k)) + body;   // coeficient enter davant d'un cos
// arrel simplificada k√m
function sqrtTex(n) {
  let k = 1, m = n;
  for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
  return m === 1 ? String(k) : (k === 1 ? '' : k) + `\\sqrt{${m}}`;
}

/* ---------- nombres complexos ---------- */
const cx = (re, im = 0) => ({ re, im });
const cadd = (a, b) => cx(a.re + b.re, a.im + b.im);
const csub = (a, b) => cx(a.re - b.re, a.im - b.im);
const cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const cscale = (a, k) => cx(a.re * k, a.im * k);
const cexp = a => { const e = Math.exp(a.re); return cx(e * Math.cos(a.im), e * Math.sin(a.im)); };
const cabs = a => Math.hypot(a.re, a.im);
const carg = (a, cut0) => { let t = Math.atan2(a.im, a.re); if (cut0 && t < 0) t += 2 * Math.PI; return t; };
const clog = (a, cut0) => cx(Math.log(cabs(a)), carg(a, cut0));
const cpow = (a, al, cut0) => cabs(a) === 0 ? cx(0) : cexp(cscale(clog(a, cut0), al));
const csin = a => cx(Math.sin(a.re) * Math.cosh(a.im), Math.cos(a.re) * Math.sinh(a.im));
const ccos = a => cx(Math.cos(a.re) * Math.cosh(a.im), -Math.sin(a.re) * Math.sinh(a.im));
const ccosh = a => ccos(cx(-a.im, a.re));
const cpolar = (r, t) => cx(r * Math.cos(t), r * Math.sin(t));
const I = cx(0, 1);

/* ---------- lector LaTeX (MathLive) → expressió math.js ---------- */
const FUN = { sin: 'sin', cos: 'cos', tan: 'tan', tg: 'tan', cot: 'cot', cotg: 'cot', sec: 'sec', csc: 'csc', cosec: 'csc',
  arcsin: 'asin', arcsen: 'asin', arccos: 'acos', arctan: 'atan', arctg: 'atan', sinh: 'sinh', cosh: 'cosh', tanh: 'tanh',
  sh: 'sinh', ch: 'cosh', th: 'tanh', ln: 'log', log: 'log10', exp: 'exp', sen: 'sin' };
const INV = { sin: 'asin', cos: 'acos', tan: 'atan' };
const WORDS = Object.keys(FUN).concat(['pi', 'sqrt']).sort((a, b) => b.length - a.length);
class TexError extends Error {}
const DNE = 'DNE';
const SIGN = 'Gairebé: només falla el signe.';

function isDNE(tex) {
  const s = String(tex).replace(/\\(text|mathrm|operatorname|mathit)\{([^}]*)\}/g, '$2').replace(/[\s{}\\]|,/g, '').toLowerCase();
  return /^(noexisteix|noexiste|nexists|∄|dne|ne)$/.test(s);
}
function prep(t) {
  t = String(t);
  if (t.includes('=')) t = t.slice(t.lastIndexOf('=') + 1);
  t = t.replace(/\\(displaystyle|textstyle|limits|nolimits)/g, '')
    .replace(/\\left\./g, '').replace(/\\right\./g, '')
    .replace(/\\(,|;|:|!|quad|qquad|thinspace|medspace|thickspace) ?/g, ' ').replace(/~/g, ' ')
    .replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2')
    .replace(/\\dfrac|\\tfrac|\\cfrac/g, '\\frac')
    .replace(/\\placeholder(\[[^\]]*\])?\{\}/g, '\\placeholder');
  t = t.replace(/\+\s*(C|k|K|\\mathrm\{C\}|\\text\{C\})\s*$/, '');
  return t.trim();
}
function tokenize(s) {
  const T = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '\\') {
      let j = i + 1;
      if (/[a-zA-Z]/.test(s[j])) { while (j < s.length && /[a-zA-Z]/.test(s[j])) j++; T.push({ t: 'cmd', v: s.slice(i + 1, j) }); i = j; continue; }
      const ch = s[j]; i = j + 1;
      if (ch === '{') T.push({ t: 'op', v: '(' }); else if (ch === '}') T.push({ t: 'op', v: ')' });
      else if (ch === '|') T.push({ t: 'op', v: '|' });
      continue;
    }
    if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; T.push({ t: 'num', v: s.slice(i, j) }); i = j; continue; }
    if (/[a-zA-Z]/.test(c)) { T.push({ t: 'id', v: c }); i++; continue; }
    if (c === 'π') { T.push({ t: 'cmd', v: 'pi' }); i++; continue; }
    if (c === '∞') { T.push({ t: 'cmd', v: 'infty' }); i++; continue; }
    if (c === '·' || c === '×') { T.push({ t: 'op', v: '*' }); i++; continue; }
    if (c === '−') { T.push({ t: 'op', v: '-' }); i++; continue; }
    T.push({ t: 'op', v: c }); i++;
  }
  return T.map(t => t.t === 'cmd' && (t.v === 'cdot' || t.v === 'times' || t.v === 'ast') ? { t: 'op', v: '*' } : t);
}
function toMath(tex) {
  const T = tokenize(prep(tex)); let p = 0, abs = 0;
  if (!T.length) throw new TexError('Escriu una resposta.');
  const is = (t, v) => p < T.length && T[p].t === t && (v === undefined || T[p].v === v);
  const want = (t, v) => { if (!is(t, v)) throw new TexError('Falta tancar un parèntesi o una clau.'); p++; };
  const word = () => { // paraula de funció escrita amb lletres soltes
    let s = ''; for (let k = p; k < T.length && T[k].t === 'id'; k++) s += T[k].v;
    for (const w of WORDS) if (s.startsWith(w)) return w;
    return null;
  };
  function starts() {
    if (p >= T.length) return false;
    const t = T[p];
    if (t.t === 'num' || t.t === 'id') return true;
    if (t.t === 'op') return t.v === '(' || t.v === '[' || t.v === '{' || (t.v === '|' && abs === 0);
    if (t.t === 'cmd') return t.v !== 'right' && t.v !== 'to';
    return false;
  }
  function expr() {
    let o = term();
    while (is('op', '+') || is('op', '-')) { const s = T[p++].v; o += s + term(); }
    return o;
  }
  function term() {
    let neg = false;
    while (is('op', '+') || is('op', '-')) { if (T[p++].v === '-') neg = !neg; }
    let o = power();
    for (;;) {
      if (is('op', '*')) { p++; o = `(${o})*(${signed()})`; continue; }
      if (is('op', '/')) { p++; o = `(${o})/(${signed()})`; continue; }
      if (starts()) { o = `(${o})*(${power()})`; continue; }
      break;
    }
    return neg ? `-(${o})` : o;
  }
  function signed() { if (is('op', '-')) { p++; return `-(${power()})`; } if (is('op', '+')) p++; return power(); }
  function group() {
    if (is('op', '{')) { p++; const e = expr(); want('op', '}'); return e; }
    if (is('op', '(')) { p++; const e = expr(); want('op', ')'); return e; }
    if (is('num')) { const v = T[p].v; if (v.length > 1 && !v.includes('.')) { T[p].v = v.slice(1); return v[0]; } p++; return v; }
    return primary();
  }
  function power() {
    let b = primary();
    for (;;) {
      if (is('op', '^')) { p++; const e = group(); b = `(${b})^(${e})`; continue; }
      if (is('op', '_')) { p++; group(); continue; }
      if (is('op', "'")) throw new TexError("Escriu l'expressió, no la notació f'.");
      if (is('op', '!')) { p++; b = `factorial(${b})`; continue; }
      break;
    }
    return b;
  }
  function fun(name) {
    let pw = null, base = null;
    for (;;) {
      if (is('op', '^')) { p++; pw = group(); continue; }
      if (is('op', '_')) { p++; base = group(); continue; }
      break;
    }
    let f = FUN[name] || name;
    if (pw !== null && /^\(?-\(?1\)?\)?$/.test(pw.replace(/\s/g, '')) && INV[f]) { f = INV[f]; pw = null; }
    let arg;
    if (is('op', '(') || is('op', '[') || is('op', '{') || is('cmd', 'left')) arg = primary();
    else {
      if (!starts()) throw new TexError(`Falta l'argument de ${name}.`);
      arg = power();
      while (p < T.length && (is('num') || (is('id') && !word()) || is('cmd', 'pi') || is('cmd', 'sqrt') || is('cmd', 'frac'))) arg = `(${arg})*(${power()})`;
    }
    let o = base !== null && f === 'log10' ? `log(${arg},${base})` : `${f}(${arg})`;
    return pw !== null ? `(${o})^(${pw})` : o;
  }
  function primary() {
    if (p >= T.length) throw new TexError('Expressió incompleta.');
    if (is('id')) {
      const w = word();
      if (w) { p += w.length; if (w === 'pi') return 'pi'; if (w === 'sqrt') return `sqrt(${group()})`; return fun(w); }
    }
    const t = T[p++];
    if (t.t === 'num') return t.v;
    if (t.t === 'id') return t.v;
    if (t.t === 'op') {
      if (t.v === '(') { const e = expr(); want('op', ')'); return `(${e})`; }
      if (t.v === '[') { const e = expr(); want('op', ']'); return `(${e})`; }
      if (t.v === '{') { const e = expr(); want('op', '}'); return `(${e})`; }
      if (t.v === '|') { abs++; const e = expr(); abs--; want('op', '|'); return `abs(${e})`; }
      throw new TexError(`No esperava «${t.v}».`);
    }
    const c = t.v;
    if (c === 'left') {
      const d = T[p++]; const dv = d && (d.v === 'vert' || d.v === 'lvert' ? '|' : d.v);
      if (dv === '|') abs++;
      const e = expr();
      if (dv === '|') abs--;
      want('cmd', 'right'); p++;
      return dv === '|' ? `abs(${e})` : `(${e})`;
    }
    if (c === 'frac') { const a = group(), b = group(); return `((${a})/(${b}))`; }
    if (c === 'sqrt') {
      if (is('op', '[')) { p++; const n = expr(); want('op', ']'); const a = group(); return `nthRoot(${a},${n})`; }
      return `sqrt(${group()})`;
    }
    if (c === 'pi') return 'pi';
    if (c === 'infty' || c === 'infin') return 'Infinity';
    if (c === 'exponentialE' || c === 'e') return 'e';
    if (c === 'imaginaryI' || c === 'imath') return 'i';
    if (c === 'placeholder') throw new TexError('Hi ha una casella buida.');
    if (c === 'nexists') throw new TexError('DNE');
    if (c === 'mathrm' || c === 'operatorname' || c === 'mathit' || c === 'text' || c === 'textrm') {
      want('op', '{'); let w = ''; while (is('id') || is('num')) w += T[p++].v; want('op', '}');
      if (w === 'e') return 'e'; if (w === 'i') return 'i';
      if (FUN[w]) return fun(w);
      if (/^[a-zA-Z]$/.test(w)) return w;
      throw new TexError(`No reconec «${w}».`);
    }
    if (FUN[c]) return fun(c);
    if (c === 'lvert' || c === 'vert') { abs++; const e = expr(); abs--; p++; return `abs(${e})`; }
    if (c === 'mathbb' || c === 'mathbf') return group();
    throw new TexError(`No reconec \\${c}.`);
  }
  const out = expr();
  if (p < T.length) throw new TexError(T[p].t === 'op' && T[p].v === '=' ? 'Escriu només el resultat.' : 'No entenc una part de l\'expressió.');
  return out;
}

/* ---------- especificacions de resposta ---------- */
const N = (v, r) => ({ t: 'num', v, r: r === undefined ? String(v) : r });
const F = (f, r, o = {}) => ({ t: 'fn', f, r, dom: o.dom, v: o.v || 'x' });
const A = (f, r, o = {}) => ({ t: 'anti', f, r, dom: o.dom, v: o.v || 'x' });
const C = (good, bad, why = []) => ({ t: 'choice', o: [good, ...bad], ok: 0, w: ['', ...why] });
const DEF = [-1.7, -0.6, 0.35, 1.3, 2.2, 3.1];
const POS = [0.35, 0.8, 1.3, 2.1, 3.7, 5.2];
const toC = v => (v && typeof v === 'object') ? cx(v.re, v.im || 0) : cx(v, 0);
const close = (a, b, tol = 1e-6) => {
  if (typeof b === 'number' && !isFinite(b)) return a === b;
  const A_ = toC(a), B_ = toC(b);
  return Math.abs(A_.re - B_.re) <= tol * Math.max(1, Math.abs(B_.re), Math.abs(B_.im)) &&
         Math.abs(A_.im - B_.im) <= tol * Math.max(1, Math.abs(B_.re), Math.abs(B_.im));
};
const numVal = v => (typeof v === 'number') ? v : (v && v.isComplex) ? (Math.abs(v.im) < 1e-12 ? v.re : cx(v.re, v.im)) : NaN;
const okVal = v => typeof v === 'number' ? !isNaN(v) : (v && isFinite(v.re) && isFinite(v.im));

function check(spec, tex) {
  const M = G.math;
  if (!M) return { ok: false, err: "No s'ha pogut carregar el motor de càlcul." };
  if (!String(tex).trim()) return { ok: false, err: 'Escriu una resposta.' };
  if (spec.t === 'num' && spec.v === DNE) return { ok: isDNE(tex) };
  if (isDNE(tex)) return { ok: false };
  let js;
  try { js = toMath(tex); } catch (e) { if (e.message === 'DNE') return { ok: false }; return { ok: false, err: e instanceof TexError ? e.message : "No entenc l'expressió." }; }
  let code;
  try { code = M.compile(js); } catch (e) { return { ok: false, err: "No entenc l'expressió." }; }
  if (spec.t === 'num') {
    let v; try { v = numVal(code.evaluate({})); } catch (e) { return { ok: false, err: /Undefined symbol/.test(e.message) ? 'Ha de ser un nombre, sense variables.' : "No puc calcular aquesta expressió." }; }
    if (!okVal(v) && !(typeof v === 'number' && !isFinite(v))) return { ok: false, err: 'Ha de ser un nombre.' };
    // a la PAU cal el valor exacte: si escriu decimals d'un resultat que no és un decimal curt, s'avisa
    const usesDec = /\d(?:\.|\{,\}|,)\d/.test(tex), shortDec = typeof spec.v === 'number' && Math.abs(spec.v * 1e4 - Math.round(spec.v * 1e4)) < 1e-7;
    if (usesDec && !shortDec && !spec.tol && close(v, spec.v, 2e-3)) return { ok: false, hint: "Gairebé: el valor numèric hi és, però dona'l exacte (fracció, arrel, π, e…), com a la PAU." };
    if (close(v, spec.v, spec.tol || 1e-6)) return { ok: true };
    const neg = typeof spec.v === 'number' ? -spec.v : cx(-spec.v.re, -spec.v.im);
    if (close(v, neg)) return { ok: false, hint: SIGN };
    return { ok: false };
  }
  const raw = spec.dom || DEF;
  if (spec.fd) { // primitiva sense fórmula de referència: es deriva numèricament la resposta
    let n = 0;
    for (const x of raw) {
      const y = spec.fd(x); if (typeof y !== 'number' || !isFinite(y)) continue;
      const ev = t => { try { return numVal(code.evaluate({ [spec.v]: t })); } catch (e) { return NaN; } };
      const h = 1e-5 * Math.max(1, Math.abs(x)), d = (ev(x + h) - ev(x - h)) / (2 * h);
      if (typeof d !== 'number' || !isFinite(d)) { try { code.evaluate({ [spec.v]: x }); } catch (e) { return { ok: false, err: /Undefined symbol/.test(e.message) ? `Fes servir només ${spec.v} com a variable.` : "No puc avaluar l'expressió." }; } return { ok: false }; }
      if (Math.abs(d - y) > 1e-4 * Math.max(1, Math.abs(y))) return Math.abs(d + y) <= 1e-4 * Math.max(1, Math.abs(y)) ? { ok: false, hint: SIGN } : { ok: false };
      n++;
    }
    return { ok: n > 0 };
  }
  let n = 0, d0 = null, bad = false, sg = 0, rat = [];
  for (const q of raw) {
    const sc = typeof q === 'number' ? { [spec.v]: q } : q;
    let rv; try { rv = typeof q === 'number' ? spec.f(q) : spec.f(sc); } catch (e) { rv = NaN; }
    if (typeof rv !== 'number' || !isFinite(rv)) continue;
    let uv;
    try { uv = numVal(code.evaluate(Object.assign({}, sc))); }
    catch (e) { return { ok: false, err: /Undefined symbol/.test(e.message) ? `Fes servir només ${Object.keys(sc).map(k => k).join(' i ')} com a variable.` : "No puc avaluar l'expressió." }; }
    if (typeof uv !== 'number' || !isFinite(uv)) return { ok: false };
    if (spec.t === 'fn') { if (!close(uv, rv, 1e-6)) bad = true; if (close(uv, -rv, 1e-6)) sg++; if (Math.abs(rv) > 1e-9) rat.push(uv / rv); }
    else { const d = uv - rv; if (d0 === null) d0 = d; else if (Math.abs(d - d0) > 1e-6 * Math.max(1, Math.abs(rv), Math.abs(uv))) bad = true; rat.push(uv + rv); }
    n++;
  }
  if (!n) return { ok: false };
  if (!bad) return { ok: true };
  if (spec.t === 'fn' && sg === n) return { ok: false, hint: SIGN };
  if (spec.t === 'anti' && rat.length > 1 && rat.every(r => Math.abs(r - rat[0]) < 1e-6 * Math.max(1, Math.abs(r)))) return { ok: false, hint: SIGN };
  if (spec.t === 'fn' && rat.length > 1 && rat.every(r => Math.abs(r - rat[0]) < 1e-6 * Math.max(1, Math.abs(r))) && Math.abs(rat[0]) > 1e-9) return { ok: false, hint: 'Gairebé: la forma és bona, però hi sobra o hi falta un factor constant. Revisa els coeficients (o la derivada de la funció interior).' };
  return { ok: false };
}
// avalua una expressió escrita per l'alumne com a funció d'x (per a les gràfiques)
function userFn(tex, v = 'x') {
  try { const c = G.math.compile(toMath(tex)); return x => { try { const r = numVal(c.evaluate({ [v]: x })); return typeof r === 'number' ? r : NaN; } catch (e) { return NaN; } }; }
  catch (e) { return null; }
}

/* ---------- integració numèrica ---------- */
function simpson(f, a, b, n = 400) {
  if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return s * h / 3;
}
// integral complexa sobre un camí z(t), t∈[0,1], amb derivada dz(t)
function cpath(f, z, dz, n = 600) {
  if (n % 2) n++; let s = cx(0), h = 1 / n;
  for (let i = 0; i <= n; i++) { const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; const t = i * h; s = cadd(s, cscale(cmul(f(z(t)), dz(t)), w)); }
  return cscale(s, h / 3);
}
const seg = (a, b) => ({ z: t => cadd(a, cscale(csub(b, a), t)), dz: () => csub(b, a), kind: 'line', a, b });
const arc = (c, r, t0, t1) => ({ z: t => cadd(c, cpolar(r, t0 + (t1 - t0) * t)), dz: t => cmul(cx(0, t1 - t0), cpolar(r, t0 + (t1 - t0) * t)), kind: 'arc', c, r, t0, t1 });

G.CORE = { ri, nz, pick, shuffle, gcd, byLvl, fr, dec, term, sum, poly, polyF, xm, xp, pm, cf, sqrtTex,
  cx, cadd, csub, cmul, cdiv, cscale, cexp, cabs, carg, clog, cpow, csin, ccos, ccosh, cpolar, I,
  toMath, isDNE, TexError, DNE, N, F, A, C, DEF, POS, check, close, userFn, simpson, cpath, seg, arc };
})(typeof window !== 'undefined' ? window : globalThis);
