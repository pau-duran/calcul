/* gen-int.js — generadors d'integrals (batxillerat) */
(function (G) {
'use strict';
const { ri, nz, pick, fr, dec, sum, term, poly, polyF, xm, xp, pm, cf, N, F, A, C, POS, simpson } = G.CORE;
const fac = r => r === 0 ? 'x' : `(${xm(r)})`;
const R = String.raw;
const T = G.TYPES = G.TYPES || [];
const E = Math.E, PI = Math.PI;
const ind = (q, Fn, Ft, f, steps, sol, o = {}) => ({ q: R`\int ${q}\,dx`, ans: A(Fn, Ft + '+C', { dom: o.dom }), steps, sol: sol || R`$$\int ${q}\,dx=${Ft}+C.$$`, viz: { kind: 'int', f, a: o.a !== undefined ? o.a : (o.dom ? o.dom[0] : 0), b: o.b !== undefined ? o.b : (o.dom ? o.dom[0] + 2 : 2), F: Fn } });
// integral d'un polinomi (coeficients grau alt→baix) → coeficients racionals [p,q]
const polyInt = c => { const n = c.length - 1; return c.map((k, i) => [k, n - i + 1]); };
const polyIntT = c => sum(polyInt(c).map(([p, q]) => [p, q, q === 1 ? 'x' : `x^{${q}}`]));
const polyIntF = c => x => polyInt(c).reduce((s, [p, q]) => s + p / q * x ** q, 0);

/* 1. Immediates */
T.push({ id: 'i-imm', page: 'int', name: 'Immediates', desc: 'Taula de primitives: potències, $\\frac1x$, $e^x$, $\\sin$, $\\cos$…',
make(lvl) {
  if (lvl === 1) {
    const c = [ri(-4, 4), nz(-6, 6), ri(-6, 6), ri(-8, 8)].slice(Math.random() < 0.5 ? 1 : 0); if (c[0] === 0) c[0] = 3;
    const q = `(${poly(c)})`, lead = c[0], n = c.length - 1;
    return ind(q, polyIntF(c), polyIntT(c), polyF(c), [{ p: R`Primitiva de $${poly([lead, ...Array(n).fill(0)])}$:`, a: A(x => lead / (n + 1) * x ** (n + 1), term(lead, n + 1, `x^{${n + 1}}`, true)), h: [R`$\int x^n\,dx=\frac{x^{n+1}}{n+1}$`] }]);
  }
  if (lvl === 2) {
    const a = nz(-3, 3) * 3, b = nz(-5, 5), c = nz(-4, 4);
    const q = '(' + sum([[a, 1, R`\sqrt{x}`]]) + (b > 0 ? '+' : '-') + R`\frac{${Math.abs(b)}}{x}` + sum([[c, 1, 'e^{x}']]).replace(/^(?=[^-])/, '+') + ')';
    const Fn = x => 2 * a / 3 * x ** 1.5 + b * Math.log(x) + c * Math.exp(x);
    const Ft = sum([[2 * a, 3, 'x^{3/2}'], [b, 1, R`\ln|x|`], [c, 1, 'e^{x}']]);
    return ind(q, Fn, Ft, x => a * Math.sqrt(x) + b / x + c * Math.exp(x),
      [{ p: R`Primitiva de $${cf(a, R`\sqrt{x}`)}$ (escriu l'arrel com a potència):`, a: A(x => 2 * a / 3 * x ** 1.5, term(2 * a, 3, 'x^{3/2}', true), { dom: POS }) },
        { p: R`Primitiva de $\frac{1}{x}$:`, a: C(R`$\ln|x|$`, [R`$-\frac{1}{x^2}$`, R`$\frac{x^0}{0}$`], ['Això és la derivada, no la primitiva.', 'La regla de la potència no val per a $n=-1$.']) }], null, { dom: POS, a: 0.5, b: 3 });
  }
  const k = ri(2, 6), a = nz(-4, 4), b = nz(-4, 4);
  if (Math.random() < 0.5) {
    const q = R`\left(\frac{${a}}{1+x^2}${pm(b)}\cos x\right)`.replace('{-', '{-');
    return ind(q, x => a * Math.atan(x) + b * Math.sin(x), sum([[a, 1, R`\arctan x`], [b, 1, R`\sin x`]]), x => a / (1 + x * x) + b * Math.cos(x),
      [{ p: R`Primitiva de $\frac{1}{1+x^2}$:`, a: C(R`$\arctan x$`, [R`$\ln(1+x^2)$`, R`$\arcsin x$`], ['La derivada de $\\ln(1+x^2)$ és $\\frac{2x}{1+x^2}$.', 'La derivada d\'$\\arcsin x$ és $\\frac{1}{\\sqrt{1-x^2}}$.']) }]);
  }
  const q = R`\left(${k}^{x}${pm(b)}\frac{1}{\cos^2 x}\right)`;
  return ind(q, x => k ** x / Math.log(k) + b * Math.tan(x), R`\frac{${k}^{x}}{\ln ${k}}` + sum([[b, 1, R`\tan x`]]).replace(/^(?=[^-])/, '+'), x => k ** x + b / Math.cos(x) ** 2,
    [{ p: R`Primitiva de $${k}^x$:`, a: A(x => k ** x / Math.log(k), R`\frac{${k}^x}{\ln ${k}}`) }, { p: R`Primitiva de $\frac{1}{\cos^2x}$:`, a: C(R`$\tan x$`, [R`$-\tan x$`, R`$\frac{1}{\sin^2 x}$`]) }], null, { dom: [-1.2, -0.6, 0.2, 0.7, 1.3], a: -1, b: 1 });
} });

/* 2. Composició lineal */
T.push({ id: 'i-lin', page: 'int', name: 'Composicions lineals', desc: '$\\int f(ax+b)\\,dx=\\frac1a F(ax+b)$.',
make(lvl) {
  const a = nz(-4, 4), b = nz(-5, 5), L = poly([a, b]);
  let o;
  if (lvl === 1) o = pick([{ q: R`\cos(${L})`, f: x => Math.cos(a * x + b), Fn: x => Math.sin(a * x + b) / a, Ft: R`\frac{\sin(${L})}{${a}}`, fu: u => Math.sin(u), fut: R`\sin u` },
    { q: R`e^{${L}}`, f: x => Math.exp(a * x + b), Fn: x => Math.exp(a * x + b) / a, Ft: R`\frac{e^{${L}}}{${a}}`, fu: u => Math.exp(u), fut: 'e^{u}' }]);
  else if (lvl === 2) { const n = ri(2, 5);
    o = pick([{ q: R`(${L})^{${n}}`, f: x => (a * x + b) ** n, Fn: x => (a * x + b) ** (n + 1) / (a * (n + 1)), Ft: R`\frac{(${L})^{${n + 1}}}{${a * (n + 1)}}`, fu: u => u ** (n + 1) / (n + 1), fut: R`\frac{u^{${n + 1}}}{${n + 1}}` },
      { q: R`\frac{1}{${L}}`, f: x => 1 / (a * x + b), Fn: x => Math.log(Math.abs(a * x + b)) / a, Ft: R`\frac{\ln|${L}|}{${a}}`, fu: u => Math.log(Math.abs(u)), fut: R`\ln|u|`, dom: [0.3, 0.8, 1.5, 2.2, 3.5].map(t => -b / a + Math.sign(a) * t), ud: [0.4, 1, 2, 3.3] }]); }
  else { const k = ri(2, 5);
    o = pick([{ q: R`\frac{1}{1+${k * k}x^2}`, f: x => 1 / (1 + k * k * x * x), Fn: x => Math.atan(k * x) / k, Ft: R`\frac{\arctan ${k}x}{${k}}`, fu: u => Math.atan(u), fut: R`\arctan u`, lin: `${k}x`, a: k },
      { q: R`\frac{1}{\sqrt{${k * k}-x^2}}`, f: x => 1 / Math.sqrt(k * k - x * x), Fn: x => Math.asin(x / k), Ft: R`\arcsin\frac{x}{${k}}`, fu: u => Math.asin(u), fut: R`\arcsin u`, lin: R`\frac{x}{${k}}`, a: 1 / k, at: R`\frac{1}{${k}}`, dom: [-0.8, -0.3, 0.2, 0.6, 0.9].map(t => t * k), ud: [-0.7, -0.2, 0.3, 0.8] }]); }
  const lin = o.lin || L, aa = o.a !== undefined ? o.a : a, at = o.at || String(aa);
  return ind(o.q, o.Fn, o.Ft, o.f, [{ p: R`Fes el canvi $u=${lin}$. Quant val $du$?`, a: C(R`$du=${at}\,dx$`, [R`$du=dx$`, R`$du=(${lin})\,dx$`]) },
    { p: R`Després del canvi queda una integral immediata en $u$ (llevat d'una constant). Quina és la seva primitiva, sense la constant multiplicativa?`, a: A(o.fu, o.fut, { v: 'u', dom: o.ud || [0.4, 1.1, 1.9, 2.7] }) }], R`Amb $u=${lin}$: $$\int ${o.q}\,dx=${o.Ft}+C.$$`, { dom: o.dom, a: o.dom ? o.dom[0] : -0.5, b: o.dom ? o.dom[3] : 1 });
} });

/* 3. Canvi de variable */
T.push({ id: 'i-sub', page: 'int', name: 'Canvi de variable', desc: '$\\int f(g(x))\\,g\'(x)\\,dx=\\int f(u)\\,du$.',
make(lvl) {
  let o;
  if (lvl === 1) { const a = ri(1, 6), n = ri(2, 5), k = ri(1, 3);
    o = pick([{ q: R`${k === 1 ? '' : 2 * k}x(x^2+${a})^{${n}}`.replace(/^x/, 'x'), f: x => (k === 1 ? 1 : 2 * k) * x * (x * x + a) ** n, Fn: x => (k === 1 ? 1 : 2 * k) * (x * x + a) ** (n + 1) / (2 * (n + 1)), Ft: k === 1 ? R`\frac{(x^2+${a})^{${n + 1}}}{${2 * (n + 1)}}` : R`\frac{${k}(x^2+${a})^{${n + 1}}}{${n + 1}}`, u: `x^2+${a}`, du: '2x\\,dx', w: [`x^{${n}}`, '2x'] },
      { q: R`x\,e^{${k}x^2}`.replace('{1x', '{x'), f: x => x * Math.exp(k * x * x), Fn: x => Math.exp(k * x * x) / (2 * k), Ft: R`\frac{e^{${k === 1 ? '' : k}x^2}}{${2 * k}}`, u: `${k === 1 ? '' : k}x^2`, du: `${2 * k}x\\,dx`, w: ['x', `e^{x}`], dom: [-1, -0.4, 0.3, 0.8, 1.2] }]); }
  else if (lvl === 2) { const a = ri(1, 6), n = ri(2, 4);
    o = pick([{ q: R`\frac{x}{x^2+${a}}`, f: x => x / (x * x + a), Fn: x => Math.log(x * x + a) / 2, Ft: R`\frac{1}{2}\ln(x^2+${a})`, u: `x^2+${a}`, du: '2x\\,dx', w: ['x', R`\frac{1}{x}`] },
      { q: R`\sin x\cos^{${n}}x`, f: x => Math.sin(x) * Math.cos(x) ** n, Fn: x => -(Math.cos(x) ** (n + 1)) / (n + 1), Ft: R`-\frac{\cos^{${n + 1}}x}{${n + 1}}`, u: R`\cos x`, du: R`-\sin x\,dx`, w: [R`\sin x`, R`\cos^{${n}}x`] },
      { q: R`\frac{(\ln x)^{${n}}}{x}`, f: x => Math.log(x) ** n / x, Fn: x => Math.log(x) ** (n + 1) / (n + 1), Ft: R`\frac{(\ln x)^{${n + 1}}}{${n + 1}}`, u: R`\ln x`, du: R`\frac{dx}{x}`, w: ['x', R`(\ln x)^{${n}}`], dom: POS }]); }
  else { const a = ri(2, 5);
    o = pick([{ q: R`\frac{e^{x}}{1+e^{2x}}`, f: x => Math.exp(x) / (1 + Math.exp(2 * x)), Fn: x => Math.atan(Math.exp(x)), Ft: R`\arctan e^{x}`, u: 'e^{x}', du: 'e^{x}\\,dx', w: ['e^{2x}', '1+e^{2x}'] },
      { q: R`\frac{x}{\sqrt{${a * a}-x^2}}`, f: x => x / Math.sqrt(a * a - x * x), Fn: x => -Math.sqrt(a * a - x * x), Ft: R`-\sqrt{${a * a}-x^2}`, u: `${a * a}-x^2`, du: '-2x\\,dx', w: ['x', R`\sqrt{x}`], dom: [-0.8, -0.3, 0.2, 0.6, 0.9].map(t => t * a) },
      { q: R`\frac{\cos x}{1+\sin^2x}`, f: x => Math.cos(x) / (1 + Math.sin(x) ** 2), Fn: x => Math.atan(Math.sin(x)), Ft: R`\arctan(\sin x)`, u: R`\sin x`, du: R`\cos x\,dx`, w: [R`\cos x`, R`1+\sin^2x`] },
      { q: R`x^3e^{x^4}`, f: x => x ** 3 * Math.exp(x ** 4), Fn: x => Math.exp(x ** 4) / 4, Ft: R`\frac{e^{x^4}}{4}`, u: 'x^4', du: '4x^3\\,dx', w: ['x^3', 'e^{x}'], dom: [-1, -0.5, 0.2, 0.6, 1] }]); }
  return ind(o.q, o.Fn, o.Ft, o.f, [{ p: 'Quin canvi de variable tries?', a: C(R`$u=${o.u}$`, o.w.map(w => `$u=${w}$`), ['Llavors $du$ no apareix a l\'integrand.', 'Llavors $du$ no apareix a l\'integrand.']), h: ['Busca una funció la derivada de la qual també hi sigui (llevat d\'una constant).'] },
    { p: R`Amb $u=${o.u}$, quant val $du$?`, a: C(R`$du=${o.du}$`, [R`$du=dx$`, R`$du=\frac{dx}{${o.u}}$`]) }],
    R`Amb $u=${o.u}$, $du=${o.du}$: $$\int ${o.q}\,dx=${o.Ft}+C.$$ Comprova-ho derivant.`, { dom: o.dom, a: o.dom ? o.dom[0] : 0, b: o.dom ? o.dom[4] : 1.5 });
} });

/* 4. Per parts */
T.push({ id: 'i-parts', page: 'int', name: 'Integració per parts', desc: '$\\int u\\,dv=uv-\\int v\\,du$ ([[ALPES]]).',
make(lvl) {
  const a = ri(2, 4);
  let o;
  if (lvl === 1) o = pick([{ q: R`x\,e^{${a}x}`, f: x => x * Math.exp(a * x), Fn: x => Math.exp(a * x) * (x / a - 1 / (a * a)), Ft: R`e^{${a}x}\left(\frac{x}{${a}}-\frac{1}{${a * a}}\right)`, u: 'x', dv: `e^{${a}x}dx`, uvF: x => x * Math.exp(a * x) / a, uvT: R`\frac{x\,e^{${a}x}}{${a}}`, w: [`u=e^{${a}x},\\ dv=x\\,dx`, `u=x\\,e^{${a}x},\\ dv=dx`] },
    { q: R`x\sin ${a}x`, f: x => x * Math.sin(a * x), Fn: x => -x * Math.cos(a * x) / a + Math.sin(a * x) / (a * a), Ft: R`-\frac{x\cos ${a}x}{${a}}+\frac{\sin ${a}x}{${a * a}}`, u: 'x', dv: R`\sin ${a}x\,dx`, uvF: x => -x * Math.cos(a * x) / a, uvT: R`-\frac{x\cos ${a}x}{${a}}`, w: [R`u=\sin ${a}x,\ dv=x\,dx`, R`u=x\sin ${a}x,\ dv=dx`] },
    { q: R`x\cos ${a}x`, f: x => x * Math.cos(a * x), Fn: x => x * Math.sin(a * x) / a + Math.cos(a * x) / (a * a), Ft: R`\frac{x\sin ${a}x}{${a}}+\frac{\cos ${a}x}{${a * a}}`, u: 'x', dv: R`\cos ${a}x\,dx`, uvF: x => x * Math.sin(a * x) / a, uvT: R`\frac{x\sin ${a}x}{${a}}`, w: [R`u=\cos ${a}x,\ dv=x\,dx`, R`u=x\cos ${a}x,\ dv=dx`] }]);
  else if (lvl === 2) { const n = ri(1, 3);
    o = pick([{ q: n === 1 ? R`x\ln x` : R`x^{${n}}\ln x`, f: x => x ** n * Math.log(x), Fn: x => x ** (n + 1) * (Math.log(x) / (n + 1) - 1 / (n + 1) ** 2), Ft: R`\frac{x^{${n + 1}}\ln x}{${n + 1}}-\frac{x^{${n + 1}}}{${(n + 1) ** 2}}`, u: R`\ln x`, dv: n === 1 ? 'x\\,dx' : `x^{${n}}dx`, uvF: x => x ** (n + 1) * Math.log(x) / (n + 1), uvT: R`\frac{x^{${n + 1}}\ln x}{${n + 1}}`, w: [R`u=x^{${n}},\ dv=\ln x\,dx`, R`u=x^{${n}}\ln x,\ dv=dx`], dom: POS },
      { q: R`\ln x`, f: Math.log, Fn: x => x * Math.log(x) - x, Ft: R`x\ln x-x`, u: R`\ln x`, dv: 'dx', uvF: x => x * Math.log(x), uvT: R`x\ln x`, w: [R`u=1,\ dv=\ln x\,dx`, R`u=x,\ dv=\frac{dx}{x}`], dom: POS },
      { q: R`x^2e^{x}`, f: x => x * x * Math.exp(x), Fn: x => Math.exp(x) * (x * x - 2 * x + 2), Ft: R`e^{x}(x^2-2x+2)`, u: 'x^2', dv: 'e^{x}dx', uvF: x => x * x * Math.exp(x), uvT: 'x^2e^{x}', w: [R`u=e^{x},\ dv=x^2dx`, R`u=x^2e^x,\ dv=dx`] }]); }
  else { const b = ri(1, 3);
    o = pick([{ q: R`e^{${a}x}\sin ${b}x`.replace(' 1x', ' x'), f: x => Math.exp(a * x) * Math.sin(b * x), Fn: x => Math.exp(a * x) * (a * Math.sin(b * x) - b * Math.cos(b * x)) / (a * a + b * b), Ft: R`\frac{e^{${a}x}(${a}\sin ${b}x-${b}\cos ${b}x)}{${a * a + b * b}}`.replace(/ 1x/g, ' x').replace('-1\\cos', '-\\cos'), u: R`\sin ${b}x`.replace(' 1x', ' x'), dv: `e^{${a}x}dx`, uvF: x => Math.sin(b * x) * Math.exp(a * x) / a, uvT: R`\frac{e^{${a}x}\sin ${b}x}{${a}}`.replace(' 1x', ' x'), w: [R`u=e^{${a}x}\sin ${b}x,\ dv=dx`.replace(' 1x', ' x'), R`u=1,\ dv=e^{${a}x}\sin ${b}x\,dx`.replace(' 1x', ' x')], cyc: true },
      { q: R`\arctan x`, f: Math.atan, Fn: x => x * Math.atan(x) - Math.log(1 + x * x) / 2, Ft: R`x\arctan x-\frac{1}{2}\ln(1+x^2)`, u: R`\arctan x`, dv: 'dx', uvF: x => x * Math.atan(x), uvT: R`x\arctan x`, w: [R`u=1,\ dv=\arctan x\,dx`, R`u=x,\ dv=\frac{dx}{1+x^2}`] },
      { q: R`x^2\sin x`, f: x => x * x * Math.sin(x), Fn: x => -x * x * Math.cos(x) + 2 * x * Math.sin(x) + 2 * Math.cos(x), Ft: R`-x^2\cos x+2x\sin x+2\cos x`, u: 'x^2', dv: R`\sin x\,dx`, uvF: x => -x * x * Math.cos(x), uvT: R`-x^2\cos x`, w: [R`u=\sin x,\ dv=x^2dx`, R`u=x^2\sin x,\ dv=dx`] }]); }
  return ind(o.q, o.Fn, o.Ft, o.f, [{ p: 'Tria $u$ i $dv$.', a: C(R`$u=${o.u},\ dv=${o.dv}$`, o.w.map(w => `$${w}$`), ['La nova integral queda més difícil.', 'Llavors no hi guanyes res.']), h: ['Regla [[ALPES]]: Arcs, Logaritmes, Potències, Exponencials, Sinus. El primer que aparegui és $u$.'] },
    { p: R`Calcula el terme $uv$.`, a: F(o.uvF, o.uvT, { dom: o.dom }) },
    ...(o.cyc ? [{ p: R`Aplicant-la dues vegades torna a sortir la integral $I$ de l'enunciat. Què fas?`, a: C('Aïllar $I$ de l\'equació', ['Tornar a integrar per parts', 'Canviar de variable'], ['Entraries en un bucle.', '']) }] : [])],
    R`$$\int ${o.q}\,dx=${o.Ft}+C.$$`, { dom: o.dom, a: o.dom ? 0.5 : 0, b: o.dom ? 3 : 2 });
} });

/* 5. Racionals */
T.push({ id: 'i-rac', page: 'int', name: 'Funcions racionals', desc: 'Denominador de grau 1 o 2 amb arrels reals: fraccions simples i divisió.',
make(lvl) {
  if (lvl < 3) {
    let a, b; do { a = ri(-4, 4); b = ri(-4, 4); } while (a === b);
    const p = lvl === 1 ? 0 : nz(-3, 3), qq = lvl === 1 ? 1 : ri(-5, 5);
    const Aa = (p * a + qq) / (a - b), Bb = (p * b + qq) / (b - a);
    const m = Math.max(a, b), dom = [0.4, 0.9, 1.6, 2.5, 4].map(t => m + t);
    const num = lvl === 1 ? '1' : poly([p, qq]);
    const q = R`\frac{${num}}{${fac(a)}${fac(b)}}`;
    const Ft = sum([[p * a + qq, a - b, R`\ln|${xm(a)}|`], [p * b + qq, b - a, R`\ln|${xm(b)}|`]]);
    if (p * a + qq === 0 || p * b + qq === 0) return this.make(lvl);
    return ind(q, x => Aa * Math.log(Math.abs(x - a)) + Bb * Math.log(Math.abs(x - b)), Ft, x => (p * x + qq) / ((x - a) * (x - b)),
      [{ p: R`Descompon: $${q}=\frac{A}{${xm(a)}}+\frac{B}{${xm(b)}}$. Quant val $A$?`, a: N(Aa, fr(p * a + qq, a - b)), h: [R`Multiplica per $${fac(a)}$ i fes $x=${a}$.`] },
        { p: 'Quant val $B$?', a: N(Bb, fr(p * b + qq, b - a)) }],
      R`Amb $A=${fr(p * a + qq, a - b)}$ i $B=${fr(p * b + qq, b - a)}$: $$\int ${q}\,dx=${Ft}+C.$$`, { dom, a: dom[0], b: dom[3] });
  }
  const a = nz(-3, 3), c = ri(-4, 5); if (a * a + c === 0) return this.make(lvl);
  const dom = [0.4, 0.9, 1.6, 2.5, 4].map(t => a + t);
  const q = R`\frac{x^2${pm(c)}}{${xm(a)}}`.replace('+0', '');
  return ind(q, x => x * x / 2 + a * x + (a * a + c) * Math.log(Math.abs(x - a)), R`\frac{x^2}{2}${a ? (a > 0 ? '+' : '-') + cf(Math.abs(a), 'x') : ''}${pm(a * a + c)}\ln|${xm(a)}|`.replace(/([+-])1\\ln/, '$1\\ln'), x => (x * x + c) / (x - a),
    [{ p: 'El grau del numerador és més gran o igual que el del denominador. Què fas primer?', a: C('Dividir els polinomis', ['Descompondre en fraccions simples', 'Integrar per parts'], ['Primer cal que el numerador tingui grau més petit.', '']) },
      { p: R`El quocient de la divisió és $${xp(a)}$. Quin és el residu?`, a: N(a * a + c) }],
    R`$$\frac{x^2${pm(c)}}{${xm(a)}}=${xp(a)}${(a * a + c) < 0 ? '-' : '+'}\frac{${Math.abs(a * a + c)}}{${xm(a)}}\ \Rightarrow\ \int=${sum([[1, 2, 'x^2'], [a, 1, 'x'], [a * a + c, 1, R`\ln|${xm(a)}|`]])}+C.$$`, { dom, a: dom[0], b: dom[3] });
} });

/* 5b. Racionals d'ampliació (fora de la PAU): arrels complexes i denominadors de grau ≥ 3 */
T.push({ id: 'i-rac2', page: 'int', name: 'Racionals: ampliació', desc: 'Arrels complexes ($\\arctan$) i denominadors de grau 3 o més.',
make(lvl) {
  if (lvl === 1) {
    const p = nz(-3, 3), k = ri(1, 4), qq = p * p + k * k;
    const q = R`\frac{1}{${poly([1, 2 * p, qq])}}`;
    const Ft = k === 1 ? R`\arctan(${xp(p)})` : R`\frac{1}{${k}}\arctan\frac{${xp(p)}}{${k}}`;
    return ind(q, x => Math.atan((x + p) / k) / k, Ft, x => 1 / (x * x + 2 * p * x + qq),
      [{ p: 'El denominador no té arrels reals. Completa el quadrat:', a: C(R`$(${xp(p)})^2+${k * k}$`, [R`$(${xp(p)})^2-${k * k}$`, R`$(${xp(2 * p)})^2+${qq}$`]) },
        { p: R`Amb $u=${xp(p)}$, la integral és $\int\frac{du}{u^2+${k * k}}$. Quina és la primitiva?`, a: A(u => Math.atan(u / k) / k, k === 1 ? R`\arctan u` : R`\frac{1}{${k}}\arctan\frac{u}{${k}}`, { v: 'u' }) }],
      R`$$\int\frac{dx}{(${xp(p)})^2+${k * k}}=${Ft}+C.$$`, { a: -p - 2, b: -p + 2 });
  }
  if (lvl === 2) {
    const m = nz(-3, 3), n = nz(-4, 4), k = ri(1, 3), k2 = k * k;
    const at = k === 1 ? R`\arctan x` : R`\arctan\frac{x}{${k}}`;
    const q = R`\frac{${poly([m, n])}}{x^2+${k2}}`;
    const Ft = sum([[m, 2, R`\ln(x^2+${k2})`], [n, k, at]]);
    return ind(q, x => m / 2 * Math.log(x * x + k2) + n / k * Math.atan(x / k), Ft, x => (m * x + n) / (x * x + k2),
      [{ p: R`Separa en dues fraccions: $\frac{${cf(m, 'x')}}{x^2+${k2}}+\frac{${n}}{x^2+${k2}}$. Primitiva de la primera (és de tipus $\ln$):`, a: A(x => m / 2 * Math.log(x * x + k2), sum([[m, 2, R`\ln(x^2+${k2})`]])) },
        { p: 'I de la segona (és de tipus $\\arctan$):', a: A(x => n / k * Math.atan(x / k), sum([[n, k, at]])) }],
      R`$$\int ${q}\,dx=${Ft}+C.$$`, { a: -2, b: 2 });
  }
  if (Math.random() < 0.5) {
    const k = ri(1, 3), k2 = k * k, dom = [0.5, 1.2, 2, 3, 4.5];
    const q = R`\frac{1}{x(x^2+${k2})}`;
    const Ft = sum([[1, k2, R`\ln|x|`], [-1, 2 * k2, R`\ln(x^2+${k2})`]]);
    return ind(q, x => Math.log(Math.abs(x)) / k2 - Math.log(x * x + k2) / (2 * k2), Ft, x => 1 / (x * (x * x + k2)),
      [{ p: R`Descompon: $\frac{1}{x(x^2+${k2})}=\frac{A}{x}+\frac{Bx+C}{x^2+${k2}}$. Quant val $A$?`, a: N(1 / k2, fr(1, k2)), h: [R`Multiplica per $x$ i fes $x=0$.`] },
        { p: 'I $B$? (compara els coeficients de $x^2$)', a: N(-1 / k2, fr(-1, k2)) }],
      R`Amb $A=${fr(1, k2)}$, $B=${fr(-1, k2)}$ i $C=0$: $$\int ${q}\,dx=${Ft}+C.$$`, { dom, a: dom[0], b: dom[3] });
  }
  let a, b, c; do { [a, b, c] = [ri(-3, 3), ri(-3, 3), ri(-3, 3)]; } while (a === b || b === c || a === c);
  [a, b, c] = [a, b, c].sort((u, w) => u - w);
  const co = [[a, (a - b) * (a - c)], [b, (b - a) * (b - c)], [c, (c - a) * (c - b)]];
  const q = R`\frac{1}{${fac(a)}${fac(b)}${fac(c)}}`;
  const Ft = sum(co.map(([r, d]) => [1, d, R`\ln|${xm(r)}|`]));
  const dom = [0.4, 0.9, 1.6, 2.5, 4].map(t => c + t);
  return ind(q, x => co.reduce((t, [r, d]) => t + Math.log(Math.abs(x - r)) / d, 0), Ft, x => 1 / ((x - a) * (x - b) * (x - c)),
    [{ p: R`Descompon en tres fraccions: $\frac{A}{${xm(a)}}+\frac{B}{${xm(b)}}+\frac{C}{${xm(c)}}$. Quant val $A$?`, a: N(1 / co[0][1], fr(1, co[0][1])), h: [R`Multiplica per $${fac(a)}$ i fes $x=${a}$.`] },
      { p: 'I $B$?', a: N(1 / co[1][1], fr(1, co[1][1])) }, { p: 'I $C$?', a: N(1 / co[2][1], fr(1, co[2][1])) }],
    R`Amb $A=${fr(1, co[0][1])}$, $B=${fr(1, co[1][1])}$ i $C=${fr(1, co[2][1])}$: $$\int ${q}\,dx=${Ft}+C.$$`, { dom, a: dom[0], b: dom[3] });
} });

/* 6. Definides */
T.push({ id: 'i-def', page: 'int', name: 'Integrals definides', desc: 'Regla de Barrow: $F(b)-F(a)$.',
make(lvl) {
  let o;
  if (lvl === 1) { const c = [ri(-3, 3), nz(-4, 4), ri(-5, 5)], k = ri(1, 3), Fn = polyIntF(c), v = Fn(k);
    o = { q: R`\int_0^{${k}}(${poly(c)})\,dx`, f: polyF(c), Fn, Ft: polyIntT(c), a: 0, b: k, v, vt: fr(Math.round(v * 6), 6), at: '0', bt: String(k) }; }
  else if (lvl === 2) { const p = nz(-4, 4), q = nz(-4, 4);
    o = pick([{ q: R`\int_0^{\pi/2}(${sum([[p, 1, R`\sin x`], [q, 1, R`\cos x`]])})\,dx`, f: x => p * Math.sin(x) + q * Math.cos(x), Fn: x => -p * Math.cos(x) + q * Math.sin(x), Ft: sum([[-p, 1, R`\cos x`], [q, 1, R`\sin x`]]), a: 0, b: PI / 2, v: p + q, vt: String(p + q), at: '0', bt: R`\frac{\pi}{2}` },
      { q: R`\int_1^{e}\left(\frac{${p}}{x}${pm(q)}\right)dx`, f: x => p / x + q, Fn: x => p * Math.log(x) + q * x, Ft: sum([[p, 1, R`\ln x`], [q, 1, 'x']]), a: 1, b: E, v: p + q * (E - 1), vt: `${p}${pm(q)}(e-1)`, at: '1', bt: 'e' },
      { q: R`\int_0^{1}(${cf(p, 'e^{x}')}${pm(q)})\,dx`, f: x => p * Math.exp(x) + q, Fn: x => p * Math.exp(x) + q * x, Ft: sum([[p, 1, 'e^{x}'], [q, 1, 'x']]), a: 0, b: 1, v: p * (E - 1) + q, vt: `${p}(e-1)${pm(q)}`, at: '0', bt: '1' }]); }
  else { const n = ri(2, 4);
    o = pick([{ q: R`\int_0^{1}x\,e^{x}\,dx`, f: x => x * Math.exp(x), Fn: x => (x - 1) * Math.exp(x), Ft: R`(x-1)e^{x}`, a: 0, b: 1, v: 1, vt: '1', at: '0', bt: '1' },
      { q: R`\int_1^{e}\ln x\,dx`, f: Math.log, Fn: x => x * Math.log(x) - x, Ft: R`x\ln x-x`, a: 1, b: E, v: 1, vt: '1', at: '1', bt: 'e' },
      { q: R`\int_0^{\pi}x\sin x\,dx`, f: x => x * Math.sin(x), Fn: x => Math.sin(x) - x * Math.cos(x), Ft: R`\sin x-x\cos x`, a: 0, b: PI, v: PI, vt: R`\pi`, at: '0', bt: R`\pi` },
      { q: R`\int_0^{\pi/2}\sin x\cos^{${n}}x\,dx`, f: x => Math.sin(x) * Math.cos(x) ** n, Fn: x => -(Math.cos(x) ** (n + 1)) / (n + 1), Ft: R`-\frac{\cos^{${n + 1}}x}{${n + 1}}`, a: 0, b: PI / 2, v: 1 / (n + 1), vt: fr(1, n + 1), at: '0', bt: R`\frac{\pi}{2}` },
      { q: R`\int_0^{1}\frac{x}{x^2+1}\,dx`, f: x => x / (x * x + 1), Fn: x => Math.log(x * x + 1) / 2, Ft: R`\frac{1}{2}\ln(x^2+1)`, a: 0, b: 1, v: Math.log(2) / 2, vt: R`\frac{\ln 2}{2}`, at: '0', bt: '1' }]); }
  return { q: o.q, ans: N(o.v, o.vt), viz: { kind: 'int', f: o.f, a: o.a, b: o.b, F: o.Fn, def: true },
    steps: [{ p: 'Troba una primitiva $F(x)$ de l\'integrand.', a: A(o.Fn, o.Ft, { dom: [o.a + 0.1, (o.a + o.b) / 2, o.b - 0.05, o.b + 0.3].map(x => Math.max(x, 0.05)) }) }],
    sol: R`$$${o.q}=\Big[${o.Ft}\Big]_{${o.at}}^{${o.bt}}=${o.vt}.$$` };
} });

/* 7. Àrees */
T.push({ id: 'i-area', page: 'int', prob: true, name: 'Àrea entre corbes', desc: 'Talls, quina va per sobre i $\\int(\\text{dalt}-\\text{baix})$.',
make(lvl) {
  if (lvl === 1) { let a, b; do { a = ri(-3, 2); b = ri(-1, 4); } while (b <= a);
    const c = [-1, a + b, -a * b], v = (b - a) ** 3 / 6;
    return { ask: 'Calcula l\'àrea de la regió tancada per', q: R`y=${poly(c)}\quad\text{i l'eix } OX`, ans: N(v, fr((b - a) ** 3, 6)), fin: 'Quant val l\'àrea?', viz: { kind: 'int', f: polyF(c), a, b, def: true },
      steps: [{ p: R`Talls amb l'eix: resol $${poly(c)}=0$. Quin és el tall més petit?`, a: N(a) }, { p: 'I el més gran?', a: N(b) },
        { p: R`Troba una primitiva de $${poly(c)}$.`, a: A(polyIntF(c), polyIntT(c)) }],
      sol: R`$$A=\int_{${a}}^{${b}}(${poly(c)})\,dx=\Big[${polyIntT(c)}\Big]_{${a}}^{${b}}=${fr((b - a) ** 3, 6)}.$$` };
  }
  if (lvl === 2) { let p, q; do { p = ri(-3, 2); q = ri(-1, 4); } while (q <= p);
    const line = [p + q, -p * q], v = (q - p) ** 3 / 6, d = [-1, p + q, -p * q];
    return { ask: 'Calcula l\'àrea de la regió tancada entre', q: R`y=x^2\quad\text{i}\quad y=${poly(line)}`, ans: N(v, fr((q - p) ** 3, 6)), fin: 'Quant val l\'àrea?', viz: { kind: 'int', f: x => (p + q) * x - p * q, g: x => x * x, a: p, b: q, def: true },
      steps: [{ p: R`Punts de tall: resol $x^2=${poly(line)}$. El més petit és $x=$`, a: N(p) }, { p: 'I el més gran?', a: N(q) },
        { p: 'Entre els talls, quina corba queda per sobre?', a: C(R`$y=${poly(line)}$`, [R`$y=x^2$`], [R`Prova el punt mitjà, $x=${dec((p + q) / 2)}$.`]) },
        { p: R`Troba una primitiva de (dalt $-$ baix).`, a: A(polyIntF(d), polyIntT(d)) }],
      sol: R`$$A=\int_{${p}}^{${q}}\big(${poly(line)}-x^2\big)\,dx=${fr((q - p) ** 3, 6)}.$$` };
  }
  const r1 = -ri(1, 3), r3 = ri(1, 3), c = [1, -(r1 + r3), r1 * r3, 0]; // x(x-r1)(x-r3)
  const Fn = polyIntF(c), A1 = Math.abs(Fn(0) - Fn(r1)), A2 = Math.abs(Fn(r3) - Fn(0)), v = A1 + A2;
  return { ask: 'Calcula l\'àrea de la regió tancada per', q: R`y=${poly(c)}\quad\text{i l'eix } OX`, ans: N(v, fr(Math.round(v * 12), 12)), fin: 'Quant val l\'àrea total?', viz: { kind: 'int', f: polyF(c), a: r1, b: r3, def: true },
    steps: [{ p: R`Factoritza: $${poly(c)}=x(${xm(r1)})(${xm(r3)})$. Quants trams cal integrar per separat?`, a: N(2), h: ['La funció canvia de signe a cada tall.'] },
      { p: R`Àrea del tram $[${r1},0]$:`, a: N(A1, fr(Math.round(A1 * 12), 12)) },
      { p: R`Àrea del tram $[0,${r3}]$:`, a: N(A2, fr(Math.round(A2 * 12), 12)), h: ['Aquí la funció és negativa: pren el valor absolut.'] }],
    sol: R`$$A=\left|\int_{${r1}}^{0}f\right|+\left|\int_0^{${r3}}f\right|=${fr(Math.round(A1 * 12), 12)}+${fr(Math.round(A2 * 12), 12)}=${fr(Math.round(v * 12), 12)}.$$ Si integres de cop de $${r1}$ a $${r3}$, les dues parts es compensen i el resultat és incorrecte.` };
} });

/* 8. Teorema fonamental del càlcul */
T.push({ id: 'i-tfc', page: 'int', name: 'Teorema fonamental del càlcul', desc: '$\\frac{d}{dx}\\int_a^{u(x)}f(t)\\,dt=f(u(x))\\,u\'(x)$.',
make(lvl) {
  const g = pick([{ tx: v => R`e^{-${v}^2}`, f: t => Math.exp(-t * t) }, { tx: v => R`\sin(${v}^2)`, f: t => Math.sin(t * t) }, { tx: v => R`\sqrt{1+${v}^3}`, f: t => Math.sqrt(1 + t ** 3), pos: true }, { tx: v => R`\frac{1}{1+${v}^4}`, f: t => 1 / (1 + t ** 4) }]);
  g.t = g.tx('t');
  const a = ri(0, 2);
  let q, fp, fpt, up, upt, ut, dom = g.pos ? POS : undefined;
  if (lvl === 1) { q = R`\frac{d}{dx}\int_{${a}}^{x}${g.t}\,dt`; fp = g.f; fpt = g.tx('x'); ut = 'x'; up = () => 1; upt = '1'; }
  else if (lvl === 2) { const n = ri(2, 3); ut = `x^{${n}}`; q = R`\frac{d}{dx}\int_{${a}}^{x^{${n}}}${g.t}\,dt`; fp = x => g.f(x ** n) * n * x ** (n - 1); fpt = `${g.tx(`(x^{${n}})`)}\\cdot ${n}x^{${n - 1}}`.replace('x^{1}', 'x'); up = x => n * x ** (n - 1); upt = `${n}x^{${n - 1}}`.replace('x^{1}', 'x'); }
  else { ut = 'x^2'; q = R`\frac{d}{dx}\int_{x}^{x^2}${g.t}\,dt`; fp = x => 2 * x * g.f(x * x) - g.f(x); fpt = `2x\\,${g.tx('(x^2)')}-${g.tx('x')}`; up = x => 2 * x; upt = '2x'; }
  return { ask: 'Fes servir el teorema fonamental del càlcul per calcular', q, ans: F(fp, fpt, { dom }), fin: 'Escriu la derivada:', viz: { kind: 'tfc', f: g.f, a: lvl === 3 ? 0 : a, ft: g.t },
    steps: [{ p: R`Si $G(u)=\int_{${a}}^{u}${g.t}\,dt$, quant val $G'(u)$?`, a: F(g.f, g.tx('u'), { v: 'u', dom: g.pos ? [0.3, 0.9, 1.6, 2.4] : [-1.2, -0.4, 0.5, 1.3] }) },
      ...(lvl > 1 ? [{ p: lvl === 3 ? R`Separa: $\int_x^{x^2}=\int_{0}^{x^2}-\int_{0}^{x}$. Quina regla apliques al primer terme?` : R`La funció és $G(${ut})$. Quina regla apliques?`, a: C('La regla de la cadena', ['La regla del producte', 'Integració per parts']) }, { p: R`Calcula la derivada de $${ut}$.`, a: F(up, upt, { dom }) }] : [])],
    sol: lvl === 1 ? R`Pel TFC (part 1): $$\frac{d}{dx}\int_{${a}}^{x}${g.t}\,dt=${fpt}.$$` : R`Pel TFC i la regla de la cadena: $$${q}=${fpt}.$$ No cal (ni sovint es pot) trobar la primitiva de $${g.t}$.` };
} });
})(typeof window !== 'undefined' ? window : globalThis);
