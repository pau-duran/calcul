/* gen-lim.js — generadors de límits */
(function (G) {
'use strict';
const { ri, nz, pick, byLvl, fr, dec, cf, poly, polyF, xm, xp, pm, sqrtTex, N, F, C, POS, DNE } = G.CORE;
const R = String.raw;
const T = G.TYPES = G.TYPES || [];
const fNum = v => v === Infinity ? R`+\infty` : v === -Infinity ? R`-\infty` : String(v);
const formaC = (good, extra = []) => C(good, [R`$\frac00$`, R`$\frac{\infty}{\infty}$`, R`$\infty-\infty$`, R`$1^\infty$`, R`$0\cdot\infty$`, R`un nombre: no hi ha indeterminació`].filter(x => x !== good).slice(0, 2).concat(extra));

/* 1. Substitució directa */
T.push({ id: 'l-subst', page: 'lim', name: 'Substitució directa', desc: 'Funcions contínues: n\'hi ha prou de substituir.',
make(lvl) {
  const a = ri(-3, 3);
  let q, f, v, vt, steps = [];
  if (lvl === 1) {
    const c = [nz(-3, 3), ri(-5, 5), ri(-6, 6)]; f = polyF(c); v = f(a); vt = String(v);
    q = R`\lim_{x\to ${a}}\left(${poly(c)}\right)`;
  } else if (lvl === 2) {
    const P = [nz(-3, 3), ri(-4, 4), ri(-5, 5)]; let s; do { s = ri(-4, 4); } while (a + s === 0);
    f = x => polyF(P)(x) / (x + s); const num = polyF(P)(a), den = a + s; v = num / den; vt = fr(num, den);
    q = R`\lim_{x\to ${a}}\frac{${poly(P)}}{${xp(s)}}`;
    steps.push({ p: R`Quant val el denominador $${xp(s)}$ a $x=${a}$?`, a: N(den), h: ['Si no és zero, la funció és contínua en aquest punt.'] });
  } else {
    const m = ri(1, 3), k = m * m - a; let t; do { t = ri(-4, 4); } while (a + t === 0);
    f = x => (Math.sqrt(x + k) + x) / (x + t); v = (m + a) / (a + t); vt = fr(m + a, a + t);
    q = R`\lim_{x\to ${a}}\frac{\sqrt{${xp(k)}}+x}{${xp(t)}}`;
    steps.push({ p: R`Quant val $\sqrt{${xp(k)}}$ a $x=${a}$?`, a: N(m) });
  }
  steps.unshift({ p: R`La funció és contínua a $x=${a}$? Què has de fer?`, a: C(R`És contínua: substitueixo directament $x=${a}$`, [R`Cal factoritzar`, R`Cal aplicar L'Hôpital`], [R`Substituint no surt cap indeterminació: no cal.`, R`L'Hôpital només té sentit davant de $\frac00$ o $\frac\infty\infty$.`]) });
  return { q, ans: N(v, vt), steps, sol: R`La funció és contínua a $x=${a}$, per tant n'hi ha prou de substituir: $$${q}=${vt}.$$`, viz: { kind: 'lim', f, a, L: v } };
} });

/* 2. Quocients de polinomis a l'infinit */
T.push({ id: 'l-inf', page: 'lim', name: 'Racionals a l\'infinit', desc: '$\\frac{\\infty}{\\infty}$: compara graus i coeficients principals.',
make(lvl) {
  if (lvl === 3 && Math.random() < 0.6) {
    const s = ri(1, 4), b = ri(1, 9), c = nz(-4, 4), d = ri(-6, 6), sign = pick([1, -1]);
    const f = x => Math.sqrt(s * s * x * x + b) / (c * x + d), v = sign * s / c, vt = fr(sign * s, c);
    const q = R`\lim_{x\to ${sign > 0 ? '+' : '-'}\infty}\frac{\sqrt{${cf(s * s, 'x^2')}+${b}}}{${poly([c, d])}}`;
    return { q, ans: N(v, vt), viz: { kind: 'lim', f, a: sign * Infinity, L: v },
      steps: [{ p: 'Quina forma té?', a: formaC(R`$\frac{\infty}{\infty}$`) },
        { p: R`Per dividir per $x$ cal ficar-lo dins l'arrel com $\sqrt{x^2}$. Quant val $\sqrt{x^2}$ quan $x${sign > 0 ? '>' : '<'}0$?`, a: C(sign > 0 ? '$x$' : '$-x$', [sign > 0 ? '$-x$' : '$x$', '$x^2$'], ['', '']), h: [R`$\sqrt{x^2}=|x|$.`] },
        { p: R`Quant val $\lim\sqrt{${s * s}+\frac{${b}}{x^2}}$?`, a: N(s) }],
      sol: R`Dividint per $x$ (amb $\sqrt{x^2}=|x|=${sign > 0 ? 'x' : '-x'}$): $$\frac{${sign > 0 ? '' : '-'}\sqrt{${s * s}+\frac{${b}}{x^2}}}{${c}${d ? (d > 0 ? '+' : '-') + R`\frac{${Math.abs(d)}}{x}` : ''}}\ \longrightarrow\ ${vt}.$$` };
  }
  const [n, m] = byLvl(lvl, () => { const k = ri(1, 2); return [k, k]; }, () => [ri(1, 3), ri(1, 3)], () => [ri(1, 3), ri(1, 3)])();
  const P = [nz(-6, 6), ...Array.from({ length: n }, () => ri(-5, 5))], Q = [nz(-6, 6), ...Array.from({ length: m }, () => ri(-5, 5))];
  let v, vt, why;
  if (n < m) { v = 0; vt = '0'; why = 'El grau del denominador és més gran: el quocient tendeix a $0$.'; }
  else if (n === m) { v = P[0] / Q[0]; vt = fr(P[0], Q[0]); why = R`Graus iguals: el límit és el quocient dels coeficients principals, $\frac{${P[0]}}{${Q[0]}}=${vt}$.`; }
  else { v = P[0] / Q[0] > 0 ? Infinity : -Infinity; vt = fNum(v); why = R`El numerador té més grau: el límit és infinit, amb el signe de $\frac{${P[0]}}{${Q[0]}}$.`; }
  const f = x => polyF(P)(x) / polyF(Q)(x);
  const cmp = n === m ? 'Iguals' : n > m ? 'Més gran el del numerador' : 'Més gran el del denominador';
  return { q: R`\lim_{x\to+\infty}\frac{${poly(P)}}{${poly(Q)}}`, ans: N(v, vt), viz: { kind: 'lim', f, a: Infinity, L: v },
    steps: [{ p: R`Quina forma té quan $x\to+\infty$?`, a: formaC(R`$\frac{\infty}{\infty}$`) },
      { p: 'Compara els graus del numerador i del denominador.', a: C(cmp, ['Iguals', 'Més gran el del numerador', 'Més gran el del denominador'].filter(x => x !== cmp)) },
      ...(n >= m ? [{ p: R`Divideix-ho tot per $${Math.max(n, m) === 1 ? 'x' : `x^{${Math.max(n, m)}}`}$. Cap a on tendeix $\frac{1}{x}$?`, a: N(0) }] : [])],
    sol: why };
} });

/* 3. 0/0 factoritzable */
T.push({ id: 'l-fact', page: 'lim', name: '0/0 amb polinomis', desc: 'Factoritza i simplifica el factor $(x-a)$.',
make(lvl) {
  const r = nz(-4, 4);
  let num, den, simp, simpT, f, v, vt;
  if (lvl === 1) {
    const s = pick([r, ri(-5, 5)]); num = [1, s - r, -r * s]; den = [1, -r];
    simp = x => x + s; simpT = xp(s); v = r + s; vt = String(v);
  } else if (lvl === 2) {
    const s = ri(-5, 5); let t; do { t = ri(-5, 5); } while (r + t === 0 || t === s);
    num = [1, s - r, -r * s]; den = [1, t - r, -r * t]; simp = x => (x + s) / (x + t); simpT = R`\frac{${xp(s)}}{${xp(t)}}`; v = (r + s) / (r + t); vt = fr(r + s, r + t);
  } else {
    const pp = ri(-3, 3), qq = ri(-4, 4); let t; do { t = ri(-4, 4); } while (r + t === 0);
    num = [1, pp - r, qq - r * pp, -r * qq]; den = [1, t - r, -r * t];
    simp = x => (x * x + pp * x + qq) / (x + t); simpT = R`\frac{${poly([1, pp, qq])}}{${xp(t)}}`; v = (r * r + pp * r + qq) / (r + t); vt = fr(r * r + pp * r + qq, r + t);
  }
  f = x => polyF(num)(x) / polyF(den)(x);
  const q = R`\lim_{x\to ${r}}\frac{${poly(num)}}{${poly(den)}}`;
  return { q, ans: N(v, vt), viz: { kind: 'lim', f, a: r, L: v },
    steps: [{ p: R`Substitueix $x=${r}$. Quina forma obtens?`, a: formaC(R`$\frac00$`) },
      { p: R`Si $x=${r}$ anul·la un polinomi, quin factor té segur?`, a: C(R`$${xm(r)}$`, [R`$${xp(r)}$`, R`$x$`], [R`Compte amb el signe: el factor de l'arrel $a$ és $x-a$.`, '']), h: ['Teorema del factor: $P(a)=0\\iff (x-a)$ divideix $P(x)$.'] },
      { p: R`Factoritza numerador i denominador (Ruffini) i simplifica. Escriu l'expressió que queda.`, a: F(simp, simpT), h: [R`Divideix per Ruffini per $${xm(r)}$.`] }],
    sol: R`$$${q}=\lim_{x\to${r}}\frac{(${xm(r)})\cdots}{(${xm(r)})\cdots}=\lim_{x\to${r}}${simpT}=${vt}.$$` };
} });

/* 4. Conjugat */
T.push({ id: 'l-conj', page: 'lim', name: 'Arrels: el conjugat', desc: '$\\frac00$ o $\\infty-\\infty$ amb arrels.',
make(lvl) {
  if (lvl < 3) {
    const a = ri(1, 5), k = lvl === 1 ? 1 : ri(2, 4);
    const q = R`\lim_{x\to0}\frac{\sqrt{x+${a * a}}-${a}}{${k === 1 ? '' : k}x}`;
    const f = x => (Math.sqrt(x + a * a) - a) / (k * x), v = 1 / (2 * a * k), vt = fr(1, 2 * a * k);
    return { q, ans: N(v, vt), viz: { kind: 'lim', f, a: 0, L: v },
      steps: [{ p: 'Quina forma té?', a: formaC(R`$\frac00$`) },
        { p: 'Per quina expressió multipliques i divideixes?', a: C(R`$\sqrt{x+${a * a}}+${a}$`, [R`$\sqrt{x+${a * a}}-${a}$`, R`$x$`], [R`Així no desapareix l'arrel: el producte dona $(\sqrt{\cdot}-${a})^2$.`, '']) },
        { p: R`Fes-ho i simplifica la $x$. Quina expressió queda?`, a: F(x => 1 / (k * (Math.sqrt(x + a * a) + a)), R`\frac{1}{${k === 1 ? '' : k}\left(\sqrt{x+${a * a}}+${a}\right)}`), h: [R`$(\sqrt{A}-b)(\sqrt{A}+b)=A-b^2$, i aquí $A-b^2=x$.`] }],
      sol: R`$$\frac{\sqrt{x+${a * a}}-${a}}{${k === 1 ? '' : k}x}\cdot\frac{\sqrt{x+${a * a}}+${a}}{\sqrt{x+${a * a}}+${a}}=\frac{1}{${k === 1 ? '' : k}(\sqrt{x+${a * a}}+${a})}\longrightarrow ${vt}.$$` };
  }
  const b = nz(-6, 6), c = ri(-5, 5);
  const q = R`\lim_{x\to+\infty}\left(\sqrt{${poly([1, b, c])}}-x\right)`;
  const f = x => Math.sqrt(x * x + b * x + c) - x, v = b / 2, vt = fr(b, 2);
  return { q, ans: N(v, vt), viz: { kind: 'lim', f, a: Infinity, L: v },
    steps: [{ p: 'Quina forma té?', a: formaC(R`$\infty-\infty$`) },
      { p: R`Multiplica i divideix pel conjugat $\sqrt{${poly([1, b, c])}}+x$. Quina expressió obtens?`, a: F(x => (b * x + c) / (Math.sqrt(x * x + b * x + c) + x), R`\frac{${poly([b, c])}}{\sqrt{${poly([1, b, c])}}+x}`, { dom: [3, 5.5, 8, 12] }), h: [R`El numerador és $(${poly([1, b, c])})-x^2$.`] },
      { p: R`Divideix numerador i denominador per $x$. Cap a on tendeix el denominador?`, a: N(2) }],
    sol: R`$$\sqrt{${poly([1, b, c])}}-x=\frac{${poly([b, c])}}{\sqrt{${poly([1, b, c])}}+x}=\frac{${b}${c ? (c > 0 ? '+' : '-') + R`\frac{${Math.abs(c)}}{x}` : ''}}{\sqrt{1${b > 0 ? '+' : '-'}\frac{${Math.abs(b)}}{x}${c ? (c > 0 ? '+' : '-') + R`\frac{${Math.abs(c)}}{x^2}` : ''}}+1}\longrightarrow ${vt}.$$` };
} });

/* 5. k/0 i límits laterals */
T.push({ id: 'l-k0', page: 'lim', name: 'k/0 i límits laterals', desc: 'Asímptotes verticals: estudia el signe per cada costat.',
make(lvl) {
  const a = ri(-3, 3), k = nz(-6, 6);
  const sg = s => s > 0 ? Infinity : -Infinity;
  let q, f, right, left, why;
  if (lvl === 1) { q = R`\lim_{x\to ${a}}\frac{${k}}{(${xm(a)})^2}`; f = x => k / (x - a) ** 2; right = left = sg(k); why = R`El denominador és un quadrat: sempre és positiu a prop de $x=${a}$.`; }
  else if (lvl === 2) { q = R`\lim_{x\to ${a}}\frac{${k}}{${xm(a)}}`; f = x => k / (x - a); right = sg(k); left = -sg(k); why = R`El denominador canvia de signe a $x=${a}$.`; }
  else {
    let b, c; do { b = nz(1, 4) * pick([1, -1]); c = ri(-4, 4); } while (a + c === 0 || a + b === 0);
    if (Math.random() < 0.5) { q = R`\lim_{x\to ${a}}\frac{${xp(b)}}{(${xm(a)})(${xp(c)})}`; f = x => (x + b) / ((x - a) * (x + c)); const s = (a + b) / (a + c); right = sg(s); left = -sg(s); }
    else { q = R`\lim_{x\to ${a}}\frac{${xp(b)}}{(${xm(a)})^2(${xp(c)})}`; f = x => (x + b) / ((x - a) ** 2 * (x + c)); const s = (a + b) / (a + c); right = left = sg(s); }
    why = R`A prop de $x=${a}$ el signe el decideixen $\frac{${a + b}}{${a + c}}$ i el factor $(${xm(a)})$.`;
  }
  const v = right === left ? right : DNE, vt = v === DNE ? R`\text{no existeix}` : fNum(v);
  return { q, ans: N(v, vt), fin: R`Quant val el límit? (si cal, «no existeix», botó $\nexists$)`, viz: { kind: 'lim', f, a, L: v === DNE ? null : v },
    steps: [{ p: 'Substituint, quina forma obtens?', a: C(R`$\frac{k}{0}$ amb $k\neq0$: tendeix a $\pm\infty$`, [R`$\frac00$: és una indeterminació`, R`$0$`], ['Torna a calcular el numerador.', 'Dividir per un nombre petit no fa el resultat petit.']) },
      { p: R`Límit per la dreta, $x\to ${a}^+$:`, a: N(right, fNum(right)), h: [R`Prova un valor com $x=${dec(a + 0.01)}$.`] },
      { p: R`Límit per l'esquerra, $x\to ${a}^-$:`, a: N(left, fNum(left)), h: [R`Prova $x=${dec(a - 0.01)}$.`] }],
    sol: R`${why} Per la dreta $${fNum(right)}$, per l'esquerra $${fNum(left)}$. ${v === DNE ? 'Com que els laterals són diferents, el límit <b>no existeix</b> (hi ha una asímptota vertical).' : R`Tots dos coincideixen: el límit és $${vt}$.`}` };
} });

/* 5b. Funcions definides a trossos */
T.push({ id: 'l-tros', page: 'lim', name: 'Funcions a trossos', desc: 'Límit al punt on canvia la definició: límits laterals i, si cal, un paràmetre.',
make(lvl) {
  let a, f1, f2, t1, t2, k = null;
  const cases = (A, B) => R`f(x)=\begin{cases}${A} & \text{si } x<${a}\\ ${B} & \text{si } x\ge ${a}\end{cases}`;
  if (lvl === 3) {
    a = nz(-2, 3); const m = nz(-2, 2), b = ri(-4, 4), c = ri(-5, 5);
    const L = m * a * a + b; k = (L - c) / a;
    const kt = fr(L - c, a);
    f1 = x => m * x * x + b; f2 = x => k * x + c;
    t1 = poly([m, 0, b]);
    const sgn = v => v ? (v > 0 ? '+' : '') + v : '';
    t2 = R`kx${sgn(c)}`;
    const right = cf(a, 'k') + sgn(c), bad1 = cf(a, 'k') + (c ? sgn(-c) : '+' + a), bad2 = cf(-a, 'k') + sgn(c);
    const q = cases(t1, t2);
    return { q, ask: R`Donada la funció, quin valor de $k$ fa que existeixi $\lim_{x\to ${a}}f(x)$?`, ans: N(k, kt), fin: R`Quant ha de valer $k$?`,
      viz: { kind: 'lim', f: x => (x < a ? f1(x) : f2(x)), a, L, param: true },
      steps: [{ p: R`Límit per l'esquerra ($x<${a}$, primer tros):`, a: N(L, String(L)), h: [R`Substitueix $x=${a}$ a $${t1}$.`] },
        { p: R`Límit per la dreta ($x\ge ${a}$, segon tros). Depèn de $k$:`, a: C(R`$${right}$`, [R`$${bad1}$`, R`$${bad2}$`]) },
        { p: 'Perquè el límit existeixi, què ha de passar?', a: C('Els dos límits laterals han de ser iguals', ['$f(a)$ ha de ser 0', 'El límit per la dreta ha de ser 0'], ['', 'No cal: només han de coincidir els laterals.']) }],
      sol: R`Per l'esquerra: $${L}$. Per la dreta: $${right}$. Igualant: $${right}=${L}\Rightarrow k=${kt}$.` };
  }
  a = ri(-2, 3);
  const eq = Math.random() < 0.5;
  let Lm;
  if (lvl === 1) {
    const m1 = nz(-3, 3), b1 = ri(-4, 4), m2 = nz(-3, 3);
    Lm = m1 * a + b1; let b2 = eq ? Lm - m2 * a : Lm - m2 * a + nz(-3, 3);
    f1 = x => m1 * x + b1; f2 = x => m2 * x + b2; t1 = poly([m1, b1]); t2 = poly([m2, b2]);
  } else {
    const c = nz(-3, 3); if (a + c === 0) return this.make(lvl);
    Lm = a + c;
    const p = nz(-2, 2); let b2 = eq ? Lm - p * a * a : Lm - p * a * a + nz(-3, 3);
    f1 = x => (x - a) * (x + c) / (x - a); f2 = x => p * x * x + b2;
    t1 = R`\frac{${poly([1, c - a, -a * c])}}{${xm(a)}}`; t2 = poly([p, 0, b2]);
  }
  const Lp = f2(a), v = Math.abs(Lm - Lp) < 1e-9 ? Lm : DNE;
  return { q: cases(t1, t2), ask: R`Donada la funció, calcula $\lim_{x\to ${a}}f(x)$:`, ans: N(v, v === DNE ? R`\text{no existeix}` : String(v)), fin: R`Quant val el límit? (si no existeix, botó $\nexists$)`,
    viz: { kind: 'lim', f: x => (x < a ? f1(x) : f2(x)), a, L: v === DNE ? null : v },
    steps: [{ p: R`Límit per l'esquerra, $x\to ${a}^-$ (fa servir el tros de $x<${a}$):`, a: N(Lm, String(Lm)), h: lvl === 2 ? [R`Substituint surt $\frac00$: factoritza el numerador i simplifica.`] : [R`Substitueix $x=${a}$ a $${t1}$.`] },
      { p: R`Límit per la dreta, $x\to ${a}^+$ (fa servir el tros de $x\ge ${a}$):`, a: N(Lp, String(Lp)), h: [R`Substitueix $x=${a}$ a $${t2}$.`] }],
    sol: R`Per l'esquerra el límit és $${Lm}$ i per la dreta, $${Lp}$. ${v === DNE ? 'Com que els laterals són diferents, el límit <b>no existeix</b> (la funció fa un salt).' : R`Coincideixen: $\lim_{x\to ${a}}f(x)=${v}$.`}` };
} });

/* 6. Trigonomètrics */
T.push({ id: 'l-trig', page: 'lim', name: 'Límits trigonomètrics', desc: '$\\frac{\\sin u}{u}\\to1$ i infinitèsims equivalents.',
make(lvl) {
  const a = ri(2, 7), b = ri(1, 6);
  let q, f, v, vt, eq, sol;
  const v1 = pick([0, 1]);
  if (lvl === 1) { q = R`\lim_{x\to0}\frac{\sin ${a}x}{${b === 1 ? '' : b}x}`; f = x => Math.sin(a * x) / (b * x); v = a / b; vt = fr(a, b); eq = R`$\sin u\sim u$`; sol = R`$$\frac{\sin ${a}x}{${b === 1 ? '' : b}x}=\frac{${a}}{${b}}\cdot\frac{\sin ${a}x}{${a}x}\longrightarrow\frac{${a}}{${b}}\cdot1=${vt}.$$`; }
  else if (lvl === 2) {
    if (v1) { q = R`\lim_{x\to0}\frac{\tan ${a}x}{\sin ${b === 1 ? '' : b}x}`; f = x => Math.tan(a * x) / Math.sin(b * x); v = a / b; vt = fr(a, b); eq = R`$\tan u\sim u$ i $\sin u\sim u$`; sol = R`$$\frac{\tan ${a}x}{\sin ${b === 1 ? '' : b}x}\sim\frac{${a}x}{${b === 1 ? '' : b}x}=${vt}.$$`; }
    else { q = R`\lim_{x\to0}\frac{1-\cos ${a}x}{x^2}`; f = x => (1 - Math.cos(a * x)) / (x * x); v = a * a / 2; vt = fr(a * a, 2); eq = R`$1-\cos u\sim\frac{u^2}{2}$`; sol = R`$$1-\cos ${a}x\sim\frac{(${a}x)^2}{2}\ \Rightarrow\ \frac{1-\cos ${a}x}{x^2}\to\frac{${a * a}}{2}=${vt}.$$`; }
  } else {
    if (v1) { q = R`\lim_{x\to0}\frac{1-\cos ${a}x}{x\sin ${b === 1 ? '' : b}x}`; f = x => (1 - Math.cos(a * x)) / (x * Math.sin(b * x)); v = a * a / (2 * b); vt = fr(a * a, 2 * b); eq = R`$1-\cos u\sim\frac{u^2}{2}$ i $\sin u\sim u$`; sol = R`$$\frac{1-\cos ${a}x}{x\sin ${b === 1 ? '' : b}x}\sim\frac{${a * a}x^2/2}{${b === 1 ? '' : b}x^2}=${vt}.$$`; }
    else { q = R`\lim_{x\to0}\frac{\sin^2 ${a}x}{1-\cos ${b === 1 ? '' : b}x}`; f = x => Math.sin(a * x) ** 2 / (1 - Math.cos(b * x)); v = 2 * a * a / (b * b); vt = fr(2 * a * a, b * b); eq = R`$\sin u\sim u$ i $1-\cos u\sim\frac{u^2}{2}$`; sol = R`$$\frac{\sin^2 ${a}x}{1-\cos ${b === 1 ? '' : b}x}\sim\frac{${a * a}x^2}{${b * b === 1 ? '' : b * b}x^2/2}=${vt}.$$`; }
  }
  return { q, ans: N(v, vt), viz: { kind: 'circle', f, a: 0, L: v },
    steps: [{ p: R`Quina forma té a $x=0$?`, a: formaC(R`$\frac00$`) },
      { p: 'Quines equivalències (o límits notables) fas servir?', a: C(eq, [R`$\sin u\sim 1$`, R`$\cos u\sim u$`], ['Si fos així, $\\sin 0$ valdria 1.', 'El cosinus tendeix a 1, no a 0.']), h: ['Totes valen quan $u\\to0$, i només en productes i quocients.'] }],
    sol: sol + ' Recorda: <i>x</i> en radians.' };
} });

/* 7. El nombre e: 1^∞ */
T.push({ id: 'l-e', page: 'lim', name: 'Indeterminació $1^\\infty$', desc: '$\\lim f^{\\,g}=e^{\\lim g(f-1)}$.',
make(lvl) {
  let q, f, lam, lt, inner, hint3, at = Infinity;
  if (lvl === 1) { const a = nz(-4, 5); q = R`\lim_{x\to+\infty}\left(1${a > 0 ? '+' : '-'}\frac{${Math.abs(a)}}{x}\right)^{x}`; f = x => (1 + a / x) ** x; lam = a; lt = String(a); inner = R`x\cdot\frac{${a}}{x}`; }
  else if (lvl === 2) {
    if (Math.random() < 0.5) { const a = nz(-4, 4), b = ri(2, 5); q = R`\lim_{x\to+\infty}\left(1${a > 0 ? '+' : '-'}\frac{${Math.abs(a)}}{x}\right)^{${b}x}`; f = x => (1 + a / x) ** (b * x); lam = a * b; lt = String(lam); inner = R`${b}x\cdot\frac{${a}}{x}`; }
    else { const a = nz(-4, 5), b = ri(2, 5); at = 0; q = R`\lim_{x\to0}\left(1${a > 0 ? '+' : '-'}${Math.abs(a) === 1 ? '' : Math.abs(a)}x\right)^{\frac{1}{${b}x}}`; f = x => (1 + a * x) ** (1 / (b * x)); lam = a / b; lt = fr(a, b); inner = R`\frac{1}{${b}x}\cdot ${a < 0 ? '(' + cf(a, 'x') + ')' : cf(a, 'x')}`; }
  } else {
    let a, b; do { a = ri(-4, 4); b = ri(-4, 4); } while (a === b); const c = ri(1, 4);
    q = R`\lim_{x\to+\infty}\left(\frac{${xp(a)}}{${xp(b)}}\right)^{${c === 1 ? '' : c}x}`; f = x => ((x + a) / (x + b)) ** (c * x); lam = c * (a - b); lt = String(lam);
    inner = R`${c === 1 ? '' : c}x\cdot\frac{${a - b}}{${xp(b)}}`; hint3 = R`$${c === 1 ? '' : c}x\left(\frac{${xp(a)}}{${xp(b)}}-1\right)=${inner}$`;
  }
  const v = Math.exp(lam), vt = lam === 0 ? '1' : lam === 1 ? 'e' : `e^{${lt}}`;
  return { q, ans: N(v, vt), viz: { kind: 'lim', f, a: at, L: v, side: at === 0 ? 0 : undefined },
    steps: [{ p: 'Quina forma té?', a: formaC(R`$1^\infty$`), h: ['La base tendeix a 1 i l\'exponent a infinit.'] },
      { p: R`Calcula $\lambda=\lim g\,(f-1)$, on $f$ és la base i $g$ l'exponent.`, a: N(lam, lt), h: [hint3 || R`$${inner}$`] }],
    sol: R`$$${q}=e^{\lim ${inner}}=${vt}.$$` };
} });

/* 8. L'Hôpital */
T.push({ id: 'l-lhop', page: 'lim', name: "Regla de L'Hôpital", desc: 'Deriva numerador i denominador per separat.',
make(lvl) {
  let q, f, d, dt, v, vt, at = 0, form = R`$\frac00$`, extra = [], sol;
  const a = ri(2, 5), b = nz(-4, 4);
  if (lvl === 1) {
    if (Math.random() < 0.5) { q = R`\lim_{x\to0}\frac{e^{${a}x}-1}{${cf(b, 'x')}}`; f = x => (Math.exp(a * x) - 1) / (b * x); d = x => a * Math.exp(a * x) / b; dt = b === 1 ? R`${a}e^{${a}x}` : b === -1 ? R`-${a}e^{${a}x}` : R`\frac{${a}e^{${a}x}}{${b}}`; v = a / b; vt = fr(a, b); }
    else { q = R`\lim_{x\to0}\frac{\ln(1+${a}x)}{${cf(b, 'x')}}`; f = x => Math.log(1 + a * x) / (b * x); d = x => a / ((1 + a * x) * b); dt = R`\frac{${a}}{${cf(b, '(1+' + a + 'x)')}}`; v = a / b; vt = fr(a, b); }
  } else if (lvl === 2) {
    const k = ri(0, 2);
    if (k === 0) { let c; do { c = nz(-4, 4); } while (c === a); q = R`\lim_{x\to0}\frac{e^{${a}x}-e^{${c === 1 ? '' : c === -1 ? '-' : c}x}}{x}`; f = x => (Math.exp(a * x) - Math.exp(c * x)) / x; d = x => a * Math.exp(a * x) - c * Math.exp(c * x); dt = R`${a}e^{${a}x}${c > 0 ? '-' : '+'}${Math.abs(c) === 1 ? '' : Math.abs(c)}e^{${c === 1 ? '' : c === -1 ? '-' : c}x}`; v = a - c; vt = String(v); }
    else if (k === 1) { const n = ri(2, 4); at = Infinity; form = R`$\frac{\infty}{\infty}$`; q = R`\lim_{x\to+\infty}\frac{x^{${n}}}{e^{${a}x}}`; f = x => x ** n / Math.exp(a * x); d = x => n * x ** (n - 1) / (a * Math.exp(a * x)); dt = R`\frac{${n}x^{${n - 1}}}{${a}e^{${a}x}}`; v = 0; vt = '0'; extra = [{ p: R`Quantes vegades has d'aplicar L'Hôpital perquè desaparegui la potència de $x$?`, a: N(n) }]; }
    else { const n = ri(1, 3); at = Infinity; form = R`$\frac{\infty}{\infty}$`; q = R`\lim_{x\to+\infty}\frac{\ln x}{x^{${n}}}`.replace('x^{1}', 'x'); f = x => Math.log(x) / x ** n; d = x => 1 / (n * x ** n); dt = R`\frac{1}{${n === 1 ? '' : n}x^{${n}}}`.replace('x^{1}', 'x'); v = 0; vt = '0'; }
  } else {
    const k = ri(0, 2);
    if (k === 0) { q = R`\lim_{x\to0}\frac{e^{${a}x}-1-${a}x}{x^2}`; f = x => (Math.exp(a * x) - 1 - a * x) / (x * x); d = x => (a * Math.exp(a * x) - a) / (2 * x); dt = R`\frac{${a}e^{${a}x}-${a}}{2x}`; v = a * a / 2; vt = fr(a * a, 2); extra = [{ p: 'Encara és $\\frac00$? Aplica-la una segona vegada. Quant val el límit del nou quocient?', a: N(v, vt) }]; }
    else if (k === 1) { q = R`\lim_{x\to0}\frac{${a}x-\sin ${a}x}{x^3}`; f = x => (a * x - Math.sin(a * x)) / x ** 3; d = x => (a - a * Math.cos(a * x)) / (3 * x * x); dt = R`\frac{${a}-${a}\cos ${a}x}{3x^2}`; v = a ** 3 / 6; vt = fr(a ** 3, 6); extra = [{ p: 'Quantes vegades en total has d\'aplicar L\'Hôpital fins que deixa de ser $\\frac00$?', a: N(3) }]; }
    else { const n = ri(1, 3); form = R`$0\cdot(-\infty)$`; q = R`\lim_{x\to0^+}x^{${n}}\ln x`.replace('x^{1}', 'x'); f = x => x ** n * Math.log(x); d = x => -(x ** n) / n; dt = n === 1 ? '-x' : R`-\frac{x^{${n}}}{${n}}`; v = 0; vt = '0';
      extra = [{ p: R`Abans de L'Hôpital cal un quocient. Quina reescriptura fas servir?`, a: C(R`$\frac{\ln x}{x^{-${n}}}$`, [R`$\frac{x^{${n}}}{\ln x}$`, R`$\frac{\ln x}{x^{${n}}}$`], ['No és igual a l\'expressió original.', 'No és igual a l\'expressió original.']) }];
      return { q, ans: N(v, vt), viz: { kind: 'lim', f, a: 0, L: v, side: 1 },
        steps: [{ p: 'Quina forma té?', a: formaC(form) }, extra[0], { p: R`Aplica L'Hôpital a $\frac{\ln x}{x^{-${n}}}$ i simplifica. Quina expressió queda?`, a: F(d, dt, { dom: POS }), h: [R`$\frac{1/x}{-${n === 1 ? '' : n}x^{-${n + 1}}}$`] }],
        sol: R`$$${q.replace('\\lim_{x\\to0^+}', '')}=\frac{\ln x}{x^{-${n}}}\overset{\text{L'H}}{=}\frac{1/x}{-${n === 1 ? '' : n}x^{-${n + 1}}}=${dt}\longrightarrow0.$$` };
    }
  }
  return { q, ans: N(v, vt), viz: { kind: 'lim', f, a: at, L: v },
    steps: [{ p: 'Quina forma té?', a: formaC(form) },
      { p: R`Aplica L'Hôpital una vegada: deriva numerador i denominador <b>per separat</b>. Quin quocient obtens?`, a: F(d, dt, { dom: at === Infinity ? [1.5, 2.5, 4, 6] : [-0.7, -0.3, 0.4, 0.9, 1.3] }), h: ['No és la regla del quocient: $\\frac{f}{g}\\to\\frac{f\'}{g\'}$.'] }, ...extra],
    sol: R`$$${q}\overset{\text{L'H}}{=}\lim ${dt}=${vt}.$$` };
} });
})(typeof window !== 'undefined' ? window : globalThis);
