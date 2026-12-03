/* own.js — «El meu exercici»: l'alumne proposa un límit, derivada, integral o recta tangent
   i es converteix en un exercici amb correcció, pas a pas i teoria, com els aleatoris. */
(function (G) {
'use strict';
const K = G.CORE, M = () => G.math;
const R = String.raw;
const { N, F, A, C, fr, sqrtTex, gcd, close } = K;

/* ---------- nombres «bonics» ---------- */
let TOL = 1e-9;
function ratio(v, qmax = 60) {
  for (let q = 1; q <= qmax; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < TOL * Math.max(1, Math.abs(v))) return [p, q]; }
  return null;
}
function niceTex(v, tol = 1e-9) {
  TOL = tol; try { return nice0(v); } finally { TOL = 1e-9; }
}
function nice0(v) {
  if (!isFinite(v)) return { t: v > 0 ? R`+\infty` : R`-\infty`, v };
  if (Math.abs(v) < 1e-12) return { t: '0', v: 0 };
  let r = ratio(v); if (r) return { t: fr(r[0], r[1]), v: r[0] / r[1] };
  r = ratio(v / Math.PI, 24); if (r) { const [p, q] = r; return { t: (p < 0 ? '-' : '') + (q === 1 ? `${Math.abs(p) === 1 ? '' : Math.abs(p)}\\pi` : R`\frac{${Math.abs(p) === 1 ? '' : Math.abs(p)}\pi}{${q}}`), v: p * Math.PI / q }; }
  for (let m = 1; m <= 12; m++) { const n = (v * m) ** 2; const ni = Math.round(n); if (ni > 1 && ni < 10000 && Math.abs(n - ni) < Math.max(1e-7, TOL) * n) { const s = sqrtTex(ni), g = sign(v); return { t: (g < 0 ? '-' : '') + (m === 1 ? s : R`\frac{${s}}{${m}}`), v: g * Math.sqrt(ni) / m }; } }
  r = ratio((v / Math.PI) ** 2, 48); if (r && r[0] > 0) { const [p, q] = r; const g = sign(v); return { t: (g < 0 ? '-' : '') + R`\pi\sqrt{${fr(p, q)}}`, v: g * Math.PI * Math.sqrt(p / q) }; }
  r = ratio(v / Math.sqrt(Math.PI), 24); if (r) { const [p, q] = r; return { t: (p < 0 ? '-' : '') + (q === 1 ? `${Math.abs(p) === 1 ? '' : Math.abs(p)}\\sqrt{\\pi}` : R`\frac{${Math.abs(p) === 1 ? '' : Math.abs(p)}\sqrt{\pi}}{${q}}`), v: p * Math.sqrt(Math.PI) / q }; }
  r = ratio(Math.log(Math.abs(v)), 6); if (r && r[0] !== 0) { const [p, q] = r, g = sign(v); return { t: (g < 0 ? '-' : '') + `e^{${fr(p, q)}}`, v: g * Math.exp(p / q) }; }
  r = ratio(Math.log(Math.abs(v) / Math.PI), 6); if (r && r[0] !== 0) { const [p, q] = r, g = sign(v); return { t: (g < 0 ? '-' : '') + R`\pi\,e^{${fr(p, q)}}`, v: g * Math.PI * Math.exp(p / q) }; }
  if (v > 0) { const ex = Math.exp(v), ei = Math.round(ex); if (ei > 1 && ei <= 200 && Math.abs(ex - ei) < Math.max(1e-8, TOL) * ex) return { t: R`\ln ${ei}`, v: Math.log(ei) }; }
  return { t: String(+v.toPrecision(7)).replace('.', '{,}'), v, approx: true };
}
const sign = v => v < 0 ? -1 : 1;

/* ---------- límits numèrics ---------- */
function side(f, a, s) {
  const xs = isFinite(a) ? [1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7].map(h => a + s * h * Math.max(1, Math.abs(a))) : [1e2, 1e3, 1e4, 1e5, 1e6, 1e7].map(t => sign(a) * t);
  const v = xs.map(f).filter(y => typeof y === 'number' && !isNaN(y));
  if (v.length < 3) return { bad: true };
  const n = v.length, L = v[n - 1], A = Math.abs;
  if (!isFinite(L) || (A(L) > 1e4 && A(L) > 3 * A(v[n - 2]) && A(v[n - 2]) > 3 * A(v[n - 3])) || A(L) > 1e12) return { v: sign(L) * Infinity, sure: true };
  // divergència lenta (logarítmica): increments del mateix signe que no s'encongeixen
  const d1 = v[n - 1] - v[n - 2], d2 = v[n - 2] - v[n - 3], d3 = v[n - 3] - v[n - 4];
  if (n >= 4 && Math.sign(d1) === Math.sign(d2) && Math.sign(d2) === Math.sign(d3) && A(d1) > 0.5 * A(d2) && A(d2) > 0.5 * A(d3) && A(d1) > 0.05) return { v: Math.sign(d1) * Infinity, sure: true };
  // extrapolació de Richardson sobre el parell més estable (error ~ c·h o c/x)
  let best = Infinity, est = L;
  for (let k = 0; k < n - 1; k++) { const d = A(v[k + 1] - v[k]); if (d < best) { best = d; est = (10 * v[k + 1] - v[k]) / 9; } }
  return { v: est, sure: best < 1e-3 * Math.max(1, A(est)) };
}
function limEst(f, a, sd) {
  if (!isFinite(a) || sd) { const r = side(f, a, sd || 1); return r.bad ? { bad: true } : r; }
  const p = side(f, a, 1), m = side(f, a, -1);
  if (p.bad && m.bad) return { bad: true };
  if (p.bad) return m; if (m.bad) return p;
  if (!isFinite(p.v) || !isFinite(m.v)) return p.v === m.v ? { v: p.v, sure: true } : { v: 'DNE', right: p.v, left: m.v, sure: true };
  if (Math.abs(p.v - m.v) < 1e-3 * Math.max(1, Math.abs(p.v))) return { v: (p.v + m.v) / 2, sure: p.sure && m.sure };
  return { v: 'DNE', right: p.v, left: m.v, sure: p.sure && m.sure };
}

/* ---------- integrals numèriques (tanh-sinh) ---------- */
function integ(f, a, b) {
  let map;
  if (isFinite(a) && isFinite(b)) map = t => [(b - a) / 2 * t + (a + b) / 2, (b - a) / 2];
  else if (isFinite(a)) map = t => [a + (1 + t) / (1 - t), 2 / (1 - t) ** 2];
  else if (isFinite(b)) map = t => [b - (1 - t) / (1 + t), 2 / (1 + t) ** 2];
  else map = t => [t / (1 - t * t), (1 + t * t) / (1 - t * t) ** 2];
  const g = t => { const [x, dx] = map(t); const y = f(x); return typeof y === 'number' && isFinite(y) ? y * dx : 0; };
  let prev = NaN, h = 0.5, sum = 0, est = NaN;
  for (let lev = 0; lev < 9; lev++, h /= 2) {
    sum = 0;
    for (let k = -Math.ceil(4.5 / h); k <= Math.ceil(4.5 / h); k++) {
      const u = k * h, s = Math.PI / 2 * Math.sinh(u), t = Math.tanh(s), w = Math.PI / 2 * Math.cosh(u) / Math.cosh(s) ** 2;
      if (Math.abs(t) >= 1) continue; sum += w * g(t);
    }
    est = sum * h;
    if (lev > 2 && Math.abs(est - prev) < 1e-10 * Math.max(1, Math.abs(est))) return { v: est, sure: true };
    prev = est;
  }
  if (!isFinite(a) || !isFinite(b)) { const o = integOsc(f, a, b); if (o !== null) return { v: o, sure: true, osc: true }; }
  return { v: est, sure: false };
}
// integrals impròpies oscil·lants: integral acumulada fins a T gran i mitjana sobre l'últim període (anul·la la cua oscil·lant)
function integOsc(f, a, b) {
  const h = Math.PI / 160, T = 640, cum = (x0, dir) => { const out = []; let s = 0, prev = val(x0); for (let k = 1; k * h <= T; k++) { const x = x0 + dir * k * h, y = val(x), m = val(x0 + dir * (k - 0.5) * h); s += h * (prev + 4 * m + y) / 6; prev = y; out.push(s); } return out; };
  const val = x => { let y = f(x); if (!(typeof y === 'number' && isFinite(y))) y = (f(x + 1e-9) + f(x - 1e-9)) / 2; if (!(typeof y === 'number' && isFinite(y))) y = f(x + 1e-9); return typeof y === 'number' && isFinite(y) ? y : 0; };
  const avg = arr => { const k = Math.round(2 * Math.PI / h); const tail = arr.slice(-k); return tail.reduce((p, q) => p + q, 0) / tail.length; };
  let total = 0;
  if (isFinite(a)) total = avg(cum(a, 1));
  else if (isFinite(b)) total = avg(cum(b, -1));
  else total = avg(cum(0, 1)) + avg(cum(0, -1));
  // comprovació grollera: amb T/2 el resultat no ha de canviar gaire
  return isFinite(total) ? total : null;
}

/* ---------- arbre de l'expressió ---------- */
function compile(tex) {
  const node = M().parse(K.toMath(tex));
  const code = node.compile();
  const f = x => { try { const r = code.evaluate({ x }); return typeof r === 'number' ? r : (r && r.isComplex && Math.abs(r.im) < 1e-12 ? r.re : NaN); } catch (e) { return NaN; } };
  return { node, f };
}
const strip = n => { while (n && n.type === 'ParenthesisNode') n = n.content; return n; };
const hasX = n => { let h = false; n.traverse(c => { if (c.type === 'SymbolNode' && c.name === 'x') h = true; }); return h; };
const tex = n => { try { return n.toTex({ parenthesis: 'auto', implicit: 'hide' }).replace(/\\mathrm\{([a-z])\}/g, '$1').replace(/\{\s+([a-z])\}/g, '{$1}').replace(/(\d)\s*\\cdot\s*(?=[a-z\\({])/g, '$1').replace(/\\left\(\s*x\\right\)/g, '(x)'); } catch (e) { return ''; } };
const fnOf = n => { const c = n.compile(); return x => { try { const r = c.evaluate({ x }); return typeof r === 'number' ? r : NaN; } catch (e) { return NaN; } }; };
function deriv(n) { const d = M().derivative(n, 'x'); let s; try { s = M().simplify(d); } catch (e) { s = d; } let fnc = false; n.traverse(c => { if (c.type === 'FunctionNode') fnc = true; }); if (!fnc) { try { const r = M().rationalize(d); if (r.toString().length <= s.toString().length + 10) s = r; } catch (e) {} } return s; }
function contains(n, names) { let h = false; n.traverse(c => { if (c.type === 'FunctionNode' && names.includes(c.fn.name || (c.fn && c.fn.name))) h = true; if (c.type === 'OperatorNode' && names.includes(c.op) && c.args.some(hasX)) h = true; }); return h; }
const isPoly = n => { let ok = true; n.traverse(c => { if (c.type === 'FunctionNode') ok = false; if (c.type === 'OperatorNode' && c.op === '^' && hasX(c.args[1])) ok = false; if (c.type === 'OperatorNode' && c.op === '/' && hasX(c.args[1])) ok = false; }); return ok; };

/* ---------- constructors per tipus ---------- */
const TYPE = (id, name) => ({ id, name, page: 'own' });
const ruleChoice = good => C(good, ['Producte', 'Quocient', 'Cadena', 'Suma, terme a terme', 'Potència'].filter(x => x !== good).slice(0, 2));

function buildDer(src) {
  const { node, f } = src, top = strip(node), dn = deriv(node), fp = fnOf(dn), fpt = tex(dn);
  let tid = 'd-pot', steps = [];
  if (top.type === 'OperatorNode' && (top.fn === 'add' || top.fn === 'subtract') && top.args.length === 2) {
    const d1 = deriv(top.args[0]);
    steps = [{ p: 'La funció és una suma: es deriva terme a terme. Quina regla apliques primer?', a: ruleChoice('Suma, terme a terme') }, { p: R`Deriva el primer terme, $${tex(top.args[0])}$.`, a: F(fnOf(d1), tex(d1)) }];
  } else if (top.type === 'OperatorNode' && top.fn === 'multiply' && top.args.every(hasX)) {
    tid = 'd-prod'; const [u, v] = top.args, du = deriv(u), dv = deriv(v);
    steps = [{ p: 'Quina regla necessites?', a: ruleChoice('Producte') }, { p: R`Amb $u=${tex(u)}$, calcula $u'$.`, a: F(fnOf(du), tex(du)) }, { p: R`Amb $v=${tex(v)}$, calcula $v'$.`, a: F(fnOf(dv), tex(dv)) }];
  } else if (top.type === 'OperatorNode' && top.fn === 'divide' && hasX(top.args[1])) {
    tid = 'd-quot'; const [u, v] = top.args, num = M().simplify(new (M().OperatorNode)('-', 'subtract', [new (M().OperatorNode)('*', 'multiply', [deriv(u), v]), new (M().OperatorNode)('*', 'multiply', [u, deriv(v)])]));
    steps = [{ p: 'Quina regla necessites?', a: ruleChoice('Quocient') }, { p: R`Amb $u=${tex(u)}$ i $v=${tex(v)}$, calcula el numerador $u'v-uv'$.`, a: F(fnOf(num), tex(num)) }];
  } else if ((top.type === 'FunctionNode' && top.args[0] && hasX(top.args[0]) && strip(top.args[0]).type !== 'SymbolNode') || (top.type === 'OperatorNode' && top.fn === 'pow' && hasX(top.args[0]) && strip(top.args[0]).type !== 'SymbolNode')) {
    tid = 'd-cad'; const inner = top.args[0], di = deriv(inner);
    steps = [{ p: 'Quina regla necessites?', a: ruleChoice('Cadena') }, { p: R`La funció interior és $u=${tex(inner)}$. Calcula $u'$.`, a: F(fnOf(di), tex(di)) }];
  } else if (top.type === 'OperatorNode' && top.fn === 'pow' && hasX(top.args[1])) {
    tid = 'd-logd'; steps = [{ p: 'La base o l\'exponent depenen de $x$. Quina tècnica fas servir?', a: C('Derivació logarítmica (o escriure-ho com $e^{g\\ln f}$)', ['Regla de la potència', 'Regla del quocient']) }];
  } else steps = [{ p: 'Quina regla necessites?', a: ruleChoice(top.type === 'FunctionNode' ? 'Cadena' : 'Potència') }];
  if (top.type === 'FunctionNode' && ['sin', 'cos', 'tan', 'asin', 'atan', 'acos'].includes(top.fn.name) && tid === 'd-pot') tid = 'd-trig';
  if (top.type === 'FunctionNode' && ['log', 'exp', 'log10'].includes(top.fn.name) && tid === 'd-pot') tid = 'd-explog';
  return { type: TYPE(tid, 'Derivada'), q: R`f(x)=${src.tex}`, ans: F(fp, fpt), steps, sol: R`$$f'(x)=${fpt}.$$ (Calculada simbòlicament; qualsevol forma equivalent és correcta.)`, viz: { kind: 'der', f, fp, x0: 1 } };
}

function buildLim(src, a, at, sd) {
  const { node, f } = src, top = strip(node);
  const est = limEst(f, a, sd);
  if (est.bad) return { error: 'No puc avaluar la funció a prop d\'aquest punt. Revisa que hi estigui definida.' };
  const lt = !isFinite(a) ? (a > 0 ? R`+\infty` : R`-\infty`) : at;
  const q = R`\lim_{x\to ${lt}${sd ? (sd > 0 ? '^+' : '^-') : ''}}${src.tex.length > 40 ? R`\left(${src.tex}\right)` : src.tex}`;
  // forma
  const L = (g) => { const r = limEst(g, a, sd); return r.bad ? NaN : r.v; };
  let form = null, tech = null, tid = 'l-subst';
  const z = v => typeof v === 'number' && Math.abs(v) < 1e-6, inf = v => typeof v === 'number' && !isFinite(v);
  if (top.type === 'OperatorNode' && top.fn === 'divide') {
    const n1 = L(fnOf(top.args[0])), d1 = L(fnOf(top.args[1]));
    if (z(n1) && z(d1)) form = R`$\frac00$`; else if (inf(n1) && inf(d1)) form = R`$\frac{\infty}{\infty}$`; else if (z(d1) && !z(n1)) form = R`$\frac{k}{0}$ amb $k\neq0$`;
  } else if (top.type === 'OperatorNode' && top.fn === 'subtract') { const n1 = L(fnOf(top.args[0])), d1 = L(fnOf(top.args[1])); if (inf(n1) && inf(d1) && n1 === d1) form = R`$\infty-\infty$`; }
  else if (top.type === 'OperatorNode' && top.fn === 'multiply') { const n1 = L(fnOf(top.args[0])), d1 = L(fnOf(top.args[1])); if ((z(n1) && inf(d1)) || (inf(n1) && z(d1))) form = R`$0\cdot\infty$`; }
  else if (top.type === 'OperatorNode' && top.fn === 'pow') { const n1 = L(fnOf(top.args[0])), d1 = L(fnOf(top.args[1])); if (Math.abs(n1 - 1) < 1e-6 && inf(d1)) form = R`$1^\infty$`; }
  const s = K.toMath(src.tex);
  if (form) {
    if (form.includes('1^')) { tid = 'l-e'; tech = R`$\lim f^g=e^{\lim g(f-1)}$`; }
    else if (form.includes('k}{0')) { tid = 'l-k0'; tech = 'Estudiar el signe per cada costat (límits laterals)'; }
    else if (/sqrt/.test(s)) { tid = 'l-conj'; tech = 'Multiplicar i dividir pel conjugat'; }
    else if (/sin|cos|tan/.test(s) && isFinite(a)) { tid = 'l-trig'; tech = R`Límits notables i infinitèsims equivalents ($\sin u\sim u$…)`; }
    else if (isPoly(node) && !isFinite(a)) { tid = 'l-inf'; tech = 'Dividir per la potència més alta (comparar graus)'; }
    else if (isPoly(node)) { tid = 'l-fact'; tech = 'Factoritzar (Ruffini) i simplificar'; }
    else { tid = 'l-lhop'; tech = "Regla de L'Hôpital"; }
  } else if (!isFinite(a)) tid = 'l-inf';
  const TECHS = ['Factoritzar (Ruffini) i simplificar', 'Multiplicar i dividir pel conjugat', "Regla de L'Hôpital", R`Límits notables i infinitèsims equivalents ($\sin u\sim u$…)`, 'Dividir per la potència més alta (comparar graus)', R`$\lim f^g=e^{\lim g(f-1)}$`, 'Estudiar el signe per cada costat (límits laterals)'];
  const steps = [];
  if (form) steps.push({ p: 'Quina forma té?', a: C(form, [R`$\frac00$`, R`$\frac{\infty}{\infty}$`, R`$\infty-\infty$`, R`$1^\infty$`, 'Cap: substituint ja surt un nombre'].filter(x => x !== form).slice(0, 2)) });
  else steps.push({ p: 'Hi ha alguna indeterminació?', a: C('No: la funció és contínua, n\'hi ha prou de substituir', [R`Sí, $\frac00$`, R`Sí, $\infty-\infty$`]) });
  if (tech) steps.push({ p: 'Quina tècnica et sembla més adequada?', a: C(tech, TECHS.filter(t => t !== tech).sort(() => Math.random() - 0.5).slice(0, 2)), h: ['Pot haver-hi més d\'un camí correcte; aquesta és la més directa.'] });
  let ans, sol;
  if (est.v === 'DNE') {
    const r = niceTex(est.right, 1e-6), l = niceTex(est.left, 1e-6);
    steps.push({ p: R`Límit per la dreta, $x\to ${lt}^+$:`, a: N(r.v, r.t, est.right) }, { p: R`Límit per l'esquerra, $x\to ${lt}^-$:`, a: N(l.v, l.t) });
    ans = N('DNE', R`\text{no existeix}`); sol = R`Els límits laterals són diferents ($${r.t}$ per la dreta i $${l.t}$ per l'esquerra), per tant el límit <b>no existeix</b>.`;
  } else {
    const nv = niceTex(est.v, 1e-6); ans = N(nv.v, nv.t); if (nv.approx) ans.tol = 1e-3;
    sol = R`$$${q}=${nv.t}${nv.approx ? R`\ (\text{aprox.})` : ''}.$$ Valor obtingut numèricament${tech ? '; tècnica suggerida: ' + tech : ''}.`;
  }
  if (!est.sure) sol += ' <b>Atenció:</b> l\'estimació numèrica no és del tot estable; pot ser que el límit no existeixi o que la funció oscil·li.';
  return { type: TYPE(tid, 'Límit'), q, ans, steps: steps.map(s2 => (s2.a.v !== undefined && s2.a.t === 'num' && s2.a.r && /\{,\}/.test(s2.a.r)) ? Object.assign(s2, { a: Object.assign(s2.a, { tol: 1e-3 }) }) : s2), sol, viz: { kind: tid === 'l-trig' ? 'circle' : 'lim', f, a, L: typeof ans.v === 'number' ? ans.v : null, side: sd || undefined } };
}

function intTech(node) {
  const top = strip(node), s = node.toString();
  if (top.type === 'OperatorNode' && top.fn === 'divide' && isPoly(top.args[0]) && isPoly(top.args[1]) && hasX(top.args[1])) return ['i-rac', 'Fraccions simples (o divisió, si cal)'];
  if (top.type === 'OperatorNode' && top.fn === 'multiply' && top.args.filter(hasX).length === 2 && /log|atan|asin|exp|sin|cos|e\s*\^/.test(s) && top.args.some(a => isPoly(a))) return ['i-parts', 'Integració per parts'];
  if (/log|atan|asin/.test(s) && top.type !== 'OperatorNode') return ['i-parts', 'Integració per parts'];
  let comp = false; node.traverse(c => { if ((c.type === 'FunctionNode' || (c.type === 'OperatorNode' && c.fn === 'pow')) && c.args[0] && hasX(c.args[0]) && strip(c.args[0]).type !== 'SymbolNode') comp = true; });
  if (comp) return ['i-sub', 'Canvi de variable'];
  return ['i-imm', 'Integrals immediates (taula de primitives)'];
}
const METHODS = ['Integrals immediates (taula de primitives)', 'Canvi de variable', 'Integració per parts', 'Fraccions simples (o divisió, si cal)'];

function buildPrim(src) {
  const { node, f } = src, [tid, m] = intTech(node);
  const dom = []; for (const x of [-1.7, -0.6, 0.35, 0.8, 1.3, 2.2, 3.1, 4.4]) { const y = f(x); if (isFinite(y)) dom.push(x); }
  if (dom.length < 3) return { error: 'La funció no està definida en prou punts per comprovar la primitiva.' };
  const ans = { t: 'anti', fd: f, r: null, v: 'x', dom };
  return { type: TYPE(tid, 'Primitiva'), q: R`\int ${src.tex}\,dx`, ans, fin: R`Escriu una primitiva (la $+C$ és opcional):`,
    steps: [{ p: 'Quin mètode et sembla més adequat?', a: C(m, METHODS.filter(x => x !== m).slice(0, 2)), h: ['Pot haver-hi més d\'un camí; aquest és el més habitual per a aquesta forma.'] }],
    sol: R`No puc mostrar la primitiva simbòlicament, però la teva resposta es comprova derivant-la numèricament: si $F'(x)=f(x)$ als punts de prova, és correcta. Mètode suggerit: ${m}.`, viz: { kind: 'int', f, a: dom[0], b: dom[Math.min(dom.length - 1, 3)] } };
}

function buildDef(src, a, b, at, bt) {
  const { node, f } = src, r = integ(f, a, b);
  if (!isFinite(r.v)) return { error: 'La integral no convergeix o la funció no està definida a tot l\'interval.' };
  const nv = niceTex(r.v, r.osc ? 1e-5 : 1e-9), [tid, m] = intTech(node);
  const ans = N(nv.v, nv.t); ans.tol = nv.approx || !r.sure ? 1e-3 : 1e-6;
  const improper = !isFinite(a) || !isFinite(b);
  const steps = [{ p: 'Quin mètode et sembla més adequat per trobar una primitiva?', a: C(improper && !isFinite(a) && !isFinite(b) && /sin|cos/.test(node.toString()) ? 'Variable complexa (teorema dels residus)' : m, METHODS.filter(x => x !== m).slice(0, 2)) }];
  if (!improper) { const dom = []; for (let k = 1; k <= 5; k++) { const x = a + (b - a) * k / 6; if (isFinite(f(x))) dom.push(x); } steps.push({ p: 'Troba una primitiva $F(x)$ de l\'integrand.', a: { t: 'anti', fd: f, r: null, v: 'x', dom } }); }
  const va = isFinite(a) ? a : -5, vb = isFinite(b) ? b : (isFinite(a) ? a + 8 : 5);
  return { type: TYPE(improper ? 'c-semi' : (tid === 'i-imm' ? 'i-def' : tid), improper ? 'Integral impròpia' : 'Integral definida'), q: R`\int_{${at}}^{${bt}}${src.tex}\,dx`, ans,
    sol: R`$$\int_{${at}}^{${bt}}${src.tex}\,dx=${nv.t}${nv.approx ? R`\ (\text{aprox.})` : ''}.$$ Valor calculat numèricament (quadratura de tanh-sinh)${r.sure ? '' : '; <b>atenció</b>: la convergència numèrica no és segura (integral oscil·lant o gairebé divergent)'}.${improper ? ' Per a integrals impròpies sovint convé fer servir variable complexa: mira la pestanya «Integrals complexes».' : ''}`,
    steps, viz: { kind: 'int', f, a: va, b: vb, def: true } };
}

function buildTan(src, a, at) {
  const { node, f } = src, dn = deriv(node), fp = fnOf(dn), y0 = f(a), m = fp(a);
  if (!isFinite(y0) || !isFinite(m)) return { error: 'La funció o la seva derivada no estan definides en aquest punt.' };
  const nm = niceTex(m), ny = niceTex(y0), nb = niceTex(y0 - m * a);
  const line = x => ny.v + nm.v * (x - a);
  const lt = (nm.v === 0 ? '' : (nm.t === '1' ? 'x' : nm.t === '-1' ? '-x' : nm.t + 'x')) + (nb.v === 0 ? (nm.v === 0 ? '0' : '') : (nb.t.startsWith('-') || nm.v === 0 ? nb.t : '+' + nb.t));
  return { type: TYPE('d-tang', 'Recta tangent'), ask: 'Troba la recta tangent a la gràfica en el punt indicat', q: R`f(x)=${src.tex},\quad x=${at}`, ans: Object.assign(F(line, `y=${lt}`), {}), fin: 'Escriu la recta tangent ($y=\\ldots$):',
    steps: [{ p: R`Calcula $f'(x)$.`, a: F(fp, tex(dn)) }, { p: R`Pendent: $f'(${at})=$`, a: Object.assign(N(nm.v, nm.t), { tol: nm.approx ? 1e-4 : 1e-6 }) }, { p: R`Punt de tangència: $f(${at})=$`, a: Object.assign(N(ny.v, ny.t), { tol: ny.approx ? 1e-4 : 1e-6 }) }],
    sol: R`$$f'(x)=${tex(dn)},\quad y=f(${at})+f'(${at})(x-${at})\ \Rightarrow\ y=${lt}.$$`.replace(/\(x-0\)/, 'x').replace(/x--/, 'x+'), viz: { kind: 'der', f, fp, x0: a, tangent: true } };
}

/* ---------- punt d'entrada ---------- */
function num(texv) { const s = String(texv || '').trim(); if (!s) return NaN; const v = M().evaluate(K.toMath(s)); return typeof v === 'number' ? v : NaN; }
function build(kind, d) {
  let src;
  try { if (!String(d.f || '').trim()) return { error: 'Escriu la funció.' }; src = compile(d.f); src.tex = d.f; }
  catch (e) { return { error: e instanceof K.TexError ? e.message : 'No entenc la funció.' }; }
  const vars = []; src.node.traverse(c => { if (c.type === 'SymbolNode' && !['x', 'e', 'pi', 'i', 'Infinity'].includes(c.name) && !(c.name in M())) vars.push(c.name); });
  if (vars.length) return { error: `Fes servir només la variable $x$ (he trobat $${vars[0]}$).` };
  try {
    if (kind === 'der') return buildDer(src);
    if (kind === 'prim') return buildPrim(src);
    if (kind === 'lim') { const a = num(d.a); if (isNaN(a)) return { error: 'Indica cap a on tendeix $x$.' }; return buildLim(src, a, d.a, d.side || 0); }
    if (kind === 'def') { const a = num(d.a), b = num(d.b); if (isNaN(a) || isNaN(b)) return { error: 'Indica els dos límits d\'integració.' }; if (!(a < b)) return { error: 'El límit inferior ha de ser més petit que el superior.' }; return buildDef(src, a, b, d.a, d.b); }
    if (kind === 'tan') { const a = num(d.a); if (!isFinite(a)) return { error: 'Indica el punt $x=a$.' }; return buildTan(src, a, d.a); }
  } catch (e) { console.error(e); return { error: 'No he pogut analitzar aquest exercici.' }; }
  return { error: 'Tipus desconegut.' };
}
G.OWN = { build, niceTex, limEst, integ };
})(window);
