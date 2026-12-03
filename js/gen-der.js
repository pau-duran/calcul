/* gen-der.js — generadors de derivades */
(function (G) {
'use strict';
const { ri, nz, pick, fr, sum, term, poly, polyF, xm, xp, pm, cf, N, F, C, POS, gcd } = G.CORE;
// ±p/(q·den) amb fracció reduïda
const over = (p, q, den, first) => { const g = gcd(p, q) || 1; p /= g; q /= g; return (p < 0 ? '-' : first ? '' : '+') + `\\frac{${Math.abs(p)}}{${q === 1 ? '' : q}${den}}`; };
const cfp = (k, body) => (k < 0 ? '-' : '+') + cf(Math.abs(k), body);
const R = String.raw;
const T = G.TYPES = G.TYPES || [];
const ruleC = good => C(good, ['Producte', 'Quocient', 'Cadena', 'Potència'].filter(x => x !== good).slice(0, 2));
const par = s => /[+-]/.test(s.replace(/^-/, '').replace(/\{[^{}]*\}/g, '')) || s.startsWith('-') ? `(${s})` : s;
const mk = (q, fp, fpt, f, steps, sol, o = {}) => ({ q: R`f(x)=${q}`, ans: F(fp, fpt, { dom: o.dom }), steps, sol: sol || R`$$f'(x)=${fpt}.$$`, viz: { kind: 'der', f, fp, x0: o.x0 !== undefined ? o.x0 : (o.dom ? o.dom[2] : 1), dom: o.dom } });

/* 1. Potències i polinomis */
T.push({ id: 'd-pot', page: 'der', name: 'Potències i polinomis', desc: '$(x^n)\'=nx^{n-1}$, també amb arrels i fraccions.',
make(lvl) {
  if (lvl === 1) {
    const c = [nz(-5, 5), ri(-6, 6), ri(-6, 6), ri(-9, 9)], d = [3 * c[0], 2 * c[1], c[2]];
    return mk(poly(c), polyF(d), poly(d), polyF(c), [{ p: R`Deriva el primer terme, $${poly([c[0], 0, 0, 0])}$.`, a: F(x => 3 * c[0] * x * x, poly([3 * c[0], 0, 0])) }, { p: 'I la derivada de la constant?', a: N(0) }]);
  }
  if (lvl === 2) {
    const a = nz(-4, 4), n = ri(2, 5), b = nz(-6, 6), c = nz(-5, 5), m = ri(1, 3);
    const xmT = m === 1 ? 'x' : `x^{${m}}`;
    const q = sum([[a, 1, `x^{${n}}`], [b, 1, R`\sqrt{x}`]]) + (c > 0 ? '+' : '-') + R`\frac{${Math.abs(c)}}{${xmT}}`;
    const f = x => a * x ** n + b * Math.sqrt(x) + c / x ** m, fp = x => n * a * x ** (n - 1) + b / (2 * Math.sqrt(x)) - m * c / x ** (m + 1);
    const t2 = over(b, 2, R`\sqrt{x}`), t3 = over(-m * c, 1, `x^{${m + 1}}`);
    const fpt = sum([[n * a, 1, n - 1 === 1 ? 'x' : `x^{${n - 1}}`]]) + t2 + t3;
    return mk(q, fp, fpt, f, [{ p: 'Reescriu cada terme com a potència de $x$.', a: C(R`$${cf(a, `x^{${n}}`)}${cfp(b, 'x^{1/2}')}${cfp(c, `x^{-${m}}`)}$`, [R`$${cf(a, `x^{${n}}`)}${cfp(b, 'x^{2}')}${cfp(c, `x^{${m}}`)}$`, R`$${cf(a, `x^{${n}}`)}${cfp(b, 'x^{-1/2}')}${cfp(c, `x^{-${m}}`)}$`]) },
      { p: R`Deriva $${cf(b, 'x^{1/2}')}$.`, a: F(x => b / (2 * Math.sqrt(x)), over(b, 2, R`\sqrt{x}`, true), { dom: POS }) }], null, { dom: POS });
  }
  const a = nz(-3, 3) * 3, b = nz(-4, 4) * 2;
  const q = sum([[a, 1, R`\sqrt[3]{x^2}`]]) + (b > 0 ? '+' : '-') + R`\frac{${Math.abs(b)}}{\sqrt{x}}`;
  const f = x => a * Math.cbrt(x * x) + b / Math.sqrt(x), fp = x => 2 * a / (3 * Math.cbrt(x)) - b / (2 * x * Math.sqrt(x));
  const fpt = (2 * a / 3 > 0 ? '' : '-') + R`\frac{${Math.abs(2 * a / 3)}}{\sqrt[3]{x}}` + (-b / 2 > 0 ? '+' : '-') + R`\frac{${Math.abs(b / 2)}}{x\sqrt{x}}`;
  return mk(q, fp, fpt, f, [{ p: R`Escriu $\sqrt[3]{x^2}$ i $\frac{1}{\sqrt x}$ com a potències.`, a: C(R`$x^{2/3}$ i $x^{-1/2}$`, [R`$x^{3/2}$ i $x^{-1/2}$`, R`$x^{2/3}$ i $x^{1/2}$`]) },
    { p: R`Deriva $${cf(a, 'x^{2/3}')}$.`, a: F(x => 2 * a / (3 * Math.cbrt(x)), R`\frac{${2 * a / 3}}{\sqrt[3]{x}}`, { dom: POS }) }], null, { dom: POS });
} });

/* 2. Producte */
T.push({ id: 'd-prod', page: 'der', name: 'Regla del producte', desc: '$(uv)\'=u\'v+uv\'$.',
make(lvl) {
  let q, f, fp, fpt, ut, up, upt, vt, vp, vpt, dom;
  if (lvl === 1) {
    if (Math.random() < 0.5) { const a = nz(-4, 4), b = ri(-5, 5); ut = poly([a, b]); vt = 'e^{x}'; q = R`(${ut})e^{x}`; f = x => (a * x + b) * Math.exp(x); fp = x => (a * x + a + b) * Math.exp(x); fpt = R`e^{x}(${poly([a, a + b])})`; upt = String(a); up = () => a; vpt = 'e^{x}'; vp = x => Math.exp(x); }
    else { const n = ri(2, 4); ut = `x^{${n}}`; vt = R`\sin x`; q = R`x^{${n}}\sin x`; f = x => x ** n * Math.sin(x); fp = x => n * x ** (n - 1) * Math.sin(x) + x ** n * Math.cos(x); fpt = R`${n}x^{${n - 1}}\sin x+x^{${n}}\cos x`.replace('x^{1}', 'x'); upt = `${n}x^{${n - 1}}`.replace('x^{1}', 'x'); up = x => n * x ** (n - 1); vpt = R`\cos x`; vp = Math.cos; }
  } else if (lvl === 2) {
    if (Math.random() < 0.5) { const n = ri(1, 4); ut = n === 1 ? 'x' : `x^{${n}}`; vt = R`\ln x`; q = ut + R`\ln x`; f = x => x ** n * Math.log(x); fp = x => x ** (n - 1) * (n * Math.log(x) + 1); fpt = (n === 1 ? '' : n === 2 ? 'x' : `x^{${n - 1}}`) + R`(${n === 1 ? '' : n}\ln x+1)`; upt = n === 1 ? '1' : `${n}x^{${n - 1}}`.replace('x^{1}', 'x'); up = x => n * x ** (n - 1); vpt = R`\frac1x`; vp = x => 1 / x; dom = POS; }
    else { const n = ri(1, 3), a = nz(-3, 3); ut = n === 1 ? 'x' : `x^{${n}}`; vt = `e^{${cf(a, 'x')}}`; q = ut + vt; f = x => x ** n * Math.exp(a * x); fp = x => x ** (n - 1) * Math.exp(a * x) * (n + a * x); fpt = (n === 1 ? '' : n === 2 ? 'x' : `x^{${n - 1}}`) + `e^{${cf(a, 'x')}}(${poly([a, n])})`; upt = n === 1 ? '1' : `${n}x^{${n - 1}}`.replace('x^{1}', 'x'); up = x => n * x ** (n - 1); vpt = cf(a, `e^{${cf(a, 'x')}}`); vp = x => a * Math.exp(a * x); }
  } else {
    const a = nz(-3, 3), b = ri(2, 4), s = Math.random() < 0.5;
    ut = `e^{${cf(a, 'x')}}`; vt = s ? R`\sin ${b}x` : R`\cos ${b}x`; q = ut + vt; upt = cf(a, `e^{${cf(a, 'x')}}`); up = x => a * Math.exp(a * x);
    f = x => Math.exp(a * x) * (s ? Math.sin(b * x) : Math.cos(b * x));
    fp = x => Math.exp(a * x) * (s ? a * Math.sin(b * x) + b * Math.cos(b * x) : a * Math.cos(b * x) - b * Math.sin(b * x));
    fpt = s ? R`e^{${cf(a, 'x')}}(${cf(a, R`\sin ${b}x`)}+${b}\cos ${b}x)` : R`e^{${cf(a, 'x')}}(${cf(a, R`\cos ${b}x`)}-${b}\sin ${b}x)`; vpt = s ? R`${b}\cos ${b}x` : R`-${b}\sin ${b}x`; vp = s ? x => b * Math.cos(b * x) : x => -b * Math.sin(b * x);
  }
  return mk(q, fp, fpt, f, [{ p: 'Quina regla necessites?', a: ruleC('Producte') },
    { p: R`Amb $u=${ut}$, calcula $u'$.`, a: F(up, upt, { dom }) },
    { p: R`Amb $v=${vt}$, calcula $v'$.`, a: F(vp, vpt, { dom }) }],
    R`$$f'(x)=u'v+uv'=${par(upt)}\cdot ${par(vt)}+${par(ut)}\cdot ${par(vpt)}=${fpt}.$$`, { dom });
} });
/* 3. Quocient */
T.push({ id: 'd-quot', page: 'der', name: 'Regla del quocient', desc: '$\\left(\\frac uv\\right)\'=\\frac{u\'v-uv\'}{v^2}$.',
make(lvl) {
  let q, f, fp, fpt, nf, nt, dom;
  if (lvl === 1) { let a, b, c, d; do { a = nz(-4, 4); b = ri(-5, 5); c = nz(-3, 3); d = ri(-5, 5); } while (a * d - b * c === 0);
    q = R`\frac{${poly([a, b])}}{${poly([c, d])}}`; f = x => (a * x + b) / (c * x + d); fp = x => (a * d - b * c) / (c * x + d) ** 2; fpt = R`\frac{${a * d - b * c}}{(${poly([c, d])})^2}`; nf = () => a * d - b * c; nt = String(a * d - b * c); dom = [(-d / c) + 0.6, (-d / c) + 1.7, (-d / c) + 3.2, (-d / c) - 1.4]; }
  else if (lvl === 2) { const a = nz(-5, 5), b = nz(-4, 4);
    q = R`\frac{${poly([1, 0, a])}}{${xp(b)}}`; f = x => (x * x + a) / (x + b); fp = x => (x * x + 2 * b * x - a) / (x + b) ** 2; fpt = R`\frac{${poly([1, 2 * b, -a])}}{(${xp(b)})^2}`; nf = x => x * x + 2 * b * x - a; nt = poly([1, 2 * b, -a]); dom = [-b + 0.7, -b + 1.9, -b + 3.1, -b - 1.3]; }
  else if (Math.random() < 0.5) { const a = nz(-3, 3), b = ri(1, 5);
    q = R`\frac{e^{${cf(a, 'x')}}}{x^2+${b}}`; f = x => Math.exp(a * x) / (x * x + b); fp = x => Math.exp(a * x) * (a * x * x - 2 * x + a * b) / (x * x + b) ** 2; fpt = R`\frac{e^{${cf(a, 'x')}}(${poly([a, -2, a * b])})}{(x^2+${b})^2}`; nf = x => Math.exp(a * x) * (a * x * x - 2 * x + a * b); nt = R`e^{${cf(a, 'x')}}(${poly([a, -2, a * b])})`; }
  else { const n = ri(1, 3); const xn = n === 1 ? 'x' : `x^{${n}}`;
    q = R`\frac{\ln x}{${xn}}`; f = x => Math.log(x) / x ** n; fp = x => (1 - n * Math.log(x)) / x ** (n + 1); fpt = R`\frac{1-${n === 1 ? '' : n}\ln x}{x^{${n + 1}}}`; nf = x => x ** (n - 1) * (1 - n * Math.log(x)); nt = R`${n === 1 ? '' : n === 2 ? 'x' : `x^{${n - 1}}`}(1-${n === 1 ? '' : n}\ln x)`; dom = POS; }
  return mk(q, fp, fpt, f, [{ p: 'Quina regla necessites?', a: ruleC('Quocient') },
    { p: R`Calcula el numerador $u'v-uv'$ (simplificat o no).`, a: F(nf, nt, { dom }), h: ['$u$ és el numerador i $v$ el denominador. L\'ordre importa.'] }],
    R`$$f'(x)=\frac{u'v-uv'}{v^2}=${fpt}.$$`, { dom: dom && dom.length > 3 ? dom : dom });
} });

/* 4. Cadena */
T.push({ id: 'd-cad', page: 'der', name: 'Regla de la cadena', desc: '$(f\\circ g)\'=f\'(g)\\,g\'$.',
make(lvl) {
  const a = nz(-4, 4), b = nz(-5, 5);
  const opts = {
    1: [() => { const n = ri(2, 6); return { q: R`(${poly([a, b])})^{${n}}`, f: x => (a * x + b) ** n, fp: x => n * a * (a * x + b) ** (n - 1), fpt: R`${n * a}(${poly([a, b])})^{${n - 1}}`.replace('^{1}', ''), out: `u^{${n}}`, inn: poly([a, b]), ip: x => a, ipt: String(a) }; },
        () => ({ q: R`e^{${poly([a, 0, b])}}`, f: x => Math.exp(a * x * x + b), fp: x => 2 * a * x * Math.exp(a * x * x + b), fpt: R`${2 * a}x\,e^{${poly([a, 0, b])}}`, out: 'e^{u}', inn: poly([a, 0, b]), ip: x => 2 * a * x, ipt: `${2 * a}x` }),
        () => ({ q: R`\sin(${poly([a, b])})`, f: x => Math.sin(a * x + b), fp: x => a * Math.cos(a * x + b), fpt: R`${a}\cos(${poly([a, b])})`, out: R`\sin u`, inn: poly([a, b]), ip: () => a, ipt: String(a) })],
    2: [() => { const p = ri(1, 4), c = ri(1, 6); return { q: R`\sqrt{${poly([p, 0, c])}}`, f: x => Math.sqrt(p * x * x + c), fp: x => p * x / Math.sqrt(p * x * x + c), fpt: R`\frac{${p === 1 ? '' : p}x}{\sqrt{${poly([p, 0, c])}}}`, out: R`\sqrt u`, inn: poly([p, 0, c]), ip: x => 2 * p * x, ipt: `${2 * p}x` }; },
        () => { const c = ri(1, 6); return { q: R`\ln(x^2+${c})`, f: x => Math.log(x * x + c), fp: x => 2 * x / (x * x + c), fpt: R`\frac{2x}{x^2+${c}}`, out: R`\ln u`, inn: `x^2+${c}`, ip: x => 2 * x, ipt: '2x' }; },
        () => { const n = ri(2, 4); return { q: R`\cos(x^{${n}})`, f: x => Math.cos(x ** n), fp: x => -n * x ** (n - 1) * Math.sin(x ** n), fpt: R`-${n}x^{${n - 1}}\sin(x^{${n}})`.replace('x^{1}', 'x'), out: R`\cos u`, inn: `x^{${n}}`, ip: x => n * x ** (n - 1), ipt: `${n}x^{${n - 1}}`.replace('x^{1}', 'x') }; }],
    3: [() => { const n = ri(2, 4), k = ri(2, 4); return { q: R`\sin^{${n}}(${k}x)`, f: x => Math.sin(k * x) ** n, fp: x => n * k * Math.sin(k * x) ** (n - 1) * Math.cos(k * x), fpt: R`${n * k}\sin^{${n - 1}}(${k}x)\cos(${k}x)`.replace('^{1}', ''), out: `u^{${n}}`, inn: R`\sin(${k}x)`, ip: x => k * Math.cos(k * x), ipt: R`${k}\cos(${k}x)`, three: true }; },
        () => { const k = ri(2, 4); return { q: R`e^{\sin ${k}x}`, f: x => Math.exp(Math.sin(k * x)), fp: x => k * Math.cos(k * x) * Math.exp(Math.sin(k * x)), fpt: R`${k}\cos(${k}x)\,e^{\sin ${k}x}`, out: 'e^{u}', inn: R`\sin ${k}x`, ip: x => k * Math.cos(k * x), ipt: R`${k}\cos ${k}x` }; },
        () => { const c = ri(1, 6); return { q: R`\ln\sqrt{x^2+${c}}`, f: x => Math.log(Math.sqrt(x * x + c)), fp: x => x / (x * x + c), fpt: R`\frac{x}{x^2+${c}}`, out: R`\ln u`, inn: R`\sqrt{x^2+${c}}`, ip: x => x / Math.sqrt(x * x + c), ipt: R`\frac{x}{\sqrt{x^2+${c}}}` }; },
        () => { const k = ri(1, 3); return { q: R`\sqrt{1+e^{${cf(k, 'x')}}}`, f: x => Math.sqrt(1 + Math.exp(k * x)), fp: x => k * Math.exp(k * x) / (2 * Math.sqrt(1 + Math.exp(k * x))), fpt: R`\frac{${k === 1 ? '' : k}e^{${cf(k, 'x')}}}{2\sqrt{1+e^{${cf(k, 'x')}}}}`, out: R`\sqrt u`, inn: `1+e^{${cf(k, 'x')}}`, ip: x => k * Math.exp(k * x), ipt: `${k === 1 ? '' : k}e^{${cf(k, 'x')}}` }; }]
  };
  const o = pick(opts[lvl])();
  return mk(o.q, o.fp, o.fpt, o.f, [{ p: 'Identifica la funció exterior i la interior.', a: C(R`exterior $${o.out}$, interior $u=${o.inn}$`, [R`exterior $u$, interior $${o.q}$`, R`no és una composició`], ['Això no descompon res.', 'Mira què hi ha «dins» de la funció exterior.']) },
    { p: R`Calcula la derivada de la interior, $u'$.`, a: F(o.ip, o.ipt), h: o.three ? ['Aquí la interior també és una composició: aplica-hi la cadena un altre cop.'] : [] }],
    R`$$f'(x)=\big(${o.out}\big)'\Big|_{u=${o.inn}}\cdot u'=${o.fpt}.$$`);
} });

/* 5. Trigonomètriques i inverses */
T.push({ id: 'd-trig', page: 'der', name: 'Trigonomètriques i inverses', desc: '$\\sin,\\cos,\\tan,\\arcsin,\\arctan$.',
make(lvl) {
  const a = ri(2, 5);
  let o;
  if (lvl === 1) o = pick([() => { const p = nz(-5, 5), q = nz(-5, 5); return { q: sum([[p, 1, R`\sin x`], [q, 1, R`\cos x`]]), f: x => p * Math.sin(x) + q * Math.cos(x), fp: x => p * Math.cos(x) - q * Math.sin(x), fpt: sum([[p, 1, R`\cos x`], [-q, 1, R`\sin x`]]), c: R`$(\sin x)'=\cos x,\ (\cos x)'=-\sin x$`, w: [R`$(\cos x)'=\sin x$`, R`$(\sin x)'=-\cos x$`] }; },
    () => ({ q: R`\tan ${a}x`, f: x => Math.tan(a * x), fp: x => a / Math.cos(a * x) ** 2, fpt: R`\frac{${a}}{\cos^2 ${a}x}`, c: R`$(\tan u)'=\frac{u'}{\cos^2u}$`, w: [R`$(\tan u)'=\frac{1}{\sin^2u}$`, R`$(\tan u)'=-\frac{u'}{\cos^2u}$`], dom: [-0.25, -0.1, 0.05, 0.2, 0.3].map(t => t / a * 2) })])();
  else if (lvl === 2) o = pick([() => ({ q: R`\arctan ${a}x`, f: x => Math.atan(a * x), fp: x => a / (1 + a * a * x * x), fpt: R`\frac{${a}}{1+${a * a}x^2}`, c: R`$(\arctan u)'=\frac{u'}{1+u^2}$`, w: [R`$(\arctan u)'=\frac{u'}{\sqrt{1-u^2}}$`, R`$(\arctan u)'=1+\tan^2 u$`] }),
    () => ({ q: R`\arcsin\frac{x}{${a}}`, f: x => Math.asin(x / a), fp: x => 1 / Math.sqrt(a * a - x * x), fpt: R`\frac{1}{\sqrt{${a * a}-x^2}}`, c: R`$(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}}$`, w: [R`$(\arcsin u)'=\frac{u'}{1+u^2}$`, R`$(\arcsin u)'=\cos u$`], dom: [-0.8, -0.3, 0.2, 0.7, 1.1].map(t => t * a / 1.5) }),
    () => ({ q: R`\tan(x^2)`, f: x => Math.tan(x * x), fp: x => 2 * x / Math.cos(x * x) ** 2, fpt: R`\frac{2x}{\cos^2(x^2)}`, c: R`$(\tan u)'=\frac{u'}{\cos^2u}$`, w: [R`$(\tan u)'=\frac{u'}{\sin^2u}$`, R`$(\tan u)'=\frac{1}{1+u^2}$`], dom: [-1, -0.6, 0.3, 0.7, 1.1] })])();
  else o = pick([() => ({ q: R`x\arctan x`, f: x => x * Math.atan(x), fp: x => Math.atan(x) + x / (1 + x * x), fpt: R`\arctan x+\frac{x}{1+x^2}`, c: R`Producte i $(\arctan x)'=\frac1{1+x^2}$`, w: [R`Cadena i $(\arctan x)'=\frac1{1+x^2}$`, R`Quocient i $(\arctan x)'=1+\tan^2x$`] }),
    () => ({ q: R`\arcsin\sqrt{x}`, f: x => Math.asin(Math.sqrt(x)), fp: x => 1 / (2 * Math.sqrt(x) * Math.sqrt(1 - x)), fpt: R`\frac{1}{2\sqrt{x}\sqrt{1-x}}`, c: R`Cadena i $(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}}$`, w: [R`Producte i $(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}}$`, R`Cadena i $(\arcsin u)'=\frac{u'}{1+u^2}$`], dom: [0.1, 0.3, 0.5, 0.7, 0.9] }),
    () => { const k = ri(1, 3); return { q: R`\arctan e^{${cf(k, 'x')}}`, f: x => Math.atan(Math.exp(k * x)), fp: x => k * Math.exp(k * x) / (1 + Math.exp(2 * k * x)), fpt: R`\frac{${k === 1 ? '' : k}e^{${cf(k, 'x')}}}{1+e^{${2 * k}x}}`, c: R`Cadena i $(\arctan u)'=\frac{u'}{1+u^2}$`, w: [R`Producte i $(\arctan u)'=\frac{u'}{1+u^2}$`, R`Cadena i $(\arctan u)'=\frac{u'}{\sqrt{1-u^2}}$`] }; }])();
  return mk(o.q, o.fp, o.fpt, o.f, [{ p: 'Quina fórmula (o quines regles) necessites?', a: C(o.c, o.w) }], null, { dom: o.dom });
} });

/* 6. Exponencials i logaritmes */
T.push({ id: 'd-explog', page: 'der', name: 'Exponencials i logaritmes', desc: '$a^x$, $\\log_a x$, $\\ln$ de quocients.',
make(lvl) {
  const a = ri(2, 9);
  let o;
  if (lvl === 1) o = pick([() => ({ q: `${a}^{x}`, f: x => a ** x, fp: x => a ** x * Math.log(a), fpt: R`${a}^{x}\ln ${a}`, c: R`$(a^x)'=a^x\ln a$`, w: [R`$(a^x)'=x\,a^{x-1}$`, R`$(a^x)'=a^x$`] }),
    () => ({ q: R`\log_{${a}}x`, f: x => Math.log(x) / Math.log(a), fp: x => 1 / (x * Math.log(a)), fpt: R`\frac{1}{x\ln ${a}}`, c: R`$(\log_a x)'=\frac{1}{x\ln a}$`, w: [R`$(\log_a x)'=\frac1x$`, R`$(\log_a x)'=\frac{\ln a}{x}$`], dom: POS })])();
  else if (lvl === 2) o = pick([() => { let p, q; do { p = ri(1, 5); q = ri(1, 5); } while (p === q); return { q: R`\ln\frac{x+${p}}{x+${q}}`, f: x => Math.log((x + p) / (x + q)), fp: x => 1 / (x + p) - 1 / (x + q), fpt: R`\frac{1}{x+${p}}-\frac{1}{x+${q}}`, c: R`Propietat: $\ln\frac AB=\ln A-\ln B$`, w: [R`$\ln\frac AB=\frac{\ln A}{\ln B}$`, R`Regla del quocient directament i prou`], dom: POS }; },
    () => ({ q: `${a}^{x^2}`, f: x => a ** (x * x), fp: x => 2 * x * Math.log(a) * a ** (x * x), fpt: R`2x\ln ${a}\cdot ${a}^{x^2}`, c: R`$(a^u)'=a^u\ln a\cdot u'$`, w: [R`$(a^u)'=u\,a^{u-1}$`, R`$(a^u)'=a^u\cdot u'$`], dom: [-1.1, -0.5, 0.3, 0.8, 1.2] })])();
  else o = pick([() => { const b = ri(1, 6); return { q: R`\log_{${a}}(x^2+${b})`, f: x => Math.log(x * x + b) / Math.log(a), fp: x => 2 * x / ((x * x + b) * Math.log(a)), fpt: R`\frac{2x}{(x^2+${b})\ln ${a}}`, c: R`$(\log_a u)'=\frac{u'}{u\ln a}$`, w: [R`$(\log_a u)'=\frac{u'}{u}$`, R`$(\log_a u)'=\frac{1}{u\ln a}$`] }; },
    () => ({ q: `x\\cdot ${a}^{x}`, f: x => x * a ** x, fp: x => a ** x * (1 + x * Math.log(a)), fpt: R`${a}^{x}(1+x\ln ${a})`, c: R`Producte i $(a^x)'=a^x\ln a$`, w: [R`Cadena i $(a^x)'=x\,a^{x-1}$`, R`Producte i $(a^x)'=a^x$`] })])();
  return mk(o.q, o.fp, o.fpt, o.f, [{ p: 'Quina fórmula o propietat fas servir?', a: C(o.c, o.w) }], null, { dom: o.dom });
} });

/* 7. Derivació logarítmica */
T.push({ id: 'd-logd', page: 'der', name: 'Derivació logarítmica', desc: '$f(x)^{g(x)}$: pren logaritmes.',
make(lvl) {
  let o;
  if (lvl === 1) o = { q: 'x^{x}', f: x => x ** x, fp: x => x ** x * (Math.log(x) + 1), fpt: R`x^{x}(\ln x+1)`, l: R`x\ln x`, lp: x => Math.log(x) + 1, lpt: R`\ln x+1` };
  else if (lvl === 2) o = pick([{ q: R`x^{\sin x}`, f: x => x ** Math.sin(x), fp: x => x ** Math.sin(x) * (Math.cos(x) * Math.log(x) + Math.sin(x) / x), fpt: R`x^{\sin x}\left(\cos x\ln x+\frac{\sin x}{x}\right)`, l: R`\sin x\ln x`, lp: x => Math.cos(x) * Math.log(x) + Math.sin(x) / x, lpt: R`\cos x\ln x+\frac{\sin x}{x}` },
    { q: R`(x^2+1)^{x}`, f: x => (x * x + 1) ** x, fp: x => (x * x + 1) ** x * (Math.log(x * x + 1) + 2 * x * x / (x * x + 1)), fpt: R`(x^2+1)^{x}\left(\ln(x^2+1)+\frac{2x^2}{x^2+1}\right)`, l: R`x\ln(x^2+1)`, lp: x => Math.log(x * x + 1) + 2 * x * x / (x * x + 1), lpt: R`\ln(x^2+1)+\frac{2x^2}{x^2+1}` }]);
  else o = pick([{ q: R`x^{\ln x}`, f: x => x ** Math.log(x), fp: x => 2 * Math.log(x) * x ** (Math.log(x) - 1), fpt: R`\frac{2\ln x}{x}\,x^{\ln x}`, l: R`(\ln x)^2`, lp: x => 2 * Math.log(x) / x, lpt: R`\frac{2\ln x}{x}` },
    { q: R`x^{1/x}`, f: x => x ** (1 / x), fp: x => x ** (1 / x) * (1 - Math.log(x)) / (x * x), fpt: R`x^{1/x}\,\frac{1-\ln x}{x^2}`, l: R`\frac{\ln x}{x}`, lp: x => (1 - Math.log(x)) / (x * x), lpt: R`\frac{1-\ln x}{x^2}` },
    { q: R`(\sin x)^{x}`, f: x => Math.sin(x) ** x, fp: x => Math.sin(x) ** x * (Math.log(Math.sin(x)) + x / Math.tan(x)), fpt: R`(\sin x)^{x}\left(\ln\sin x+\frac{x\cos x}{\sin x}\right)`, l: R`x\ln\sin x`, lp: x => Math.log(Math.sin(x)) + x / Math.tan(x), lpt: R`\ln\sin x+\frac{x\cos x}{\sin x}`, dom: [0.3, 0.8, 1.3, 1.9, 2.6] }]);
  const dom = o.dom || POS;
  return mk(o.q, o.fp, o.fpt, o.f, [{ p: R`Per què no pots fer servir $(x^n)'$ ni $(a^x)'$?`, a: C('La base i l\'exponent depenen tots dos de $x$', ['Perquè $x$ pot ser negatiu', 'Sí que es pot fer servir'], ['', 'Això tractaria una part com a constant, i no ho és.']) },
    { p: R`Pren logaritmes: $\ln y=${o.l}$. Deriva el costat dret.`, a: F(o.lp, o.lpt, { dom }) }],
    R`$$\ln y=${o.l}\ \Rightarrow\ \frac{y'}{y}=${o.lpt}\ \Rightarrow\ y'=${o.fpt}.$$`, { dom });
} });

/* 8. Implícita */
T.push({ id: 'd-impl', page: 'der', prob: true, name: 'Derivació implícita', desc: 'Deriva tractant $y=y(x)$ i aïlla $y\'$.',
make(lvl) {
  let o;
  const P = [{ x: 1.3, y: 0.7 }, { x: -0.8, y: 1.9 }, { x: 2.1, y: -1.2 }, { x: 0.4, y: 2.6 }, { x: -1.5, y: -0.9 }];
  if (lvl === 1) { const a = ri(1, 4), b = ri(1, 4), c = ri(4, 30);
    o = { q: R`${cf(a, 'x^2')}+${cf(b, 'y^2')}=${c}`, yp: s => -a * s.x / (b * s.y), ypt: R`-\frac{${a === 1 ? '' : a}x}{${b === 1 ? '' : b}y}`, d: R`$${2 * a}x+${2 * b}y\,y'=0$`, w: [R`$${2 * a}x+${2 * b}y=0$`, R`$${2 * a}x+y'=0$`] }; }
  else if (lvl === 2) { const k = nz(-3, 3), c = ri(2, 20);
    if (Math.random() < 0.5) o = { q: R`x^2${k > 0 ? '+' : '-'}${Math.abs(k) === 1 ? '' : Math.abs(k)}xy+y^2=${c}`, yp: s => -(2 * s.x + k * s.y) / (k * s.x + 2 * s.y), ypt: R`-\frac{2x${pm(k).replace(/^([+-])1$/, '$1')}y}{${k === 1 ? '' : k === -1 ? '-' : k}x+2y}`, d: R`$2x${k > 0 ? '+' : '-'}${Math.abs(k) === 1 ? '' : Math.abs(k)}(y+xy')+2yy'=0$`, w: [R`$2x${k > 0 ? '+' : '-'}${Math.abs(k) === 1 ? '' : Math.abs(k)}y'+2yy'=0$`, R`$2x+2y=0$`] };
    else { const m = ri(1, 4); o = { q: R`x^3+y^3=${m === 1 ? '' : m}xy`, yp: s => (m * s.y - 3 * s.x * s.x) / (3 * s.y * s.y - m * s.x), ypt: R`\frac{${m === 1 ? '' : m}y-3x^2}{3y^2-${m === 1 ? '' : m}x}`, d: R`$3x^2+3y^2y'=${m === 1 ? '' : m}(y+xy')$`, w: [R`$3x^2+3y^2=${m === 1 ? '' : m}y'$`, R`$3x^2+3y^2y'=${m === 1 ? '' : m}xy'$`] }; } }
  else { const k = ri(1, 3);
    o = pick([{ q: R`e^{xy}=x+y`, yp: s => (1 - s.y * Math.exp(s.x * s.y)) / (s.x * Math.exp(s.x * s.y) - 1), ypt: R`\frac{1-y\,e^{xy}}{x\,e^{xy}-1}`, d: R`$e^{xy}(y+xy')=1+y'$`, w: [R`$e^{xy}\,y'=1+y'$`, R`$xy\,e^{xy-1}=1+y'$`] },
      { q: R`\sin(x+y)=${k === 1 ? '' : k}xy`, yp: s => -(Math.cos(s.x + s.y) - k * s.y) / (Math.cos(s.x + s.y) - k * s.x), ypt: R`\frac{${k === 1 ? '' : k}y-\cos(x+y)}{\cos(x+y)-${k === 1 ? '' : k}x}`, d: R`$\cos(x+y)(1+y')=${k === 1 ? '' : k}(y+xy')$`, w: [R`$\cos(x+y)=${k === 1 ? '' : k}(y+xy')$`, R`$\cos(x+y)\,y'=${k === 1 ? '' : k}xy'$`] }]); }
  return { ask: 'Troba $y\'$ per derivació implícita', q: o.q, ans: F(o.yp, o.ypt, { dom: P }), fin: 'Escriu $y\'$ en funció de $x$ i $y$:',
    steps: [{ p: R`Deriva els dos membres respecte de $x$, recordant que $y=y(x)$.`, a: C(o.d, o.w, ['T\'has deixat la regla de la cadena en algun terme amb $y$.', 'Revisa els termes on surten $x$ i $y$ multiplicats.']), h: [R`$(y^n)'=n\,y^{n-1}y'$ i $(xy)'=y+xy'$.`] }],
    sol: R`Derivant: ${o.d}. Agrupant els termes amb $y'$ i aïllant: $$y'=${o.ypt}.$$`, viz: { kind: 'impl', q: o.q } };
} });

/* 9. Recta tangent */
T.push({ id: 'd-tang', page: 'der', prob: true, name: 'Recta tangent', desc: '$y=f(a)+f\'(a)(x-a)$.',
make(lvl) {
  let o;
  if (lvl === 1) { const c = [nz(-2, 2), ri(-3, 3), ri(-4, 4), ri(-4, 4)], x0 = ri(-2, 2), f = polyF(c), d = polyF([3 * c[0], 2 * c[1], c[2]]);
    o = { q: R`f(x)=${poly(c)},\quad x=${x0}`, f, fp: d, fpt: poly([3 * c[0], 2 * c[1], c[2]]), x0, y0: f(x0), m: d(x0) }; }
  else if (lvl === 2) { const a = nz(-3, 3), b = nz(-3, 3);
    o = pick([{ q: R`f(x)=${cf(a, R`\ln x`)}${pm(b)}x,\quad x=1`, f: x => a * Math.log(x) + b * x, fp: x => a / x + b, fpt: R`\frac{${a}}{x}${pm(b)}`, x0: 1, y0: b, m: a + b, dom: POS },
      { q: R`f(x)=e^{${cf(a, 'x')}}${pm(b)}x,\quad x=0`, f: x => Math.exp(a * x) + b * x, fp: x => a * Math.exp(a * x) + b, fpt: R`${a}e^{${cf(a, 'x')}}${pm(b)}`, x0: 0, y0: 1, m: a + b }]); }
  else { const m = ri(1, 4), x0 = ri(-2, 3), k = m * m - x0;
    o = { q: R`f(x)=\sqrt{${xp(k)}},\quad x=${x0}`, f: x => Math.sqrt(x + k), fp: x => 1 / (2 * Math.sqrt(x + k)), fpt: R`\frac{1}{2\sqrt{${xp(k)}}}`, x0, y0: m, m: 1 / (2 * m), mt: fr(1, 2 * m), dom: [x0 - 0.5, x0, x0 + 1, x0 + 2.5].map(t => t + 0.01) }; }
  const mt = o.mt || String(o.m), line = x => o.y0 + o.m * (x - o.x0);
  const lineT = o.mt ? sum([[1, 2 * o.y0, 'x'], [2 * o.y0 * o.y0 - o.x0, 2 * o.y0]]) : poly([o.m, o.y0 - o.m * o.x0]);
  return { ask: 'Troba la recta tangent a la gràfica en el punt indicat', q: o.q, ans: F(line, `y=${lineT}`), fin: 'Escriu la recta tangent ($y=\\ldots$):',
    steps: [{ p: R`Calcula $f'(x)$.`, a: F(o.fp, o.fpt, { dom: o.dom }) }, { p: R`Pendent: $f'(${o.x0})=$`, a: N(o.m, mt) }, { p: R`Punt de tangència: $f(${o.x0})=$`, a: N(o.y0) }],
    sol: R`$$y=f(${o.x0})+f'(${o.x0})\,(${xm(o.x0)})=${o.y0}${o.m === 1 ? '+' : o.m === -1 ? '-' : mt.startsWith('-') ? mt : '+' + mt}(${xm(o.x0)})\ \Rightarrow\ y=${lineT}.$$`.replace(/\(x\)/g, 'x'), viz: { kind: 'der', f: o.f, fp: o.fp, x0: o.x0, tangent: true } };
} });
})(typeof window !== 'undefined' ? window : globalThis);
