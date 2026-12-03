/* gen-cx.js — integrals reals calculades amb variable complexa (teorema dels residus) */
(function (G) {
'use strict';
const K = G.CORE;
const { ri, pick, fr, dec, sqrtTex, N, C, cx, cadd, csub, cmul, cdiv, cscale, cexp, cpow, ccosh, cpolar, I } = K;
const R = String.raw;
const T = G.TYPES = G.TYPES || [];
const PI = Math.PI;
const piFrac = (p, q) => { const g = K.gcd(p, q); p /= g; q /= g; return q === 1 ? (p === 1 ? R`\pi` : `${p}\\pi`) : R`\frac{${p === 1 ? '' : p}\pi}{${q}}`; };
const archC = C(R`$\displaystyle\Big|\int_{\text{arc}}\Big|\le\pi R\cdot\max_{|z|=R}|f(z)|\to0$, perquè $|f(z)|\le\frac{M}{R^2}$`, [R`Perquè $f$ és contínua sobre l'arc`, R`Perquè l'arc és cada vegada més petit`], ['La continuïtat no diu res sobre la mida de la integral.', 'L\'arc creix: té longitud $\\pi R$.']);

/* 1. Circumferència unitat */
T.push({ id: 'c-circ', page: 'cx', order: 1, name: 'Circumferència unitat', desc: '$\\int_0^{2\\pi}R(\\cos\\theta,\\sin\\theta)\\,d\\theta$ amb $z=e^{i\\theta}$.',
make(lvl) {
  const PY = [[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [10, 6, 8], [10, 8, 6], [17, 8, 15], [17, 15, 8], [25, 7, 24], [15, 9, 12], [15, 12, 9]];
  let a, b, c, ct, sq = false, sin = Math.random() < 0.5;
  if (lvl === 1) { [a, b, c] = pick(PY); ct = String(c); }
  else if (lvl === 2) { a = ri(2, 9); b = ri(1, a - 1); c = Math.sqrt(a * a - b * b); ct = Number.isInteger(c) ? String(c) : sqrtTex(a * a - b * b); }
  else { [a, b, c] = pick(PY); ct = String(c); sq = true; sin = false; }
  // c = k√m (forma simplificada) per escriure el pol i el resultat
  const d2 = a * a - b * b; let kk = 1, mm = d2; for (let t = 2; t * t <= mm; t++) while (mm % (t * t) === 0) { mm /= t * t; kk *= t; }
  const trig = sin ? R`\sin\theta` : R`\cos\theta`;
  const q = sq ? R`\int_0^{2\pi}\frac{d\theta}{(${a}+${b}${trig})^2}` : R`\int_0^{2\pi}\frac{d\theta}{${a}+${b === 1 ? '' : b}${trig}}`;
  const v = sq ? 2 * PI * a / c ** 3 : 2 * PI / c;
  const vt = sq ? (() => { const g = K.gcd(2 * a, c ** 3); return R`\frac{${2 * a / g === 1 ? '' : 2 * a / g}\pi}{${c ** 3 / g}}`; })() : Number.isInteger(c) ? piFrac(2, c) : (g2 => R`\frac{${2 / g2 === 1 ? '' : 2 / g2}\pi}{${kk / g2 === 1 ? '' : kk / g2}\sqrt{${mm}}}`)(K.gcd(2, kk));
  const zp = sin ? cx(0, (c - a) / b) : cx((c - a) / b, 0), zm = sin ? cx(0, (-a - c) / b) : cx((-a - c) / b, 0);
  const ztx = Number.isInteger(c) ? fr(c - a, b) : (g3 => { const A_ = a / g3, K_ = kk / g3, B_ = b / g3, num = R`-${A_}+${K_ === 1 ? '' : K_}\sqrt{${mm}}`; return B_ === 1 ? num : R`\frac{${num}}{${B_}}`; })(K.gcd(K.gcd(a, kk), b));
  const zpt = sin ? (/^-?\\frac/.test(ztx) || /^-?\d+$/.test(ztx) ? (ztx.startsWith('-') ? `-${ztx.slice(1)}i` : `${ztx}i`) : `(${ztx})i`) : ztx;
  const res = sq ? cx(0, -a / c ** 3) : cx(0, -1 / c);
  const rest = sq ? (() => { const g = K.gcd(a, c ** 3); return R`-\frac{${a / g === 1 ? '' : a / g}i}{${c ** 3 / g}}`; })() : R`-\frac{i}{${kk === 1 && mm !== 1 ? '' : kk}${mm === 1 ? '' : R`\sqrt{${mm}}`}}`.replace('{1}', '{1}');
  const f = sq ? z => cdiv(cscale(z, 4), cmul(I, (w => cmul(w, w))(cadd(cadd(cscale(cmul(z, z), b), cscale(z, 2 * a)), cx(b)))))
    : sin ? z => cdiv(cx(2), csub(cadd(cscale(cmul(z, z), b), cmul(cx(0, 2 * a), z)), cx(b)))
      : z => cdiv(cx(2), cmul(I, cadd(cadd(cscale(cmul(z, z), b), cscale(z, 2 * a)), cx(b))));
  const poly = sin ? R`${b}z^2+${2 * a}iz-${b}` : R`${b}z^2+${2 * a}z+${b}`;
  return { q, ans: N(v, vt), viz: { kind: 'cx', contour: 'circ', f, poles: [{ z: zp, res }, { z: zm, res: cscale(res, -1) }], R: 1, Rmin: 0.05, Rmax: Math.max(1.4, Math.abs((a + c) / b) * 1.25), param: 'r' },
    steps: [{ p: R`Amb $z=e^{i\theta}$, com s'escriu $${trig}$?`, a: sin ? C(R`$\frac{1}{2i}\left(z-\frac1z\right)$`, [R`$\frac12\left(z+\frac1z\right)$`, R`$z-\frac1z$`]) : C(R`$\frac12\left(z+\frac1z\right)$`, [R`$\frac{1}{2i}\left(z-\frac1z\right)$`, R`$z+\frac1z$`]), h: [R`$e^{\pm i\theta}=\cos\theta\pm i\sin\theta$.`] },
      { p: R`I $d\theta$?`, a: C(R`$d\theta=\frac{dz}{iz}$`, [R`$d\theta=iz\,dz$`, R`$d\theta=dz$`]) },
      { p: R`Els pols són les arrels de $${poly}$${sq ? ' (dobles)' : ''}. Quin queda dins de $|z|=1$?`, a: N(zp.im ? cx(0, zp.im) : zp.re, zpt), h: ['El producte de les dues arrels té mòdul 1: una és dins i l\'altra fora.'] },
      { p: R`Calcula el residu en aquest pol.`, a: N(res, rest), h: [sq ? R`Pol doble: $\operatorname{Res}=\lim_{z\to z_0}\frac{d}{dz}\big[(z-z_0)^2f(z)\big]$.` : R`Pol simple de $\frac{P}{Q}$: $\operatorname{Res}=\frac{P(z_0)}{Q'(z_0)}$.`] }],
    sol: R`Amb $z=e^{i\theta}$ la integral passa a ser $\oint_{|z|=1}$ d'una funció racional. L'únic pol interior és $z_0=${zpt}$, amb residu $${rest}$: $$${q}=2\pi i\cdot\left(${rest}\right)=${vt}.$$` };
} });

/* 2. Semicercle: racionals */
T.push({ id: 'c-semi', page: 'cx', order: 2, name: 'Semicercle («sunrise»): racionals', desc: '$\\int_{-\\infty}^{\\infty}\\frac{P}{Q}$ amb $\\operatorname{gr}Q\\ge\\operatorname{gr}P+2$.',
make(lvl) {
  let o;
  if (lvl === 1) { const a = ri(1, 4); o = { q: R`\frac{dx}{x^2+${a * a}}`, f: z => cdiv(cx(1), cadd(cmul(z, z), cx(a * a))), poles: [{ z: cx(0, a), res: cx(0, -1 / (2 * a)) }, { z: cx(0, -a), res: cx(0, 1 / (2 * a)) }], n: 1, s: cx(0, -1 / (2 * a)), st: R`-\frac{i}{${2 * a}}`, v: PI / a, vt: piFrac(1, a) }; }
  else if (lvl === 2) {
    const k = ri(0, 2);
    if (k === 0) { const a = ri(1, 2), b = ri(a + 1, 4), D = 2 * a * b * (a + b);
      o = { q: R`\frac{dx}{(x^2+${a * a})(x^2+${b * b})}`, f: z => cdiv(cx(1), cmul(cadd(cmul(z, z), cx(a * a)), cadd(cmul(z, z), cx(b * b)))),
        poles: [{ z: cx(0, a), res: cx(0, -1 / (2 * a * (b * b - a * a))) }, { z: cx(0, b), res: cx(0, 1 / (2 * b * (b * b - a * a))) }, { z: cx(0, -a), res: cx(0, 1 / (2 * a * (b * b - a * a))) }, { z: cx(0, -b), res: cx(0, -1 / (2 * b * (b * b - a * a))) }],
        n: 2, s: cx(0, -1 / D), st: R`-\frac{i}{${D}}`, v: PI / (a * b * (a + b)), vt: piFrac(1, a * b * (a + b)) }; }
    else if (k === 1) { const p = K.nz(-3, 3), kk = ri(1, 3), qq = p * p + kk * kk;
      o = { q: R`\frac{dx}{${K.poly([1, 2 * p, qq])}}`, f: z => cdiv(cx(1), cadd(cadd(cmul(z, z), cscale(z, 2 * p)), cx(qq))), poles: [{ z: cx(-p, kk), res: cx(0, -1 / (2 * kk)) }, { z: cx(-p, -kk), res: cx(0, 1 / (2 * kk)) }], n: 1, s: cx(0, -1 / (2 * kk)), st: R`-\frac{i}{${2 * kk}}`, v: PI / kk, vt: piFrac(1, kk) }; }
    else { const a = ri(1, 2);
      o = { q: R`\frac{dx}{(x^2+${a * a})^2}`, f: z => { const w = cadd(cmul(z, z), cx(a * a)); return cdiv(cx(1), cmul(w, w)); }, poles: [{ z: cx(0, a), res: cx(0, -1 / (4 * a ** 3)) }, { z: cx(0, -a), res: cx(0, 1 / (4 * a ** 3)) }], n: 1, s: cx(0, -1 / (4 * a ** 3)), st: R`-\frac{i}{${4 * a ** 3}}`, v: PI / (2 * a ** 3), vt: piFrac(1, 2 * a ** 3), dbl: true }; }
  } else {
    const zs = [cpolar(1, PI / 4), cpolar(1, 3 * PI / 4), cpolar(1, -3 * PI / 4), cpolar(1, -PI / 4)];
    if (Math.random() < 0.5) { const a = ri(1, 2), a4 = a ** 4;
      o = { q: R`\frac{dx}{x^4+${a4}}`, f: z => cdiv(cx(1), cadd(cmul(cmul(z, z), cmul(z, z)), cx(a4))), poles: zs.map(w => { const z = cscale(w, a); return { z, res: cscale(z, -1 / (4 * a4)) }; }), n: 2, s: cx(0, -Math.SQRT2 / (4 * a ** 3)), st: R`-\frac{\sqrt{2}\,i}{${4 * a ** 3}}`, v: PI / (Math.SQRT2 * a ** 3), vt: a === 1 ? R`\frac{\pi}{\sqrt{2}}` : R`\frac{\pi}{${a ** 3}\sqrt{2}}` }; }
    else o = { q: R`\frac{x^2}{x^4+1}\,dx`, f: z => cdiv(cmul(z, z), cadd(cmul(cmul(z, z), cmul(z, z)), cx(1))), poles: zs.map(z => ({ z, res: cdiv(cx(1), cscale(z, 4)) })), n: 2, s: cx(0, -Math.SQRT2 / 4), st: R`-\frac{\sqrt{2}\,i}{4}`, v: PI / Math.SQRT2, vt: R`\frac{\pi}{\sqrt{2}}` };
  }
  const q = R`\int_{-\infty}^{\infty}${o.q.includes('dx') ? o.q : o.q + R`\,dx`}`;
  return { q, ans: N(o.v, o.vt), viz: { kind: 'cx', contour: 'semi', f: o.f, poles: o.poles, R: Math.max(...o.poles.map(p => Math.hypot(p.z.re, p.z.im))) + 1.3, Rmin: 0.3, Rmax: 8, param: 'R' },
    steps: [{ p: 'Quin contorn fas servir?', a: C(R`El semicercle superior: $[-R,R]$ i l'arc $|z|=R$, $\operatorname{Im}z\ge0$`, ['La circumferència unitat', 'Un forat de pany al voltant de l\'eix real positiu']) },
      { p: R`Quants pols de $f(z)$ queden dins del semicercle quan $R$ és gran?`, a: N(o.n), h: ['Busca les arrels del denominador amb part imaginària positiva.'] },
      { p: 'Calcula la suma dels residus en aquests pols.', a: N(o.s, o.st), h: [o.dbl ? R`Pol doble: $\operatorname{Res}=\lim\frac{d}{dz}\big[(z-z_0)^2f\big]$.` : R`Pols simples: $\operatorname{Res}_{z_0}\frac PQ=\frac{P(z_0)}{Q'(z_0)}$.`] },
      { p: 'Per què la integral sobre l\'arc tendeix a 0 quan $R\\to\\infty$?', a: archC }],
    sol: R`$$${q}=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}=2\pi i\left(${o.st}\right)=${o.vt}.$$` };
} });

/* 3. Semicercle amb el lema de Jordan */
T.push({ id: 'c-jordan', page: 'cx', order: 3, name: 'Lema de Jordan', desc: '$\\int\\frac{\\cos kx}{Q(x)}$: integra $e^{ikz}$ i pren la part real.',
make(lvl) {
  const k = ri(1, 3), a = ri(1, 3);
  const eT = (kk, aa) => `e^{-${kk * aa}}`;
  let o;
  if (lvl === 1) o = { q: R`\frac{\cos ${k === 1 ? '' : k}x}{x^2+${a * a}}`, f: z => cdiv(cexp(cmul(cx(0, k), z)), cadd(cmul(z, z), cx(a * a))), poles: [{ z: cx(0, a), res: cx(0, -Math.exp(-k * a) / (2 * a)) }, { z: cx(0, -a), res: cx(0, 0) }], fz: R`\frac{e^{${k === 1 ? '' : k}iz}}{z^2+${a * a}}`, s: cx(0, -Math.exp(-k * a) / (2 * a)), st: R`-\frac{${eT(k, a)}}{${2 * a}}i`, v: PI * Math.exp(-k * a) / a, vt: (a === 1 ? R`\pi\,` : R`\frac{\pi}{${a}}`) + eT(k, a), part: 'Re' };
  else if (lvl === 2) o = { q: R`\frac{x\sin ${k === 1 ? '' : k}x}{x^2+${a * a}}`, f: z => cdiv(cmul(z, cexp(cmul(cx(0, k), z))), cadd(cmul(z, z), cx(a * a))), poles: [{ z: cx(0, a), res: cx(Math.exp(-k * a) / 2, 0) }, { z: cx(0, -a), res: cx(0, 0) }], fz: R`\frac{z\,e^{${k === 1 ? '' : k}iz}}{z^2+${a * a}}`, s: Math.exp(-k * a) / 2, st: R`\frac{${eT(k, a)}}{2}`, v: PI * Math.exp(-k * a), vt: R`\pi ${eT(k, a)}`, part: 'Im' };
  else { const b = ri(a + 1, 4), d = b * b - a * a;
    const ra = cx(0, -Math.exp(-k * a) / (2 * a * d)), rb = cx(0, Math.exp(-k * b) / (2 * b * d));
    o = { q: R`\frac{\cos ${k === 1 ? '' : k}x}{(x^2+${a * a})(x^2+${b * b})}`, f: z => cdiv(cexp(cmul(cx(0, k), z)), cmul(cadd(cmul(z, z), cx(a * a)), cadd(cmul(z, z), cx(b * b)))), poles: [{ z: cx(0, a), res: ra }, { z: cx(0, b), res: rb }, { z: cx(0, -a), res: cx(0) }, { z: cx(0, -b), res: cx(0) }], fz: R`\frac{e^{${k === 1 ? '' : k}iz}}{(z^2+${a * a})(z^2+${b * b})}`, s: cadd(ra, rb), st: R`\frac{i}{${2 * d}}\left(\frac{${eT(k, b)}}{${b}}-${a === 1 ? eT(k, a) : R`\frac{${eT(k, a)}}{${a}}`}\right)`, v: PI / d * (Math.exp(-k * a) / a - Math.exp(-k * b) / b), vt: R`\frac{\pi}{${d}}\left(${a === 1 ? eT(k, a) : R`\frac{${eT(k, a)}}{${a}}`}-\frac{${eT(k, b)}}{${b}}\right)`, part: 'Re' }; }
  const q = R`\int_{-\infty}^{\infty}${o.q}\,dx`;
  return { q, ans: N(o.v, o.vt), viz: { kind: 'cx', contour: 'semi', f: o.f, poles: o.poles, R: Math.max(...o.poles.map(p => Math.hypot(p.z.re, p.z.im))) + 1.3, Rmin: 0.5, Rmax: 14, param: 'R', jordan: true },
    steps: [{ p: 'Quina funció complexa integres sobre el semicercle superior?', a: C(R`$${o.fz}$, i al final en prenc la part ${o.part === 'Re' ? 'real' : 'imaginària'}`, [R`$${o.fz.replace(/e\^\{(\d*)iz\}/, '\\cos $1z').replace('z\\,\\cos', 'z\\cos')}$ directament`, R`$${o.fz.replace(/e\^\{(\d*)iz\}/, 'e^{-$1iz}')}$`]),
        h: [R`$|\cos(kz)|$ creix com $\frac12e^{k|\operatorname{Im}z|}$, mentre que $|e^{ikz}|=e^{-k\operatorname{Im}z}\le1$ al semipla superior.`] },
      { p: R`Calcula la suma dels residus al semipla superior.`, a: N(o.s, o.st) },
      { p: 'Per què la integral sobre l\'arc tendeix a 0?', a: C(R`Lema de Jordan: $\int_0^\pi e^{-kR\sin\theta}d\theta<\frac{\pi}{kR}$, i la part racional tendeix a 0`, [R`Perquè $|e^{ikz}|=1$ sobre tot l'arc`, R`Perquè la funció és parella`], ['Només és cert a l\'eix real; a dalt $|e^{ikz}|=e^{-k\\operatorname{Im}z}$.', 'La paritat no controla l\'arc.']) }],
    sol: R`$$\int_{-\infty}^{\infty}${o.fz.replace(/z/g, 'x')}\,dx=2\pi i\left(${o.st}\right),\quad\text{i en prenem la part ${o.part === 'Re' ? 'real' : 'imaginària'}: }${o.vt}.$$` };
} });

/* 4. Contorn indentat */
T.push({ id: 'c-indent', page: 'cx', order: 4, name: 'Contorn amb indentació', desc: 'Pols sobre l\'eix real: valor principal i semicercle petit.',
make(lvl) {
  const k = ri(1, 4);
  let o;
  if (lvl === 1) { const half = Math.random() < 0.5;
    o = { q: half ? R`\int_0^{\infty}\frac{\sin ${k === 1 ? '' : k}x}{x}\,dx` : R`\int_{-\infty}^{\infty}\frac{\sin ${k === 1 ? '' : k}x}{x}\,dx`, f: z => cdiv(cexp(cmul(cx(0, k), z)), z), poles: [{ z: cx(0), res: cx(1), onAxis: true }], fz: R`\frac{e^{${k === 1 ? '' : k}iz}}{z}`, r0: 1, r0t: '1', v: half ? PI / 2 : PI, vt: half ? R`\frac{\pi}{2}` : R`\pi`, part: 'Im', half }; }
  else if (lvl === 2) { const a = ri(1, 3);
    o = { q: R`\int_{-\infty}^{\infty}\frac{\sin ${k === 1 ? '' : k}x}{x(x^2+${a * a})}\,dx`, f: z => cdiv(cexp(cmul(cx(0, k), z)), cmul(z, cadd(cmul(z, z), cx(a * a)))), poles: [{ z: cx(0), res: cx(1 / (a * a)), onAxis: true }, { z: cx(0, a), res: cx(-Math.exp(-k * a) / (2 * a * a)) }, { z: cx(0, -a), res: cx(0) }], fz: R`\frac{e^{${k === 1 ? '' : k}iz}}{z(z^2+${a * a})}`, r0: 1 / (a * a), r0t: fr(1, a * a), extra: { p: R`Residu al pol $z=${a === 1 ? '' : a}i$:`, a: N(-Math.exp(-k * a) / (2 * a * a), R`-\frac{e^{-${k * a}}}{${2 * a * a}}`) }, v: PI * (1 - Math.exp(-k * a)) / (a * a), vt: R`\frac{\pi}{${a * a}}\left(1-e^{-${k * a}}\right)`.replace(R`\frac{\pi}{1}`, R`\pi`), part: 'Im' }; }
  else o = { q: R`\int_{-\infty}^{\infty}\frac{1-\cos ${k === 1 ? '' : k}x}{x^2}\,dx`, f: z => cdiv(csub(cx(1), cexp(cmul(cx(0, k), z))), cmul(z, z)), poles: [{ z: cx(0), res: cx(0, -k), onAxis: true }], fz: R`\frac{1-e^{${k === 1 ? '' : k}iz}}{z^2}`, r0: cx(0, -k), r0t: `-${k === 1 ? '' : k}i`, v: PI * k, vt: k === 1 ? R`\pi` : `${k}\\pi`, part: 'Re' };
  return { q: o.q, ans: N(o.v, o.vt), viz: { kind: 'cx', contour: 'indent', f: o.f, poles: o.poles, R: 5, Rmin: 1, Rmax: 30, eps: 0.4, epsMin: 0.02, epsMax: 0.9, param: 'R' },
    steps: [{ p: 'Quina funció integres?', a: C(R`$${o.fz}$ i en prenc la part ${o.part === 'Re' ? 'real' : 'imaginària'}`, [R`$${o.fz.replace(/e\^\{(\d*)iz\}/, '\\sin $1z')}$`, R`$${o.fz.replace(/e\^\{(\d*)iz\}/, 'e^{-$1iz}')}$`]) },
      { p: R`El pol $z=0$ és sobre el camí. L'esquivem amb un semicercle petit de radi $\varepsilon$ per dalt, en sentit horari. Què aporta quan $\varepsilon\to0$?`, a: C(R`$-\pi i\operatorname{Res}(f,0)$`, [R`$-2\pi i\operatorname{Res}(f,0)$`, '$0$'], ['Només és mitja volta.', 'Si $f$ té un pol simple, el semicercle petit no s\'anul·la.']) },
      { p: R`Calcula $\operatorname{Res}(f,0)$.`, a: N(o.r0, o.r0t) }, ...(o.extra ? [o.extra] : [])],
    sol: R`$$\operatorname{VP}\!\int_{-\infty}^{\infty}${o.fz.replace(/z/g, 'x')}\,dx=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}+\pi i\operatorname{Res}(f,0).$$ Prenent la part ${o.part === 'Re' ? 'real' : 'imaginària'}${o.half ? ' i dividint per 2 (l\'integrand és parell)' : ''}: $${o.vt}$.` };
} });

/* 5. Sector circular */
T.push({ id: 'c-sector', page: 'cx', order: 5, name: 'Sector circular («tros de pizza»)', desc: '$\\int_0^\\infty\\frac{dx}{x^n+a^n}$ amb un sector d\'angle $\\frac{2\\pi}{n}$.',
make(lvl) {
  const n = lvl === 2 ? ri(5, 8) : ri(3, 4), a = lvl === 3 ? ri(2, 3) : 1, an = a ** n;
  const z0 = cpolar(a, PI / n), res = cscale(z0, -1 / (n * an));
  const v = PI / (n * a ** (n - 1) * Math.sin(PI / n));
  const vt = lvl === 2 ? R`\frac{\pi}{${n}\sin\frac{\pi}{${n}}}` : n === 3 ? (a === 1 ? R`\frac{2\pi}{3\sqrt{3}}` : R`\frac{2\pi}{${3 * a * a}\sqrt{3}}`) : (a === 1 ? R`\frac{\pi}{2\sqrt{2}}` : R`\frac{\pi}{${2 * a ** 3}\sqrt{2}}`);
  const poles = Array.from({ length: n }, (_, j) => { const z = cpolar(a, PI * (2 * j + 1) / n); return { z, res: cscale(z, -1 / (n * an)) }; });
  const z0t = `${a === 1 ? '' : a}e^{i\\pi/${n}}`;
  return { q: R`\int_0^{\infty}\frac{dx}{x^{${n}}+${an}}`, ans: N(v, vt), viz: { kind: 'cx', contour: 'sector', f: z => { let w = cx(1); for (let i = 0; i < n; i++) w = cmul(w, z); return cdiv(cx(1), cadd(w, cx(an))); }, poles, R: 2 * a, Rmin: 0.2, Rmax: 6 * a, phi: 2 * PI / n, param: 'R' },
    steps: [{ p: 'Quin angle té el sector que fas servir?', a: C(R`$${piFrac(2, n)}$, perquè $z^{${n}}$ no canvia en girar aquest angle`, [R`$\frac{\pi}{${n}}$`, R`$\pi$`], ['Amb aquest angle $z^n$ canvia de signe.', 'Llavors necessitaries tot l\'eix real, i la integral només va de $0$ a $\\infty$.']) },
      { p: R`Sobre el radi $z=re^{2\pi i/${n}}$ (recorregut cap a l'origen), què val la integral?`, a: C(R`$-e^{2\pi i/${n}}\,I$`, [R`$e^{2\pi i/${n}}\,I$`, '$-I$'], ['Compte amb el sentit: es recorre de fora cap a dins.', 'Falta el factor $dz=e^{2\\pi i/n}dr$.']) },
      { p: 'Quin és l\'únic pol dins del sector?', a: N(z0, z0t), h: [R`Arrels de $z^{${n}}=-${an}$: $z=${a === 1 ? '' : a}e^{i\pi(2j+1)/${n}}$.`] },
      { p: 'Calcula el residu en aquest pol.', a: N(res, R`-\frac{e^{i\pi/${n}}}{${n * a ** (n - 1)}}`), h: [R`$\frac{1}{Q'(z_0)}=\frac{1}{${n}z_0^{${n - 1}}}=\frac{z_0}{${n}z_0^{${n}}}$, i $z_0^{${n}}=-${an}$.`] }],
    sol: R`$$\left(1-e^{2\pi i/${n}}\right)I=2\pi i\operatorname{Res}_{z_0}\ \Rightarrow\ I=${vt}.$$` };
} });

/* 6. Forat de pany */
T.push({ id: 'c-key', page: 'cx', order: 6, name: 'Forat de pany («Pacman»)', desc: 'Tall de branca: $\\int_0^\\infty\\frac{x^{\\alpha-1}}{x+a}\\,dx$.',
make(lvl) {
  let p, qd, a = 1;
  if (lvl === 1) { p = 1; qd = 2; }
  else if (lvl === 2) [p, qd] = pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 6], [5, 6]]);
  else { [p, qd] = pick([[1, 2], [1, 3]]); a = ri(2, 4); }
  const al = p / qd, ex = al - 1;
  const sinT = { 2: '1', 3: R`\frac{\sqrt{3}}{2}`, 4: R`\frac{\sqrt{2}}{2}`, 6: R`\frac12` }[qd];
  const base = { 2: R`\pi`, 3: R`\frac{2\pi}{\sqrt{3}}`, 4: R`\sqrt{2}\,\pi`, 6: R`2\pi` }[qd];
  const v = PI * a ** ex / Math.sin(PI * al);
  const vt = a === 1 ? base : qd === 2 ? R`\frac{\pi}{\sqrt{${a}}}` : R`\frac{2\pi}{\sqrt{3}\,\sqrt[3]{${a * a}}}`;
  const q = lvl === 1 ? R`\int_0^{\infty}\frac{dx}{\sqrt{x}\,(1+x)}` : R`\int_0^{\infty}\frac{x^{-${fr(qd - p, qd)}}}{x+${a}}\,dx`;
  const res = cmul(cx(a ** ex), cexp(cx(0, PI * ex)));
  const rest = (a === 1 ? '' : `${a}^{-${fr(qd - p, qd)}}`) + `e^{-${piFrac(qd - p, qd).replace('\\pi', '\\pi i')}}`;
  return { q, ans: N(v, vt), viz: { kind: 'cx', contour: 'key', f: z => cdiv(cpow(z, ex, true), cadd(z, cx(a))), poles: [{ z: cx(-a), res }], R: 2 * a + 1, Rmin: a + 0.5, Rmax: 25 * a, eps: 0.3, epsMin: 0.01, epsMax: Math.min(0.9, a - 0.1), param: 'R' },
    steps: [{ p: R`On poses el tall de branca de $z^{${fr(p - qd, qd)}}$?`, a: C(R`Sobre l'eix real positiu, amb $0\le\arg z<2\pi$`, [R`Sobre l'eix real negatiu, amb $-\pi<\arg z\le\pi$`, R`No cal cap tall`], ['Llavors el pol $z=-a$ quedaria sobre el tall.', 'Una potència no entera és multivaluada.']) },
      { p: R`A la vora de sota del tall, $z=xe^{2\pi i}$. Quant val $z^{${fr(p - qd, qd)}}$?`, a: C(R`$x^{${fr(p - qd, qd)}}e^{2\pi i(${fr(p - qd, qd)})}$`, [R`$x^{${fr(p - qd, qd)}}$`, R`$-x^{${fr(p - qd, qd)}}$`], ['Llavors les dues vores es cancel·larien.', '']) },
      { p: R`Calcula el residu a $z=-${a}=${a === 1 ? '' : a}e^{i\pi}$.`, a: N(res, rest), h: [R`$\operatorname{Res}=z^{\alpha-1}\big|_{z=${a === 1 ? '' : a}e^{i\pi}}$ amb l'argument de la branca triada.`] }],
    sol: R`Els cercles gran i petit no contribueixen. Les dues vores donen $\left(1-e^{2\pi i\alpha}\right)I$ amb $\alpha=${fr(p, qd)}$, i $$\left(1-e^{2\pi i\alpha}\right)I=2\pi i\operatorname{Res}\ \Rightarrow\ I=\frac{\pi\,${a === 1 ? '' : `${a}^{\\alpha-1}`}}{\sin\pi\alpha}=${vt}\quad\left(\sin\pi\alpha=${sinT}\right).$$` };
} });

/* 7. Rectangle */
T.push({ id: 'c-rect', page: 'cx', order: 7, name: 'Contorn rectangular', desc: 'Periodicitat en la direcció imaginària: $e^{x}$, $\\cosh$, gaussianes.',
make(lvl) {
  if (lvl === 1) { const b = ri(1, 4), h = b / 2;
    const vt = R`\sqrt{\pi}\,e^{-${fr(b * b, 4)}}`.replace('e^{-1}', 'e^{-1}');
    return { q: R`\int_{-\infty}^{\infty}e^{-x^2}\cos ${b === 1 ? '' : b}x\,dx`, ans: N(Math.sqrt(PI) * Math.exp(-b * b / 4), vt), viz: { kind: 'cx', contour: 'rect', f: z => cexp(cscale(cmul(z, z), -1)), poles: [], R: 3, Rmin: 0.5, Rmax: 6, h, param: 'R' },
      steps: [{ p: R`Integres $e^{-z^2}$ sobre un rectangle de vèrtexs $\pm R$ i $\pm R+ih$. Quina alçada $h$ tries?`, a: C(R`$h=${fr(b, 2)}$, perquè $e^{-(x+ih)^2}$ produeix $\cos ${b === 1 ? '' : b}x$`, [R`$h=${b}$`, R`$h=2\pi$`]) },
        { p: 'Quant val la integral sobre tot el contorn tancat?', a: N(0), h: ['$e^{-z^2}$ és entera: no té pols.'] },
        { p: R`Quant val $\int_{-\infty}^{\infty}e^{-x^2}dx$?`, a: N(Math.sqrt(PI), R`\sqrt{\pi}`) }],
      sol: R`Els costats verticals tendeixen a 0. El costat de dalt dona $-e^{h^2}\int e^{-x^2}e^{-2ihx}dx$, i per tant $$\int_{-\infty}^{\infty}e^{-x^2}\cos ${b === 1 ? '' : b}x\,dx=e^{-h^2}\sqrt{\pi}=${vt}.$$` };
  }
  if (lvl === 2) { const k = ri(1, 3), h = PI / k, zp = cx(0, PI / (2 * k));
    return { q: R`\int_{-\infty}^{\infty}\frac{dx}{\cosh ${k === 1 ? '' : k}x}`, ans: N(PI / k, piFrac(1, k)), viz: { kind: 'cx', contour: 'rect', f: z => cdiv(cx(1), ccosh(cscale(z, k))), poles: [{ z: zp, res: cx(0, -1 / k) }, { z: cx(0, 3 * PI / (2 * k)), res: cx(0, 1 / k) }], R: 3, Rmin: 0.5, Rmax: 8, h, param: 'R' },
      steps: [{ p: 'Quina alçada té el rectangle?', a: C(R`$h=${piFrac(1, k)}$, perquè $\cosh(${k === 1 ? '' : k}(z+ih))=-\cosh ${k === 1 ? '' : k}z$`, [R`$h=${piFrac(2, k)}$`, R`$h=1$`]) },
        { p: R`Quin pol hi ha dins del rectangle?`, a: N(zp, R`${piFrac(1, 2 * k).replace('\\pi', '\\pi i')}`) },
        { p: 'Calcula-hi el residu.', a: N(cx(0, -1 / k), k === 1 ? '-i' : R`-\frac{i}{${k}}`), h: [R`$\frac{1}{(\cosh ${k === 1 ? '' : k}z)'}=\frac{1}{${k === 1 ? '' : k}\sinh ${k === 1 ? '' : k}z}$, i $\sinh(i\pi/2)=i$.`] }],
      sol: R`El costat de dalt aporta $+I$ (canvi de signe del $\cosh$ i del sentit). Així $2I=2\pi i\cdot\left(-\frac{i}{${k}}\right)$ i $I=${piFrac(1, k)}$.` };
  }
  const [p, qd] = pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 6], [5, 6]]), al = p / qd;
  const base = { 3: R`\frac{2\pi}{\sqrt{3}}`, 4: R`\sqrt{2}\,\pi`, 6: R`2\pi` }[qd];
  const alT = fr(p, qd);
  return { q: R`\int_{-\infty}^{\infty}\frac{e^{${alT}x}}{1+e^{x}}\,dx`, ans: N(PI / Math.sin(PI * al), base), viz: { kind: 'cx', contour: 'rect', f: z => cdiv(cexp(cscale(z, al)), cadd(cx(1), cexp(z))), poles: [{ z: cx(0, PI), res: cscale(cexp(cx(0, PI * al)), -1) }], R: 4, Rmin: 1, Rmax: 14, h: 2 * PI, param: 'R' },
    steps: [{ p: 'Quina alçada té el rectangle?', a: C(R`$2\pi$, perquè $e^{z+2\pi i}=e^{z}$`, [R`$\pi$`, '$1$']) },
      { p: R`El costat de dalt ($z=x+2\pi i$, recorregut cap a l'esquerra) què aporta?`, a: C(R`$-e^{2\pi i\cdot ${alT}}\,I$`, ['$I$', '$-I$']) },
      { p: R`Calcula el residu al pol $z=\pi i$.`, a: N(cscale(cexp(cx(0, PI * al)), -1), R`-e^{${piFrac(p, qd).replace('\\pi', '\\pi i')}}`), h: [R`$\frac{P(z_0)}{Q'(z_0)}=\frac{e^{\alpha z_0}}{e^{z_0}}$ amb $e^{\pi i}=-1$.`] }],
    sol: R`$$\left(1-e^{2\pi i\alpha}\right)I=2\pi i\left(-e^{i\pi\alpha}\right)\ \Rightarrow\ I=\frac{\pi}{\sin\pi\alpha}=${base}\quad(\alpha=${alT}).$$` };
} });

/* 8. Fresnel */
T.push({ id: 'c-fresnel', page: 'cx', order: 8, name: 'Integrals de Fresnel', desc: 'Sector d\'angle $\\frac{\\pi}{4}$ amb $e^{iaz^2}$ i cap pol.',
make(lvl) {
  const a = lvl === 3 ? ri(2, 4) : 1, cos = lvl === 1 || (lvl === 3 && Math.random() < 0.5);
  const v = 0.5 * Math.sqrt(PI / (2 * a)), vt = a === 1 ? R`\frac{\sqrt{2\pi}}{4}` : R`\frac12\sqrt{\frac{\pi}{${2 * a}}}`;
  const q = R`\int_0^{\infty}${cos ? R`\cos` : R`\sin`}(${a === 1 ? '' : a}x^2)\,dx`;
  return { q, ans: N(v, vt), viz: { kind: 'cx', contour: 'sector', f: z => cexp(cmul(cx(0, a), cmul(z, z))), poles: [], R: 2.5, Rmin: 0.3, Rmax: 6, phi: PI / 4, param: 'R' },
    steps: [{ p: R`Integres $e^{i${a === 1 ? '' : a}z^2}$ sobre un sector. Quin angle?`, a: C(R`$\frac\pi4$: sobre $z=re^{i\pi/4}$ tens $z^2=ir^2$ i l'exponent es fa real i negatiu`, [R`$\frac\pi2$`, R`$\pi$`], ['Sobre $z=re^{i\\pi/2}$, $iz^2=-ir^2$: segueix oscil·lant.', '']) },
      { p: 'Quant val la integral sobre el contorn tancat?', a: N(0), h: ['No hi ha cap pol.'] },
      { p: R`Quant val $\int_0^\infty e^{-r^2}dr$?`, a: N(Math.sqrt(PI) / 2, R`\frac{\sqrt{\pi}}{2}`) }],
    sol: R`$$\int_0^\infty e^{i${a === 1 ? '' : a}x^2}dx=e^{i\pi/4}\frac{1}{2}\sqrt{${a === 1 ? R`\pi` : R`\frac{\pi}{${a}}`}}\ \Rightarrow\ ${q}=${vt}$$ (part ${cos ? 'real' : 'imaginària'}).` };
} });
})(typeof window !== 'undefined' ? window : globalThis);
