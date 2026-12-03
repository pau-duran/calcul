/* gen-extra.js — variants addicionals dins de cada tipus (més varietat d'exercicis) */
(function (G) {
'use strict';
const K = G.CORE;
const { ri, nz, pick, fr, sum, poly, polyF, xm, xp, pm, cf, N, F, A, C, POS } = K;
const R = String.raw;
const E = Math.E, PI = Math.PI;
const P1 = s => s === 1 ? '' : s === -1 ? '-' : String(s);   // coeficient davant d'una lletra
const forma = (good) => C(good, [R`$\frac00$`, R`$\frac{\infty}{\infty}$`, R`$\infty-\infty$`, R`$1^\infty$`, R`$0\cdot\infty$`].filter(x => x !== good).slice(0, 2));
const pmx = b => (b > 0 ? '+' : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x';
const lnT = a => R`\ln ${a}`;

/* ---------- constructors ---------- */
const LM = o => ({ q: o.q, ans: N(o.v, o.vt), viz: { kind: o.circle ? 'circle' : 'lim', f: o.f, a: o.a, L: typeof o.v === 'number' ? o.v : null, side: o.side },
  steps: [...(o.form ? [{ p: o.a === Infinity ? R`Quina forma té quan $x\to+\infty$?` : 'Quina forma té?', a: forma(o.form) }] : []), ...(o.steps || [])], sol: o.sol });
const DV = o => ({ q: R`f(x)=${o.q}`, ans: F(o.fp, o.fpt, { dom: o.dom }), steps: o.steps, sol: o.sol || R`$$f'(x)=${o.fpt}.$$`, viz: { kind: 'der', f: o.f, fp: o.fp, x0: o.dom ? o.dom[2] : 1, dom: o.dom } });
const IN = o => ({ q: R`\int ${o.q}\,dx`, ans: A(o.Fn, o.Ft + '+C', { dom: o.dom }), steps: o.steps, sol: o.sol || R`$$\int ${o.q}\,dx=${o.Ft}+C.$$`, viz: { kind: 'int', f: o.f, a: o.dom ? o.dom[0] : (o.a ?? 0), b: o.dom ? o.dom[o.dom.length - 2] : (o.b ?? 2), F: o.Fn } });
const ruleC = (good, bad) => C(good, bad);

const X = {
/* ============ LÍMITS ============ */
'l-subst': {
  1: [() => { const a = ri(-3, 3), b = nz(-4, 4), c = ri(-5, 5), v = (b * a + c) / (a * a + 1); return LM({ q: R`\lim_{x\to ${a}}\frac{${poly([b, c])}}{x^2+1}`, f: x => (b * x + c) / (x * x + 1), a, v, vt: fr(b * a + c, a * a + 1),
      steps: [{ p: R`El denominador $x^2+1$ s'anul·la mai?`, a: C('No: sempre és $\\ge1$, la funció és contínua', ['Sí, a $x=1$', 'Sí, a $x=-1$']) }], sol: R`Contínua (denominador $\ge1$): $$\frac{${b * a + c}}{${a * a + 1}}=${fr(b * a + c, a * a + 1)}.$$` }); },
    () => { const b = nz(-5, 5); return LM({ q: R`\lim_{x\to 0}\left(e^{x}${pmx(b)}\right)`, f: x => Math.exp(x) + b * x, a: 0, v: 1, vt: '1', steps: [{ p: 'Quant val $e^0$?', a: N(1) }], sol: R`$$e^0${pm(b)}\cdot0=1.$$` }); },
    () => { const b = nz(-4, 4); return LM({ q: R`\lim_{x\to\pi}\left(\cos x${pm(b)}\right)`, f: x => Math.cos(x) + b, a: PI, v: b - 1, vt: String(b - 1), steps: [{ p: R`Quant val $\cos\pi$?`, a: N(-1) }], sol: R`$$\cos\pi${pm(b)}=${b - 1}.$$` }); }],
  2: [() => { const [a, k, m] = pick([[2, 5, 3], [3, 7, 4], [4, 9, 5], [1, 3, 2], [3, 16, 5], [2, 12, 4], [4, 20, 6]]); const s = pick([1, -1]) * a; return LM({ q: R`\lim_{x\to ${s}}\sqrt{x^2+${k}}`, f: x => Math.sqrt(x * x + k), a: s, v: m, vt: String(m), steps: [{ p: R`Quant val el radicand a $x=${s}$?`, a: N(m * m) }], sol: R`$$\sqrt{${a * a}+${k}}=\sqrt{${m * m}}=${m}.$$` }); },
    () => { const n = ri(2, 4), b = nz(-5, 5); return LM({ q: R`\lim_{x\to e}\left((\ln x)^{${n}}${pm(b)}\right)`, f: x => Math.log(x) ** n + b, a: E, v: 1 + b, vt: String(1 + b), steps: [{ p: R`Quant val $\ln e$?`, a: N(1) }], sol: R`$$(\ln e)^{${n}}${pm(b)}=1${pm(b)}=${1 + b}.$$` }); }],
  3: [() => { const m = ri(1, 3), a = ri(0, 4), c = m * m - a, b = ri(1, 9); return LM({ q: R`\lim_{x\to ${a}}\frac{x^2-${b}}{\sqrt{${xp(c)}}}`, f: x => (x * x - b) / Math.sqrt(x + c), a, v: (a * a - b) / m, vt: fr(a * a - b, m), steps: [{ p: R`Quant val $\sqrt{${xp(c)}}$ a $x=${a}$?`, a: N(m) }], sol: R`$$\frac{${a * a}-${b}}{${m}}=${fr(a * a - b, m)}.$$` }); },
    () => { const a = nz(-3, 3); return LM({ q: R`\lim_{x\to 0}\frac{e^{${P1(a)}x}+\cos x}{x+1}`, f: x => (Math.exp(a * x) + Math.cos(x)) / (x + 1), a: 0, v: 2, vt: '2', steps: [{ p: 'Quant val el numerador a $x=0$?', a: N(2) }], sol: R`$$\frac{1+1}{1}=2.$$` }); }]
},
'l-inf': {
  1: [() => { const a = nz(-5, 5), b = ri(-5, 5), c = nz(-5, 5), d = ri(-5, 5); return LM({ q: R`\lim_{x\to-\infty}\frac{${poly([a, 0, b])}}{${poly([c, d, 1])}}`, f: x => (a * x * x + b) / (c * x * x + d * x + 1), a: -Infinity, v: a / c, vt: fr(a, c), form: R`$\frac{\infty}{\infty}$`, sol: R`Graus iguals (també cap a $-\infty$): $\frac{${a}}{${c}}=${fr(a, c)}$.` }); }],
  2: [() => { const s = ri(1, 4), b = ri(1, 9), a = nz(-5, 5), c0 = ri(-4, 4); return LM({ q: R`\lim_{x\to+\infty}\frac{${poly([a, c0])}}{\sqrt{${s * s === 1 ? '' : s * s}x^2+${b}}}`, f: x => (a * x + c0) / Math.sqrt(s * s * x * x + b), a: Infinity, v: a / s, vt: fr(a, s), form: R`$\frac{\infty}{\infty}$`,
      steps: [{ p: R`Dividint per $x$ (amb $x>0$), cap a on tendeix el denominador?`, a: N(s) }], sol: R`$$\frac{${a}+\ldots}{\sqrt{${s * s}+\frac{${b}}{x^2}}}\longrightarrow\frac{${a}}{${s}}=${fr(a, s)}.$$` }); }],
  3: [() => { const a = ri(1, 4), c = nz(-3, 3), d = nz(1, 4), b = ri(1, 9); if (a + c === 0) return null; return LM({ q: R`\lim_{x\to+\infty}\frac{\sqrt{${a * a}x^2+${b}}${c > 0 ? '+' : '-'}${Math.abs(c) === 1 ? '' : Math.abs(c)}x}{${d === 1 ? '' : d}x+1}`, f: x => (Math.sqrt(a * a * x * x + b) + c * x) / (d * x + 1), a: Infinity, v: (a + c) / d, vt: fr(a + c, d), form: R`$\frac{\infty}{\infty}$`,
      steps: [{ p: R`Dividint per $x$, cap a on tendeix $\frac{\sqrt{${a * a}x^2+${b}}}{x}$?`, a: N(a) }], sol: R`$$\frac{\sqrt{${a * a}+\frac{${b}}{x^2}}${pm(c)}}{${d}+\frac1x}\longrightarrow\frac{${a}${pm(c)}}{${d}}=${fr(a + c, d)}.$$` }); }]
},
'l-fact': {
  1: [() => { const a = nz(-5, 5); return LM({ q: R`\lim_{x\to ${-a}}\frac{x^2-${a * a}}{${xp(a)}}`, f: x => (x * x - a * a) / (x + a), a: -a, v: -2 * a, vt: String(-2 * a), form: R`$\frac00$`,
      steps: [{ p: R`$x^2-${a * a}=(${xp(a)})(\;\cdot\;)$. Quin és l'altre factor?`, a: F(x => x - a, xm(a)) }], sol: R`$$\frac{(${xp(a)})(${xm(a)})}{${xp(a)}}=${xm(a)}\to${-2 * a}.$$` }); }],
  2: [() => { const a = nz(-3, 3); return LM({ q: R`\lim_{x\to ${a}}\frac{x^3${a > 0 ? '-' : '+'}${Math.abs(a ** 3)}}{${xm(a)}}`, f: x => (x ** 3 - a ** 3) / (x - a), a, v: 3 * a * a, vt: String(3 * a * a), form: R`$\frac00$`,
      steps: [{ p: R`Diferència de cubs: $x^3-a^3=(x-a)(\;\cdot\;)$. Escriu l'altre factor.`, a: F(x => x * x + a * x + a * a, poly([1, a, a * a])), h: [R`$x^3-a^3=(x-a)(x^2+ax+a^2)$.`] }], sol: R`$$\lim_{x\to${a}}(${poly([1, a, a * a])})=${3 * a * a}.$$` }); }],
  3: [() => { const a = ri(1, 3); return LM({ q: R`\lim_{x\to ${a}}\frac{x^4-${a ** 4}}{x^2-${a * a}}`, f: x => (x ** 4 - a ** 4) / (x * x - a * a), a, v: 2 * a * a, vt: String(2 * a * a), form: R`$\frac00$`,
      steps: [{ p: R`$x^4-${a ** 4}=(x^2-${a * a})(\;\cdot\;)$. Quin és l'altre factor?`, a: F(x => x * x + a * a, `x^2+${a * a}`) }], sol: R`$$\frac{(x^2-${a * a})(x^2+${a * a})}{x^2-${a * a}}=x^2+${a * a}\to${2 * a * a}.$$` }); }]
},
'l-conj': {
  2: [() => { const a = ri(1, 5); return LM({ q: R`\lim_{x\to ${a * a}}\frac{x-${a * a}}{\sqrt{x}-${a}}`, f: x => (x - a * a) / (Math.sqrt(x) - a), a: a * a, v: 2 * a, vt: String(2 * a), form: R`$\frac00$`,
      steps: [{ p: R`Multiplica i divideix per $\sqrt x+${a}$. Què queda després de simplificar?`, a: F(x => Math.sqrt(x) + a, R`\sqrt{x}+${a}`, { dom: POS }) }], sol: R`$$\frac{(x-${a * a})(\sqrt x+${a})}{x-${a * a}}=\sqrt x+${a}\to${2 * a}.$$` }); }],
  3: [() => { const a = ri(1, 4); return LM({ q: R`\lim_{x\to 0}\frac{\sqrt{1+${P1(a)}x}-\sqrt{1-${P1(a)}x}}{x}`, f: x => (Math.sqrt(1 + a * x) - Math.sqrt(1 - a * x)) / x, a: 0, v: a, vt: String(a), form: R`$\frac00$`,
      steps: [{ p: R`Multiplica pel conjugat $\sqrt{1+${P1(a)}x}+\sqrt{1-${P1(a)}x}$. Què val el nou numerador?`, a: F(x => 2 * a * x, `${2 * a}x`) }], sol: R`$$\frac{${2 * a}x}{x\left(\sqrt{1+${P1(a)}x}+\sqrt{1-${P1(a)}x}\right)}\to\frac{${2 * a}}{2}=${a}.$$` }); },
    () => { let b, d; do { b = nz(-6, 6); d = nz(-6, 6); } while (b === d); return LM({ q: R`\lim_{x\to+\infty}\left(\sqrt{${poly([1, b, 0])}}-\sqrt{${poly([1, d, 0])}}\right)`, f: x => Math.sqrt(x * x + b * x) - Math.sqrt(x * x + d * x), a: Infinity, v: (b - d) / 2, vt: fr(b - d, 2), form: R`$\infty-\infty$`,
      steps: [{ p: 'Després de multiplicar pel conjugat, quant val el numerador?', a: F(x => (b - d) * x, `${P1(b - d)}x`, { dom: [2, 4, 7] }) }], sol: R`$$\frac{${b - d}x}{\sqrt{x^2${pmx(b)}}+\sqrt{x^2${pmx(d)}}}\to\frac{${b - d}}{2}=${fr(b - d, 2)}.$$`.replace(/([+-])1x/g, '$1x') }); }]
},
'l-trig': {
  1: [() => { const a = ri(2, 7); return LM({ circle: true, q: R`\lim_{x\to0}\frac{x}{\sin ${a}x}`, f: x => x / Math.sin(a * x), a: 0, v: 1 / a, vt: fr(1, a), form: R`$\frac00$`, sol: R`$$\frac{x}{\sin ${a}x}=\frac{1}{${a}}\cdot\frac{${a}x}{\sin ${a}x}\to\frac{1}{${a}}.$$` }); },
    () => { const a = ri(2, 7), b = ri(2, 6); return LM({ circle: true, q: R`\lim_{x\to0}\frac{\tan ${a}x}{${b}x}`, f: x => Math.tan(a * x) / (b * x), a: 0, v: a / b, vt: fr(a, b), form: R`$\frac00$`, sol: R`$$\tan ${a}x\sim ${a}x\Rightarrow\frac{${a}x}{${b}x}=${fr(a, b)}.$$` }); }],
  2: [() => { const a = ri(2, 7); let b; do { b = ri(2, 7); } while (b === a); return LM({ circle: true, q: R`\lim_{x\to0}\frac{\sin ${a}x}{\sin ${b}x}`, f: x => Math.sin(a * x) / Math.sin(b * x), a: 0, v: a / b, vt: fr(a, b), form: R`$\frac00$`, sol: R`$$\frac{\sin ${a}x}{\sin ${b}x}\sim\frac{${a}x}{${b}x}=${fr(a, b)}.$$` }); }],
  3: [() => { const a = ri(2, 5); return LM({ circle: true, q: R`\lim_{x\to0}\frac{x\sin x}{1-\cos ${a}x}`, f: x => x * Math.sin(x) / (1 - Math.cos(a * x)), a: 0, v: 2 / (a * a), vt: fr(2, a * a), form: R`$\frac00$`, sol: R`$$\frac{x\cdot x}{${a * a}x^2/2}=${fr(2, a * a)}.$$` }); },
    () => { const a = ri(1, 3); return LM({ circle: true, q: R`\lim_{x\to0}\frac{\tan ${P1(a)}x-\sin ${P1(a)}x}{x^3}`, f: x => (Math.tan(a * x) - Math.sin(a * x)) / x ** 3, a: 0, v: a ** 3 / 2, vt: fr(a ** 3, 2), form: R`$\frac00$`,
      steps: [{ p: R`Escriu $\tan u-\sin u=\tan u\,(1-\cos u)$. Amb equivalències, a què equival?`, a: C(R`$u\cdot\frac{u^2}{2}$`, [R`$u-u=0$`, R`$u^2$`], ['Les equivalències no es poden fer servir en restes: aquí donarien un resultat fals.', '']) }],
      sol: R`$$\tan u-\sin u=\tan u(1-\cos u)\sim u\cdot\frac{u^2}{2}\ \Rightarrow\ \frac{(${P1(a)}x)^3/2}{x^3}=${fr(a ** 3, 2)}.$$` }); }]
},
'l-e': {
  1: [() => { const a = ri(2, 5); return LM({ q: R`\lim_{x\to+\infty}\left(1+\frac{1}{x}\right)^{${a}x}`, f: x => (1 + 1 / x) ** (a * x), a: Infinity, v: Math.exp(a), vt: `e^{${a}}`, form: R`$1^\infty$`, steps: [{ p: R`Calcula $\lambda=\lim ${a}x\cdot\frac1x$.`, a: N(a) }], sol: R`$$e^{\lim ${a}x\cdot\frac1x}=e^{${a}}.$$` }); }],
  2: [() => { const a = nz(-4, 4); return LM({ q: R`\lim_{x\to+\infty}\left(1${a > 0 ? '+' : '-'}\frac{${Math.abs(a)}}{x^2}\right)^{x^2}`, f: x => (1 + a / (x * x)) ** (x * x), a: Infinity, v: Math.exp(a), vt: `e^{${a}}`, form: R`$1^\infty$`, steps: [{ p: R`Calcula $\lambda=\lim x^2\cdot\frac{${a}}{x^2}$.`, a: N(a) }], sol: R`$$e^{${a}}.$$` }); },
    () => { const a = ri(1, 5); return LM({ q: R`\lim_{x\to0}\left(1-${P1(a)}x\right)^{\frac{1}{x}}`, f: x => (1 - a * x) ** (1 / x), a: 0, side: 0, v: Math.exp(-a), vt: `e^{-${a}}`, form: R`$1^\infty$`, steps: [{ p: R`Calcula $\lambda=\lim\frac1x\cdot(-${P1(a)}x)$.`, a: N(-a) }], sol: R`$$e^{\lim\frac{-${P1(a)}x}{x}}=e^{-${a}}.$$` }); }],
  3: [() => { let a, b; do { a = ri(-4, 5); b = ri(-4, 5); } while (a === b); return LM({ q: R`\lim_{x\to+\infty}\left(\frac{x^2${pm(a)}}{x^2${pm(b)}}\right)^{x^2}`.replace(/\+0|-0/g, ''), f: x => ((x * x + a) / (x * x + b)) ** (x * x), a: Infinity, v: Math.exp(a - b), vt: `e^{${a - b}}`, form: R`$1^\infty$`,
      steps: [{ p: R`Calcula $\lambda=\lim x^2\left(\frac{x^2${pm(a)}}{x^2${pm(b)}}-1\right)$.`.replace(/\+0|-0/g, ''), a: N(a - b) }], sol: R`$$x^2\cdot\frac{${a - b}}{x^2${pm(b)}}\to${a - b}\ \Rightarrow\ e^{${a - b}}.$$`.replace(/\+0|-0/g, '') }); },
    () => LM({ q: R`\lim_{x\to0}\left(\cos x\right)^{\frac{1}{x^2}}`, f: x => Math.cos(x) ** (1 / (x * x)), a: 0, v: Math.exp(-0.5), vt: R`e^{-\frac12}`, form: R`$1^\infty$`,
      steps: [{ p: R`Calcula $\lambda=\lim\frac{\cos x-1}{x^2}$.`, a: N(-0.5, R`-\frac12`), h: [R`$1-\cos x\sim\frac{x^2}{2}$.`] }], sol: R`$$e^{\lim\frac{\cos x-1}{x^2}}=e^{-\frac12}=\frac{1}{\sqrt e}.$$` })]
},
'l-lhop': {
  1: [() => { const a = ri(2, 7); return LM({ q: R`\lim_{x\to0}\frac{${a}^{x}-1}{x}`, f: x => (a ** x - 1) / x, a: 0, v: Math.log(a), vt: lnT(a), form: R`$\frac00$`,
      steps: [{ p: R`Deriva el numerador, $(${a}^x-1)'$.`, a: F(x => a ** x * Math.log(a), R`${a}^{x}\ln ${a}`) }], sol: R`$$\overset{\text{L'H}}{=}\lim\frac{${a}^x\ln ${a}}{1}=\ln ${a}.$$` }); },
    () => { const a = ri(1, 5), b = ri(1, 5); return LM({ q: R`\lim_{x\to0}\frac{\sin ${P1(a)}x}{e^{${P1(b)}x}-1}`, f: x => Math.sin(a * x) / (Math.exp(b * x) - 1), a: 0, v: a / b, vt: fr(a, b), form: R`$\frac00$`,
      steps: [{ p: R`Després de L'Hôpital, quin quocient tens?`, a: F(x => a * Math.cos(a * x) / (b * Math.exp(b * x)), R`\frac{${P1(a)}\cos ${P1(a)}x}{${P1(b)}e^{${P1(b)}x}}`.replace(/\{\}/g, '{1}')) }], sol: R`$$\overset{\text{L'H}}{=}\lim\frac{${a}\cos ${P1(a)}x}{${b}e^{${P1(b)}x}}=${fr(a, b)}.$$` }); }],
  2: [() => LM({ q: R`\lim_{x\to1}\frac{\ln x}{x-1}`, f: x => Math.log(x) / (x - 1), a: 1, v: 1, vt: '1', form: R`$\frac00$`, steps: [{ p: R`Després de L'Hôpital: $\frac{(\ln x)'}{(x-1)'}=$`, a: F(x => 1 / x, R`\frac1x`, { dom: POS }) }], sol: R`$$\overset{\text{L'H}}{=}\lim_{x\to1}\frac{1/x}{1}=1.$$` }),
    () => { const a = ri(1, 4); return LM({ q: R`\lim_{x\to0}\frac{e^{${P1(a)}x}-e^{-${P1(a)}x}}{x}`, f: x => (Math.exp(a * x) - Math.exp(-a * x)) / x, a: 0, v: 2 * a, vt: String(2 * a), form: R`$\frac00$`, steps: [{ p: 'Deriva el numerador.', a: F(x => a * (Math.exp(a * x) + Math.exp(-a * x)), R`${P1(a)}e^{${P1(a)}x}+${P1(a)}e^{-${P1(a)}x}`) }], sol: R`$$\overset{\text{L'H}}{=}\lim\left(${P1(a)}e^{${P1(a)}x}+${P1(a)}e^{-${P1(a)}x}\right)=${2 * a}.$$` }); }],
  3: [() => LM({ q: R`\lim_{x\to0}\frac{x-\ln(1+x)}{x^2}`, f: x => (x - Math.log(1 + x)) / (x * x), a: 0, v: 0.5, vt: R`\frac12`, form: R`$\frac00$`, steps: [{ p: 'Després de L\'Hôpital una vegada, quin quocient tens?', a: F(x => (1 - 1 / (1 + x)) / (2 * x), R`\frac{1-\frac{1}{1+x}}{2x}`, { dom: [-0.5, -0.2, 0.3, 0.8] }) }], sol: R`$$\overset{\text{L'H}}{=}\lim\frac{1-\frac1{1+x}}{2x}=\lim\frac{1}{2(1+x)}=\frac12.$$` }),
    () => LM({ q: R`\lim_{x\to0}\frac{e^{x}-1-x-\frac{x^2}{2}}{x^3}`, f: x => (Math.exp(x) - 1 - x - x * x / 2) / x ** 3, a: 0, v: 1 / 6, vt: R`\frac16`, form: R`$\frac00$`, steps: [{ p: 'Quantes vegades has d\'aplicar L\'Hôpital?', a: N(3) }], sol: R`$$\overset{\text{L'H}\times3}{=}\lim\frac{e^x}{6}=\frac16.$$` })]
},
/* ============ DERIVADES ============ */
'd-pot': {
  1: [() => { const a = nz(-5, 5), n = ri(2, 6), b = nz(-6, 6); return DV({ q: R`${cf(a, `x^{${n}}`)}${b > 0 ? '+' : '-'}\frac{${Math.abs(b)}}{x}`, f: x => a * x ** n + b / x, fp: x => n * a * x ** (n - 1) - b / (x * x), fpt: R`${cf(n * a, n - 1 === 1 ? 'x' : `x^{${n - 1}}`)}${-b > 0 ? '+' : '-'}\frac{${Math.abs(b)}}{x^2}`, dom: POS,
      steps: [{ p: R`Escriu $\frac{${b}}{x}$ com a potència.`, a: C(R`$${b}x^{-1}$`, [R`$${b}x$`, R`$${b}x^{1}$`]) }] }); }],
  2: [() => { const a = nz(-4, 4); return DV({ q: R`${cf(a, R`x\sqrt{x}`)}`, f: x => a * x ** 1.5, fp: x => 1.5 * a * Math.sqrt(x), fpt: (a * 3 % 2 ? fr(3 * a, 2) : String(3 * a / 2)) + R`\sqrt{x}`, dom: POS, steps: [{ p: R`$x\sqrt x=x^{\square}$. Quin exponent?`, a: N(1.5, R`\frac32`) }] }); }],
  3: [() => { const a = nz(-3, 3) * 3, b = nz(-3, 3) * 2; return DV({ q: R`\frac{${a}}{\sqrt[3]{x}}${b > 0 ? '+' : '-'}${Math.abs(b)}x^{3/2}`, f: x => a / Math.cbrt(x) + b * x ** 1.5, fp: x => -a / (3 * x * Math.cbrt(x)) + 1.5 * b * Math.sqrt(x), fpt: R`${-a / 3 > 0 ? '' : '-'}\frac{${Math.abs(a / 3)}}{x\sqrt[3]{x}}${1.5 * b > 0 ? '+' : '-'}${Math.abs(1.5 * b)}\sqrt{x}`, dom: POS,
      steps: [{ p: R`Escriu $\frac{${a}}{\sqrt[3]{x}}$ com a potència.`, a: C(R`$${a}x^{-1/3}$`, [R`$${a}x^{1/3}$`, R`$${a}x^{-3}$`]) }] }); }]
},
'd-prod': {
  1: [() => { const a = ri(1, 6); return DV({ q: R`(x^2+${a})\sin x`, f: x => (x * x + a) * Math.sin(x), fp: x => 2 * x * Math.sin(x) + (x * x + a) * Math.cos(x), fpt: R`2x\sin x+(x^2+${a})\cos x`, steps: [{ p: 'Quina regla?', a: ruleC('Producte', ['Quocient', 'Cadena']) }, { p: R`$u=x^2+${a}$: $u'=$`, a: F(x => 2 * x, '2x') }] }); }],
  2: [() => { const b = ri(2, 4); return DV({ q: R`x^2\cos ${b}x`, f: x => x * x * Math.cos(b * x), fp: x => 2 * x * Math.cos(b * x) - b * x * x * Math.sin(b * x), fpt: R`2x\cos ${b}x-${b}x^2\sin ${b}x`, steps: [{ p: 'Quina regla?', a: ruleC('Producte', ['Quocient', 'Cadena']) }, { p: R`$v=\cos ${b}x$: $v'=$`, a: F(x => -b * Math.sin(b * x), R`-${b}\sin ${b}x`) }] }); },
    () => DV({ q: R`\sqrt{x}\,e^{x}`, f: x => Math.sqrt(x) * Math.exp(x), fp: x => Math.exp(x) * (1 / (2 * Math.sqrt(x)) + Math.sqrt(x)), fpt: R`e^{x}\left(\frac{1}{2\sqrt{x}}+\sqrt{x}\right)`, dom: POS, steps: [{ p: 'Quina regla?', a: ruleC('Producte', ['Quocient', 'Cadena']) }, { p: R`$(\sqrt x)'=$`, a: F(x => 1 / (2 * Math.sqrt(x)), R`\frac{1}{2\sqrt x}`, { dom: POS }) }] })],
  3: [() => DV({ q: R`\ln x\,\sin x`, f: x => Math.log(x) * Math.sin(x), fp: x => Math.sin(x) / x + Math.log(x) * Math.cos(x), fpt: R`\frac{\sin x}{x}+\ln x\cos x`, dom: POS, steps: [{ p: 'Quina regla?', a: ruleC('Producte', ['Quocient', 'Cadena']) }] }),
    () => { const a = nz(-3, 3); return DV({ q: R`(${xp(a)})^2e^{-x}`, f: x => (x + a) ** 2 * Math.exp(-x), fp: x => Math.exp(-x) * (x + a) * (2 - x - a), fpt: R`e^{-x}(${xp(a)})(${poly([-1, 2 - a])})`, steps: [{ p: 'Quina regla?', a: ruleC('Producte', ['Quocient', 'Cadena']) }, { p: R`$(e^{-x})'=$`, a: F(x => -Math.exp(-x), '-e^{-x}') }] }); }]
},
'd-quot': {
  1: [() => { const a = ri(1, 9); return DV({ q: R`\frac{x}{x^2+${a}}`, f: x => x / (x * x + a), fp: x => (a - x * x) / (x * x + a) ** 2, fpt: R`\frac{${a}-x^2}{(x^2+${a})^2}`, steps: [{ p: 'Numerador $u\'v-uv\'$:', a: F(x => a - x * x, `${a}-x^2`) }] }); }],
  2: [() => DV({ q: R`\frac{\sin x}{x}`, f: x => Math.sin(x) / x, fp: x => (x * Math.cos(x) - Math.sin(x)) / (x * x), fpt: R`\frac{x\cos x-\sin x}{x^2}`, steps: [{ p: 'Numerador $u\'v-uv\'$:', a: F(x => x * Math.cos(x) - Math.sin(x), R`x\cos x-\sin x`) }] }),
    () => { const a = nz(-4, 4); return DV({ q: R`\frac{e^{x}}{${xp(a)}}`, f: x => Math.exp(x) / (x + a), fp: x => Math.exp(x) * (x + a - 1) / (x + a) ** 2, fpt: R`\frac{e^{x}(${xp(a - 1)})}{(${xp(a)})^2}`, dom: [-a + 0.6, -a + 1.4, -a + 2.3, -a + 3.1], steps: [{ p: 'Numerador $u\'v-uv\'$:', a: F(x => Math.exp(x) * (x + a - 1), R`e^{x}(${xp(a - 1)})`) }] }); }],
  3: [() => DV({ q: R`\frac{1+\sin x}{\cos x}`, f: x => (1 + Math.sin(x)) / Math.cos(x), fp: x => (1 + Math.sin(x)) / Math.cos(x) ** 2, fpt: R`\frac{1+\sin x}{\cos^2 x}`, dom: [-1.2, -0.5, 0.3, 0.9, 1.3], steps: [{ p: 'Numerador $u\'v-uv\'$ (simplificat):', a: F(x => 1 + Math.sin(x), R`1+\sin x`, { dom: [-1.2, -0.5, 0.3, 0.9] }), h: [R`$\cos^2x+\sin^2x=1$.`] }] }),
    () => DV({ q: R`\frac{x^2}{\ln x}`, f: x => x * x / Math.log(x), fp: x => x * (2 * Math.log(x) - 1) / Math.log(x) ** 2, fpt: R`\frac{x(2\ln x-1)}{(\ln x)^2}`, dom: [1.4, 2.1, 3.3, 5.2], steps: [{ p: 'Numerador $u\'v-uv\'$:', a: F(x => 2 * x * Math.log(x) - x, R`2x\ln x-x`, { dom: [1.4, 2.1, 3.3] }) }] })]
},
'd-cad': {
  1: [() => { const a = nz(-3, 3), b = ri(-4, 4); return DV({ q: R`\cos(${poly([a, 0, b])})`, f: x => Math.cos(a * x * x + b), fp: x => -2 * a * x * Math.sin(a * x * x + b), fpt: R`${-2 * a}x\sin(${poly([a, 0, b])})`, steps: [{ p: 'Derivada de la funció interior:', a: F(x => 2 * a * x, `${2 * a}x`) }] }); },
    () => { const a = ri(1, 6), n = ri(2, 5); return DV({ q: R`(x^2+${a})^{${n}}`, f: x => (x * x + a) ** n, fp: x => 2 * n * x * (x * x + a) ** (n - 1), fpt: R`${2 * n}x(x^2+${a})^{${n - 1}}`.replace('^{1}', ''), steps: [{ p: 'Derivada de la funció interior:', a: F(x => 2 * x, '2x') }] }); }],
  2: [() => DV({ q: R`e^{\sqrt{x}}`, f: x => Math.exp(Math.sqrt(x)), fp: x => Math.exp(Math.sqrt(x)) / (2 * Math.sqrt(x)), fpt: R`\frac{e^{\sqrt{x}}}{2\sqrt{x}}`, dom: POS, steps: [{ p: 'Derivada de la funció interior:', a: F(x => 1 / (2 * Math.sqrt(x)), R`\frac{1}{2\sqrt x}`, { dom: POS }) }] }),
    () => DV({ q: R`\ln(\sin x)`, f: x => Math.log(Math.sin(x)), fp: x => Math.cos(x) / Math.sin(x), fpt: R`\frac{\cos x}{\sin x}`, dom: [0.3, 0.8, 1.4, 2.1, 2.8], steps: [{ p: 'Derivada de la funció interior:', a: F(x => Math.cos(x), R`\cos x`) }] })],
  3: [() => DV({ q: R`\sqrt{\ln x}`, f: x => Math.sqrt(Math.log(x)), fp: x => 1 / (2 * x * Math.sqrt(Math.log(x))), fpt: R`\frac{1}{2x\sqrt{\ln x}}`, dom: [1.3, 2, 3.5, 6], steps: [{ p: 'Derivada de la funció interior:', a: F(x => 1 / x, R`\frac1x`, { dom: POS }) }] }),
    () => { const a = ri(1, 4); return DV({ q: R`\ln(\cos ${P1(a)}x)`, f: x => Math.log(Math.cos(a * x)), fp: x => -a * Math.tan(a * x), fpt: R`-${P1(a)}\tan ${P1(a)}x`.replace('-\\tan', '-\\tan'), dom: [-0.3, -0.1, 0.15, 0.3].map(t => t * 2 / a), steps: [{ p: 'Derivada de la funció interior:', a: F(x => -a * Math.sin(a * x), R`-${P1(a)}\sin ${P1(a)}x`) }] }); },
    () => DV({ q: R`\cos^2(e^{x})`, f: x => Math.cos(Math.exp(x)) ** 2, fp: x => -2 * Math.exp(x) * Math.cos(Math.exp(x)) * Math.sin(Math.exp(x)), fpt: R`-2e^{x}\cos(e^{x})\sin(e^{x})`, steps: [{ p: 'Quantes capes té?', a: C('Tres: $u^2$, $\\cos v$, $e^x$', ['Dues', 'Una']) }] })]
},
'd-trig': {
  1: [() => { const a = ri(2, 5), b = ri(2, 5); return DV({ q: R`\sin ${a}x+\cos ${b}x`, f: x => Math.sin(a * x) + Math.cos(b * x), fp: x => a * Math.cos(a * x) - b * Math.sin(b * x), fpt: R`${a}\cos ${a}x-${b}\sin ${b}x`, steps: [{ p: R`$(\sin ${a}x)'=$`, a: F(x => a * Math.cos(a * x), R`${a}\cos ${a}x`) }] }); }],
  2: [() => { const a = ri(2, 4); return DV({ q: R`\arcsin ${a}x`, f: x => Math.asin(a * x), fp: x => a / Math.sqrt(1 - a * a * x * x), fpt: R`\frac{${a}}{\sqrt{1-${a * a}x^2}}`, dom: [-0.8, -0.3, 0.2, 0.6].map(t => t / a), steps: [{ p: 'Quina fórmula?', a: C(R`$(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}}$`, [R`$(\arcsin u)'=\frac{u'}{1+u^2}$`, R`$(\arcsin u)'=\cos u$`]) }] }); },
    () => DV({ q: R`\cos^2 x`, f: x => Math.cos(x) ** 2, fp: x => -2 * Math.sin(x) * Math.cos(x), fpt: R`-2\sin x\cos x`, steps: [{ p: 'Quina regla?', a: ruleC('Cadena', ['Producte', 'Quocient']) }] })],
  3: [() => DV({ q: R`\arctan\frac{1}{x}`, f: x => Math.atan(1 / x), fp: x => -1 / (1 + x * x), fpt: R`-\frac{1}{1+x^2}`, dom: POS, steps: [{ p: R`Derivada de la interior $\frac1x$:`, a: F(x => -1 / (x * x), R`-\frac{1}{x^2}`, { dom: POS }) }], sol: R`$$f'(x)=\frac{1}{1+\frac{1}{x^2}}\cdot\left(-\frac1{x^2}\right)=-\frac{1}{1+x^2}.$$` }),
    () => { const a = ri(2, 4); return DV({ q: R`\tan^2 ${a}x`, f: x => Math.tan(a * x) ** 2, fp: x => 2 * a * Math.tan(a * x) / Math.cos(a * x) ** 2, fpt: R`\frac{${2 * a}\tan ${a}x}{\cos^2 ${a}x}`, dom: [-0.3, -0.1, 0.1, 0.3].map(t => t * 2 / a), steps: [{ p: 'Quantes capes té?', a: C('Tres: $u^2$, $\\tan v$, $' + a + 'x$', ['Dues', 'Una']) }] }); }]
},
'd-explog': {
  1: [() => { const a = ri(1, 6), b = ri(1, 6); return DV({ q: R`\ln(${poly([a, b])})`, f: x => Math.log(a * x + b), fp: x => a / (a * x + b), fpt: R`\frac{${a}}{${poly([a, b])}}`, dom: POS, steps: [{ p: 'Quina fórmula?', a: C(R`$(\ln u)'=\frac{u'}{u}$`, [R`$(\ln u)'=\frac1u$`, R`$(\ln u)'=\ln u'$`]) }] }); }],
  2: [() => { const a = ri(2, 7), b = ri(2, 4); return DV({ q: R`${a}^{${b}x}`, f: x => a ** (b * x), fp: x => b * Math.log(a) * a ** (b * x), fpt: R`${b}\ln ${a}\cdot ${a}^{${b}x}`, dom: [-0.8, -0.2, 0.3, 0.7], steps: [{ p: 'Quina fórmula?', a: C(R`$(a^u)'=a^u\ln a\cdot u'$`, [R`$(a^u)'=u\,a^{u-1}$`, R`$(a^u)'=a^u$`]) }] }); }],
  3: [() => DV({ q: R`\ln\frac{1+x}{1-x}`, f: x => Math.log((1 + x) / (1 - x)), fp: x => 2 / (1 - x * x), fpt: R`\frac{2}{1-x^2}`, dom: [-0.7, -0.3, 0.2, 0.6], steps: [{ p: 'Primer, quina propietat?', a: C(R`$\ln\frac AB=\ln A-\ln B$`, [R`$\ln\frac AB=\frac{\ln A}{\ln B}$`, 'Cap']) }] }),
    () => DV({ q: R`x^2\ln x`, f: x => x * x * Math.log(x), fp: x => 2 * x * Math.log(x) + x, fpt: R`2x\ln x+x`, dom: POS, steps: [{ p: 'Quina regla?', a: ruleC('Producte', ['Quocient', 'Cadena']) }] })]
},
'd-logd': {
  2: [() => DV({ q: R`x^{x^2}`, f: x => x ** (x * x), fp: x => x ** (x * x) * (2 * x * Math.log(x) + x), fpt: R`x^{x^2}\left(2x\ln x+x\right)`, dom: POS, steps: [{ p: R`$\ln y=x^2\ln x$. Deriva el costat dret.`, a: F(x => 2 * x * Math.log(x) + x, R`2x\ln x+x`, { dom: POS }) }] })],
  3: [() => DV({ q: R`\left(1+\frac1x\right)^{x}`, f: x => (1 + 1 / x) ** x, fp: x => (1 + 1 / x) ** x * (Math.log(1 + 1 / x) - 1 / (x + 1)), fpt: R`\left(1+\frac1x\right)^{x}\left(\ln\left(1+\frac1x\right)-\frac{1}{x+1}\right)`, dom: POS, steps: [{ p: R`$\ln y=x\ln\left(1+\frac1x\right)$. Deriva el costat dret.`, a: F(x => Math.log(1 + 1 / x) - 1 / (x + 1), R`\ln\left(1+\frac1x\right)-\frac{1}{x+1}`, { dom: POS }) }] }),
    () => DV({ q: R`(\ln x)^{x}`, f: x => Math.log(x) ** x, fp: x => Math.log(x) ** x * (Math.log(Math.log(x)) + 1 / Math.log(x)), fpt: R`(\ln x)^{x}\left(\ln(\ln x)+\frac{1}{\ln x}\right)`, dom: [1.5, 2.2, 3.4, 5.1], steps: [{ p: R`$\ln y=x\ln(\ln x)$. Deriva el costat dret.`, a: F(x => Math.log(Math.log(x)) + 1 / Math.log(x), R`\ln(\ln x)+\frac{1}{\ln x}`, { dom: [1.5, 2.2, 3.4] }) }] })]
},
'd-impl': {
  1: [() => { const c = nz(-9, 9); return impl(R`xy=${c}`, s => -s.y / s.x, R`-\frac{y}{x}`, R`$y+xy'=0$`, [R`$y'=0$`, R`$xy'=0$`]); },
    () => { const c = ri(1, 9); return impl(R`x^2-y^2=${c}`, s => s.x / s.y, R`\frac{x}{y}`, R`$2x-2yy'=0$`, [R`$2x-2y=0$`, R`$2x+2yy'=0$`]); }],
  2: [() => { const c = ri(2, 9); return impl(R`x^2y+y^3=${c}`, s => -2 * s.x * s.y / (s.x * s.x + 3 * s.y * s.y), R`-\frac{2xy}{x^2+3y^2}`, R`$2xy+x^2y'+3y^2y'=0$`, [R`$2xy+3y^2y'=0$`, R`$2x\,y'+3y^2=0$`]); }],
  3: [() => impl(R`\ln(xy)=x+y`, s => -s.y * (1 - s.x) / (s.x * (1 - s.y)), R`-\frac{y(1-x)}{x(1-y)}`, R`$\frac1x+\frac{y'}{y}=1+y'$`, [R`$\frac{1}{xy}=1+y'$`, R`$\frac1x+\frac1y=1+y'$`], [{ x: 1.3, y: 0.4 }, { x: 0.6, y: 2.2 }, { x: 2.1, y: 1.7 }, { x: 0.4, y: 0.7 }])]
},
'd-tang': {
  1: [() => { const b = ri(-4, 4), c = ri(-5, 5), x0 = ri(-3, 3), f = x => x * x + b * x + c, m = 2 * x0 + b, y0 = f(x0); return tang(R`f(x)=${poly([1, b, c])},\quad x=${x0}`, f, x => 2 * x + b, poly([2, b]), x0, y0, m); }],
  2: [() => { const b = nz(-3, 3); return tang(R`f(x)=\sin x${pmx(b)},\quad x=0`, x => Math.sin(x) + b * x, x => Math.cos(x) + b, R`\cos x${pm(b)}`, 0, 0, 1 + b); },
    () => tang(R`f(x)=x\,e^{x},\quad x=0`, x => x * Math.exp(x), x => Math.exp(x) * (1 + x), R`e^{x}(1+x)`, 0, 0, 1)],
  3: [() => tang(R`f(x)=x\ln x,\quad x=1`, x => x * Math.log(x), x => Math.log(x) + 1, R`\ln x+1`, 1, 0, 1, POS),
    () => { const n = ri(2, 3); return tang(R`f(x)=\frac{x}{x^2+${n * n}},\quad x=0`, x => x / (x * x + n * n), x => (n * n - x * x) / (x * x + n * n) ** 2, R`\frac{${n * n}-x^2}{(x^2+${n * n})^2}`, 0, 0, 1 / (n * n), null, fr(1, n * n)); }]
},
/* ============ INTEGRALS ============ */
'i-imm': {
  1: [() => { const a = nz(-4, 4) * 4, b = nz(-3, 3) * 2; return IN({ q: R`(${poly([a, 0, b, 0])})`, f: x => a * x ** 3 + b * x, Fn: x => a / 4 * x ** 4 + b / 2 * x * x, Ft: sum([[a, 4, 'x^{4}'], [b, 2, 'x^{2}']]), steps: [{ p: R`Primitiva de $${cf(a, 'x^3')}$:`, a: A(x => a / 4 * x ** 4, sum([[a, 4, 'x^{4}']])) }] }); }],
  2: [() => { const a = nz(-5, 5), b = nz(-5, 5); return IN({ q: R`(${cf(a, R`\sin x`)}${b > 0 ? '+' : '-'}${cf(Math.abs(b), R`\cos x`)})`, f: x => a * Math.sin(x) + b * Math.cos(x), Fn: x => -a * Math.cos(x) + b * Math.sin(x), Ft: sum([[-a, 1, R`\cos x`], [b, 1, R`\sin x`]]), steps: [{ p: R`Primitiva de $\sin x$:`, a: C(R`$-\cos x$`, [R`$\cos x$`, R`$-\sin x$`]) }] }); },
    () => { const a = nz(-5, 5), b = nz(-3, 3) * 3; return IN({ q: R`\left(${a > 0 ? '' : '-'}\frac{${Math.abs(a)}}{x^2}${b > 0 ? '+' : '-'}${Math.abs(b)}\sqrt{x}\right)`, f: x => a / (x * x) + b * Math.sqrt(x), Fn: x => -a / x + 2 * b / 3 * x ** 1.5, Ft: sum([[-a, 1, R`\frac{1}{x}`], [2 * b, 3, 'x^{3/2}']]).replace(/(\d)\\frac\{1\}\{x\}/, R`\frac{$1}{x}`), dom: POS, steps: [{ p: R`Primitiva de $x^{-2}$:`, a: A(x => -1 / x, R`-\frac1x`, { dom: POS }) }] }); }],
  3: [() => { const a = nz(-4, 4), b = nz(-4, 4); return IN({ q: R`\left(\frac{${a}}{\sqrt{1-x^2}}${pm(b)}e^{x}\right)`, f: x => a / Math.sqrt(1 - x * x) + b * Math.exp(x), Fn: x => a * Math.asin(x) + b * Math.exp(x), Ft: sum([[a, 1, R`\arcsin x`], [b, 1, 'e^{x}']]), dom: [-0.8, -0.3, 0.2, 0.6, 0.9], steps: [{ p: R`Primitiva de $\frac{1}{\sqrt{1-x^2}}$:`, a: C(R`$\arcsin x$`, [R`$\arctan x$`, R`$\ln(1-x^2)$`]) }] }); }]
},
'i-lin': {
  1: [() => { const a = nz(-4, 4), b = ri(-5, 5), L = poly([a, b]); return IN({ q: R`\sin(${L})`, f: x => Math.sin(a * x + b), Fn: x => -Math.cos(a * x + b) / a, Ft: R`-\frac{\cos(${L})}{${a}}`, steps: [{ p: R`Amb $u=${L}$, $du=$`, a: C(R`$${a}\,dx$`, ['$dx$', R`$(${L})\,dx$`]) }] }); }],
  2: [() => { const a = nz(-4, 4), b = nz(-5, 5), L = poly([a, b]), m = Math.max(-b / a, -b / a); return IN({ q: R`\frac{1}{(${L})^2}`, f: x => 1 / (a * x + b) ** 2, Fn: x => -1 / (a * (a * x + b)), Ft: R`-\frac{1}{${a}(${L})}`, dom: [0.5, 1.2, 2, 3.1, 4.4].map(t => m + Math.sign(a) * t), steps: [{ p: R`$\int u^{-2}du=$`, a: A(u => -1 / u, R`-\frac1u`, { v: 'u', dom: [0.5, 1.3, 2.4] }) }] }); },
    () => { const a = ri(1, 4), b = ri(1, 6), L = poly([a, b]); return IN({ q: R`\sqrt{${L}}`, f: x => Math.sqrt(a * x + b), Fn: x => 2 * (a * x + b) ** 1.5 / (3 * a), Ft: R`\frac{2(${L})^{3/2}}{${3 * a}}`, dom: POS, steps: [{ p: R`$\int\sqrt u\,du=$`, a: A(u => 2 / 3 * u ** 1.5, R`\frac23u^{3/2}`, { v: 'u', dom: [0.5, 1.3, 2.4] }) }] }); }],
  3: [() => { const a = ri(2, 4); return IN({ q: R`\frac{1}{\cos^2 ${a}x}`, f: x => 1 / Math.cos(a * x) ** 2, Fn: x => Math.tan(a * x) / a, Ft: R`\frac{\tan ${a}x}{${a}}`, dom: [-0.3, -0.1, 0.1, 0.3, 0.35].map(t => t * 2 / a), steps: [{ p: R`$\int\frac{du}{\cos^2u}=$`, a: C(R`$\tan u$`, [R`$-\tan u$`, R`$\frac{1}{\sin^2u}$`]) }] }); }]
},
'i-sub': {
  1: [() => { const a = ri(1, 6), n = ri(2, 4); return IN({ q: R`x^2(x^3+${a})^{${n}}`, f: x => x * x * (x ** 3 + a) ** n, Fn: x => (x ** 3 + a) ** (n + 1) / (3 * (n + 1)), Ft: R`\frac{(x^3+${a})^{${n + 1}}}{${3 * (n + 1)}}`, dom: [-0.8, -0.3, 0.4, 0.9, 1.2], steps: [{ p: 'Quin canvi?', a: C(`$u=x^3+${a}$`, ['$u=x^2$', '$u=x^3$']) }, { p: R`$du=$`, a: C(R`$3x^2dx$`, [R`$x^2dx$`, R`$3x\,dx$`]) }] }); },
    () => { const n = ri(2, 5); return IN({ q: R`\cos x\,\sin^{${n}}x`, f: x => Math.cos(x) * Math.sin(x) ** n, Fn: x => Math.sin(x) ** (n + 1) / (n + 1), Ft: R`\frac{\sin^{${n + 1}}x}{${n + 1}}`, steps: [{ p: 'Quin canvi?', a: C(R`$u=\sin x$`, [R`$u=\cos x$`, R`$u=x$`]) }] }); }],
  2: [() => IN({ q: R`\tan x`, f: Math.tan, Fn: x => -Math.log(Math.abs(Math.cos(x))), Ft: R`-\ln|\cos x|`, dom: [-1.2, -0.5, 0.3, 0.9, 1.3], steps: [{ p: R`Escriu $\tan x=\frac{\sin x}{\cos x}$. Quin canvi?`, a: C(R`$u=\cos x$`, [R`$u=\sin x$`, R`$u=\tan x$`]) }] }),
    () => IN({ q: R`\frac{e^{\sqrt{x}}}{\sqrt{x}}`, f: x => Math.exp(Math.sqrt(x)) / Math.sqrt(x), Fn: x => 2 * Math.exp(Math.sqrt(x)), Ft: R`2e^{\sqrt{x}}`, dom: POS, steps: [{ p: 'Quin canvi?', a: C(R`$u=\sqrt x$`, [R`$u=e^x$`, R`$u=x$`]) }, { p: R`$du=$`, a: C(R`$\frac{dx}{2\sqrt x}$`, [R`$\frac{dx}{\sqrt x}$`, '$2\\sqrt x\\,dx$']) }] }),
    () => IN({ q: R`\frac{1}{x\ln x}`, f: x => 1 / (x * Math.log(x)), Fn: x => Math.log(Math.log(x)), Ft: R`\ln|\ln x|`, dom: [1.3, 2, 3.4, 5.5, 8], steps: [{ p: 'Quin canvi?', a: C(R`$u=\ln x$`, [R`$u=\frac1x$`, R`$u=x\ln x$`]) }] })],
  3: [() => IN({ q: R`\sin x\,e^{\cos x}`, f: x => Math.sin(x) * Math.exp(Math.cos(x)), Fn: x => -Math.exp(Math.cos(x)), Ft: R`-e^{\cos x}`, steps: [{ p: 'Quin canvi?', a: C(R`$u=\cos x$`, [R`$u=\sin x$`, R`$u=e^x$`]) }] }),
    () => IN({ q: R`\frac{x}{1+x^4}`, f: x => x / (1 + x ** 4), Fn: x => Math.atan(x * x) / 2, Ft: R`\frac12\arctan(x^2)`, steps: [{ p: 'Quin canvi?', a: C(R`$u=x^2$`, [R`$u=x^4$`, R`$u=1+x^4$`], ['', 'Llavors no surt $\\frac{1}{1+u^2}$.']) }] })]
},
'i-parts': {
  1: [() => { const a = ri(1, 4); return IN({ q: R`x\,e^{-${P1(a)}x}`, f: x => x * Math.exp(-a * x), Fn: x => -Math.exp(-a * x) * (x / a + 1 / (a * a)), Ft: R`-e^{-${P1(a)}x}\left(\frac{x}{${a}}+\frac{1}{${a * a}}\right)`.replace(R`\frac{x}{1}`, 'x').replace(R`\frac{1}{1}`, '1'), steps: [{ p: 'Tria $u$ i $dv$.', a: C(R`$u=x,\ dv=e^{-${P1(a)}x}dx$`, [R`$u=e^{-${P1(a)}x},\ dv=x\,dx$`, R`$u=1,\ dv=x\,e^{-${P1(a)}x}dx$`]) }] }); },
    () => { const a = nz(-4, 4); return IN({ q: R`(${xp(a)})e^{x}`, f: x => (x + a) * Math.exp(x), Fn: x => (x + a - 1) * Math.exp(x), Ft: R`(${xp(a - 1)})e^{x}`, steps: [{ p: 'Tria $u$ i $dv$.', a: C(R`$u=${xp(a)},\ dv=e^{x}dx$`, [R`$u=e^{x},\ dv=(${xp(a)})dx$`, R`$u=1,\ dv=(${xp(a)})e^xdx$`]) }] }); }],
  2: [() => IN({ q: R`\ln^2 x`, f: x => Math.log(x) ** 2, Fn: x => x * Math.log(x) ** 2 - 2 * x * Math.log(x) + 2 * x, Ft: R`x\ln^2x-2x\ln x+2x`, dom: POS, steps: [{ p: 'Tria $u$ i $dv$.', a: C(R`$u=\ln^2x,\ dv=dx$`, [R`$u=1,\ dv=\ln^2x\,dx$`, R`$u=\ln x,\ dv=\ln x\,dx$`]) }, { p: R`La nova integral és $\int 2\ln x\,dx$. Calcula-la.`, a: A(x => 2 * x * Math.log(x) - 2 * x, R`2x\ln x-2x`, { dom: POS }) }] })],
  3: [() => IN({ q: R`e^{x}\cos x`, f: x => Math.exp(x) * Math.cos(x), Fn: x => Math.exp(x) * (Math.sin(x) + Math.cos(x)) / 2, Ft: R`\frac{e^{x}(\sin x+\cos x)}{2}`, steps: [{ p: 'Després d\'aplicar-la dues vegades, què fas?', a: C('Aïllar la integral $I$', ['Tornar a integrar per parts', 'Canviar de variable']) }] }),
    () => IN({ q: R`x\arctan x`, f: x => x * Math.atan(x), Fn: x => (x * x + 1) / 2 * Math.atan(x) - x / 2, Ft: R`\frac{x^2+1}{2}\arctan x-\frac{x}{2}`, steps: [{ p: 'Tria $u$ i $dv$.', a: C(R`$u=\arctan x,\ dv=x\,dx$`, [R`$u=x,\ dv=\arctan x\,dx$`, R`$u=x\arctan x,\ dv=dx$`]) }, { p: R`La nova integral és $\int\frac{x^2}{2(1+x^2)}dx$. Calcula-la.`, a: A(x => (x - Math.atan(x)) / 2, R`\frac{x-\arctan x}{2}`), h: [R`$\frac{x^2}{1+x^2}=1-\frac{1}{1+x^2}$.`] }] })]
},
'i-rac': {
  1: [() => { const a = nz(-6, 6), b = ri(-4, 4); return IN({ q: R`\frac{${a}}{${xm(b)}}`, f: x => a / (x - b), Fn: x => a * Math.log(Math.abs(x - b)), Ft: R`${cf(a, R`\ln|${xm(b)}|`)}`, dom: [0.5, 1.2, 2.3, 3.4, 5].map(t => b + t), steps: [{ p: R`$\int\frac{dx}{x-b}=$`, a: C(R`$\ln|x-b|$`, [R`$-\frac{1}{(x-b)^2}$`, R`$\frac{1}{x-b}$`]) }] }); }],
  2: [() => { const a = ri(1, 4); return IN({ q: R`\frac{1}{x^2-${a * a}}`, f: x => 1 / (x * x - a * a), Fn: x => Math.log(Math.abs((x - a) / (x + a))) / (2 * a), Ft: R`\frac{1}{${2 * a}}\ln\left|\frac{x-${a}}{x+${a}}\right|`, dom: [0.5, 1.2, 2.3, 3.4, 5].map(t => a + t), steps: [{ p: R`$\frac{1}{x^2-${a * a}}=\frac{A}{x-${a}}+\frac{B}{x+${a}}$. Quant val $A$?`, a: N(1 / (2 * a), fr(1, 2 * a)) }] }); },
    () => { const a = nz(-4, 4); return IN({ q: R`\frac{1}{(${xm(a)})^2}`, f: x => 1 / (x - a) ** 2, Fn: x => -1 / (x - a), Ft: R`-\frac{1}{${xm(a)}}`, dom: [0.5, 1.2, 2.3, 3.4, 5].map(t => a + t), steps: [{ p: R`Amb $u=${xm(a)}$: $\int u^{-2}du=$`, a: A(u => -1 / u, R`-\frac1u`, { v: 'u', dom: [0.5, 1.3, 2.4] }) }] }); }],
  3: [() => { const b = nz(-4, 4), c = Math.ceil(b * b / 4) + ri(1, 4); return IN({ q: R`\frac{2x${pm(b)}}{${poly([1, b, c])}}`, f: x => (2 * x + b) / (x * x + b * x + c), Fn: x => Math.log(x * x + b * x + c), Ft: R`\ln(${poly([1, b, c])})`, steps: [{ p: 'Què observes del numerador?', a: C('És la derivada del denominador', ['És constant', 'Té més grau que el denominador']) }] }); },
    () => { const a = nz(-3, 3); return IN({ q: R`\frac{x}{(${xm(a)})^2}`, f: x => x / (x - a) ** 2, Fn: x => Math.log(Math.abs(x - a)) - a / (x - a), Ft: R`\ln|${xm(a)}|${a > 0 ? '-' : '+'}\frac{${Math.abs(a)}}{${xm(a)}}`, dom: [0.5, 1.2, 2.3, 3.4, 5].map(t => a + t), steps: [{ p: R`$\frac{x}{(${xm(a)})^2}=\frac{A}{${xm(a)}}+\frac{B}{(${xm(a)})^2}$. Quant val $B$?`, a: N(a) }, { p: 'I $A$?', a: N(1) }] }); }]
},
'i-def': {
  1: [() => { const c = [ri(-3, 3), nz(-4, 4), ri(-4, 4)], a = -ri(1, 2), b = ri(1, 2), Fn = x => c[0] / 3 * x ** 3 + c[1] / 2 * x * x + c[2] * x, v = Fn(b) - Fn(a);
      return { q: R`\int_{${a}}^{${b}}(${poly(c)})\,dx`, ans: N(v, fr(Math.round(v * 6), 6)), viz: { kind: 'int', f: polyF(c), a, b, def: true }, steps: [{ p: 'Troba una primitiva $F(x)$.', a: A(Fn, sum([[c[0], 3, 'x^3'], [c[1], 2, 'x^2'], [c[2], 1, 'x']])) }], sol: R`$$\Big[F(x)\Big]_{${a}}^{${b}}=${fr(Math.round(v * 6), 6)}.$$` }; },
    () => { const k = ri(2, 6); return { q: R`\int_1^{${k}}\frac{dx}{x}`, ans: N(Math.log(k), lnT(k)), viz: { kind: 'int', f: x => 1 / x, a: 1, b: k, def: true }, steps: [{ p: 'Primitiva de $\\frac1x$:', a: C(R`$\ln|x|$`, [R`$-\frac1{x^2}$`, '$x^{-1}$']) }], sol: R`$$\Big[\ln x\Big]_1^{${k}}=\ln ${k}-0=\ln ${k}.$$` }; }],
  2: [() => [pick([{ q: R`\int_0^{\pi/4}\frac{dx}{\cos^2x}`, f: x => 1 / Math.cos(x) ** 2, a: 0, b: PI / 4, v: 1, vt: '1', Ft: R`\tan x` }, { q: R`\int_0^{1}\frac{dx}{1+x^2}`, f: x => 1 / (1 + x * x), a: 0, b: 1, v: PI / 4, vt: R`\frac{\pi}{4}`, Ft: R`\arctan x` }, { q: R`\int_1^{4}\frac{dx}{\sqrt{x}}`, f: x => 1 / Math.sqrt(x), a: 1, b: 4, v: 2, vt: '2', Ft: R`2\sqrt{x}` }, { q: R`\int_0^{\pi}\cos^2 x\,\sin x\,dx`, f: x => Math.cos(x) ** 2 * Math.sin(x), a: 0, b: PI, v: 2 / 3, vt: R`\frac23`, Ft: R`-\frac{\cos^3x}{3}` }])].map(o => ({ q: o.q, ans: N(o.v, o.vt), viz: { kind: 'int', f: o.f, a: o.a, b: o.b, def: true }, steps: [{ p: 'Quina és una primitiva de l\'integrand?', a: C(`$${o.Ft}$`, o.Ft.includes('tan') ? [R`$\frac{1}{\sin^2x}$`, R`$-\tan x$`] : o.Ft.includes('arctan') ? [R`$\ln(1+x^2)$`, R`$\arcsin x$`] : o.Ft.includes('sqrt') ? [R`$\frac{1}{2\sqrt x}$`, R`$\sqrt x$`] : [R`$\frac{\cos^3x}{3}$`, R`$-\cos^3x$`]) }], sol: R`$$${o.q}=\Big[${o.Ft}\Big]=${o.vt}.$$` }))[0]],
  3: [() => [pick([{ q: R`\int_0^{\pi/2}x\cos x\,dx`, f: x => x * Math.cos(x), a: 0, b: PI / 2, v: PI / 2 - 1, vt: R`\frac{\pi}{2}-1`, Ft: R`x\sin x+\cos x` }, { q: R`\int_0^{1}x^2e^{x}\,dx`, f: x => x * x * Math.exp(x), a: 0, b: 1, v: E - 2, vt: 'e-2', Ft: R`e^{x}(x^2-2x+2)` }, { q: R`\int_0^{1}\arctan x\,dx`, f: Math.atan, a: 0, b: 1, v: PI / 4 - Math.log(2) / 2, vt: R`\frac{\pi}{4}-\frac{\ln 2}{2}`, Ft: R`x\arctan x-\frac12\ln(1+x^2)` }, { q: R`\int_1^{e}x\ln x\,dx`, f: x => x * Math.log(x), a: 1, b: E, v: (E * E + 1) / 4, vt: R`\frac{e^2+1}{4}`, Ft: R`\frac{x^2\ln x}{2}-\frac{x^2}{4}` }])].map(o => ({ q: o.q, ans: N(o.v, o.vt), viz: { kind: 'int', f: o.f, a: o.a, b: o.b, def: true }, steps: [{ p: 'Quin mètode fas servir per trobar la primitiva?', a: C('Integració per parts', ['Canvi de variable', 'Fraccions simples']) }], sol: R`Per parts, $F(x)=${o.Ft}$: $$${o.q}=${o.vt}.$$` }))[0]]
},
'i-area': {
  2: [() => { const k = ri(1, 3), c = k * k; return { ask: 'Calcula l\'àrea de la regió tancada entre', q: R`y=x^2\quad\text{i}\quad y=${c}`, ans: N(4 * k ** 3 / 3, fr(4 * k ** 3, 3)), fin: 'Quant val l\'àrea?', viz: { kind: 'int', f: () => c, g: x => x * x, a: -k, b: k, def: true },
      steps: [{ p: R`Talls: $x^2=${c}$. El tall positiu és $x=$`, a: N(k) }, { p: 'Quina queda per sobre?', a: C(`$y=${c}$`, ['$y=x^2$']) }], sol: R`$$A=\int_{-${k}}^{${k}}(${c}-x^2)\,dx=${fr(4 * k ** 3, 3)}.$$` }; }],
  3: [() => { const a = ri(1, 3); return { ask: 'Calcula l\'àrea de la regió tancada entre', q: R`y=x^2\quad\text{i}\quad y=${2 * a}x-x^2`, ans: N(a ** 3 / 3, fr(a ** 3, 3)), fin: 'Quant val l\'àrea?', viz: { kind: 'int', f: x => 2 * a * x - x * x, g: x => x * x, a: 0, b: a, def: true },
      steps: [{ p: R`Talls: $x^2=${2 * a}x-x^2$. El tall no nul és $x=$`, a: N(a) }, { p: 'Primitiva de (dalt $-$ baix):', a: A(x => a * x * x - 2 * x ** 3 / 3, R`${P1(a)}x^2-\frac{2x^3}{3}`) }], sol: R`$$A=\int_0^{${a}}(${2 * a}x-2x^2)\,dx=${fr(a ** 3, 3)}.$$` }; }]
},
'i-tfc': {
  2: [() => { const g = pick([{ tx: v => R`\cos(${v}^3)`, f: t => Math.cos(t ** 3) }, { tx: v => R`\ln(1+${v}^2)`, f: t => Math.log(1 + t * t) }, { tx: v => R`e^{${v}^3}`, f: t => Math.exp(t ** 3) }]);
      return { ask: 'Fes servir el teorema fonamental del càlcul per calcular', q: R`\frac{d}{dx}\int_{0}^{\sin x}${g.tx('t')}\,dt`, ans: F(x => g.f(Math.sin(x)) * Math.cos(x), R`${g.tx(R`(\sin x)`)}\cos x`), fin: 'Escriu la derivada:', viz: { kind: 'tfc', f: g.f, a: 0 },
        steps: [{ p: R`$G'(u)$ per a $G(u)=\int_0^u${g.tx('t')}\,dt$:`, a: F(g.f, g.tx('u'), { v: 'u', dom: [-0.8, 0.3, 0.9] }) }, { p: R`Derivada de $\sin x$:`, a: F(Math.cos, R`\cos x`) }], sol: R`$$G'(\sin x)\cdot\cos x=${g.tx(R`(\sin x)`)}\cos x.$$` }; }],
  3: [() => { const g = pick([{ tx: v => R`\cos(${v}^3)`, f: t => Math.cos(t ** 3) }, { tx: v => R`\frac{1}{1+${v}^4}`, f: t => 1 / (1 + t ** 4) }]), a = ri(1, 3);
      return { ask: 'Fes servir el teorema fonamental del càlcul per calcular', q: R`\frac{d}{dx}\int_{x^2}^{${a}}${g.tx('t')}\,dt`, ans: F(x => -2 * x * g.f(x * x), R`-2x\,${g.tx('(x^2)')}`), fin: 'Escriu la derivada:', viz: { kind: 'tfc', f: g.f, a: 0 },
        steps: [{ p: R`Gira els límits: $\int_{x^2}^{${a}}=-\int_{${a}}^{x^2}$. Quina regla apliques després?`, a: C('La regla de la cadena', ['La regla del producte', 'Integració per parts']) }], sol: R`$$-\frac{d}{dx}\int_{${a}}^{x^2}=-${g.tx('(x^2)')}\cdot2x.$$` }; }]
},
/* ============ COMPLEXA ============ */
'c-key': {
  3: [() => { const [p, q] = pick([[1, 2], [1, 3], [1, 4]]), al = p / q, ex = al;
      const v = PI * al / Math.sin(PI * al), base = { 2: R`\frac{\pi}{2}`, 3: R`\frac{2\pi}{3\sqrt{3}}`, 4: R`\frac{\sqrt{2}\,\pi}{4}` }[q];
      const res = K.cmul(K.cx(al), K.cexp(K.cx(0, PI * (al - 1))));
      return { q: R`\int_0^{\infty}\frac{x^{${fr(p, q)}}}{(1+x)^2}\,dx`, ans: N(v, base), viz: { kind: 'cx', contour: 'key', f: z => K.cdiv(K.cpow(z, ex, true), K.cmul(K.cadd(z, K.cx(1)), K.cadd(z, K.cx(1)))), poles: [{ z: K.cx(-1), res }], R: 3, Rmin: 1.5, Rmax: 40, eps: 0.3, epsMin: 0.01, epsMax: 0.9, param: 'R' },
        steps: [{ p: 'On poses el tall de branca?', a: C(R`Sobre l'eix real positiu, $0\le\arg z<2\pi$`, [R`Sobre l'eix real negatiu`, 'No cal cap tall']) },
          { p: R`El pol $z=-1$ és doble. Calcula el residu: $\frac{d}{dz}z^{${fr(p, q)}}$ a $z=e^{i\pi}$.`, a: N(res, R`${fr(p, q)}e^{${fr(p - q, q)}\pi i}`.replace('e^{-\\frac', 'e^{-\\frac')), h: [R`$\frac{d}{dz}z^{\alpha}=\alpha z^{\alpha-1}$.`] }],
        sol: R`$$\left(1-e^{2\pi i\alpha}\right)I=2\pi i\,\alpha e^{i\pi(\alpha-1)}\ \Rightarrow\ I=\frac{\pi\alpha}{\sin\pi\alpha}=${base}\quad(\alpha=${fr(p, q)}).$$` }; }]
}
};

function impl(q, yp, ypt, d, w, P) {
  P = P || [{ x: 1.3, y: 0.7 }, { x: -0.8, y: 1.9 }, { x: 2.1, y: -1.2 }, { x: 0.4, y: 2.6 }];
  return { ask: 'Troba $y\'$ per derivació implícita', q, ans: F(yp, ypt, { dom: P }), fin: 'Escriu $y\'$ en funció de $x$ i $y$:', steps: [{ p: 'Deriva els dos membres respecte de $x$.', a: C(d, w) }], sol: R`Derivant: ${d}. Aïllant: $$y'=${ypt}.$$`, viz: { kind: 'impl', q } };
}
function tang(q, f, fp, fpt, x0, y0, m, dom, mt) {
  mt = mt || String(m);
  const lineT = mt === String(m) ? poly([m, y0 - m * x0]) : `${mt}x`;
  return { ask: 'Troba la recta tangent a la gràfica en el punt indicat', q, ans: F(x => y0 + m * (x - x0), `y=${lineT}`), fin: 'Escriu la recta tangent ($y=\\ldots$):',
    steps: [{ p: R`Calcula $f'(x)$.`, a: F(fp, fpt, { dom }) }, { p: R`Pendent: $f'(${x0})=$`, a: N(m, mt) }, { p: R`$f(${x0})=$`, a: N(y0) }],
    sol: R`$$y=f(${x0})+f'(${x0})(x-${x0})\ \Rightarrow\ y=${lineT}.$$`.replace('(x-0)', 'x').replace('x--', 'x+'), viz: { kind: 'der', f, fp, x0, tangent: true } };
}

// barreja: amb probabilitat proporcional al nombre de variants noves, se'n tria una
for (const T of G.TYPES) {
  const extra = X[T.id]; if (!extra) continue;
  const orig = T.make;
  T.make = function (lvl) {
    const L = extra[lvl] || [];
    if (L.length && Math.random() < L.length / (L.length + 2)) { for (let i = 0; i < 4; i++) { const ex = pick(L)(); if (ex) { if (ex.viz && ex.viz.kind === 'lim' && !ex.viz.f) ex.viz = null; return ex; } } }
    return orig.call(this, lvl);
  };
  T.make.extra = extra;
}
})(typeof window !== 'undefined' ? window : globalThis);
