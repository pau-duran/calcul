/* contour.js — contorns del pla complex i integració numèrica sobre cada tram */
(function (G) {
'use strict';
const { cx, cadd, cscale, cpolar, cabs, carg, seg, arc, cpath } = G.CORE;
const PI = Math.PI, ETA = 1e-7;
// trams del contorn: [{nom, camí, real?}] — "real" marca el tram que dona la integral buscada
function pieces(v, R, eps) {
  switch (v.contour) {
    case 'circ': return [{ name: '|z| = r', p: arc(cx(0), R, 0, 2 * PI), real: true }];
    case 'semi': return [{ name: 'eix real [−R, R]', p: seg(cx(-R), cx(R)), real: true }, { name: 'arc |z| = R', p: arc(cx(0), R, 0, PI) }];
    case 'indent': return [{ name: 'eix real [−R, −ε]', p: seg(cx(-R), cx(-eps)), real: true }, { name: 'semicercle petit', p: arc(cx(0), eps, PI, 0) },
      { name: 'eix real [ε, R]', p: seg(cx(eps), cx(R)), real: true }, { name: 'arc |z| = R', p: arc(cx(0), R, 0, PI) }];
    case 'sector': return [{ name: 'eix real [0, R]', p: seg(cx(0), cx(R)), real: true }, { name: 'arc |z| = R', p: arc(cx(0), R, 0, v.phi) },
      { name: 'radi de tornada', p: seg(cpolar(R, v.phi), cx(0)) }];
    case 'key': return [{ name: 'vora de dalt', p: seg(cpolar(eps, ETA), cpolar(R, ETA)), real: true }, { name: 'cercle gran', p: arc(cx(0), R, ETA, 2 * PI - ETA) },
      { name: 'vora de sota', p: seg(cpolar(R, 2 * PI - ETA), cpolar(eps, 2 * PI - ETA)) }, { name: 'cercle petit', p: arc(cx(0), eps, 2 * PI - ETA, ETA) }];
    case 'rect': { const h = v.h; return [{ name: 'eix real [−R, R]', p: seg(cx(-R), cx(R)), real: true }, { name: 'costat dret', p: seg(cx(R), cx(R, h)) },
      { name: 'costat de dalt', p: seg(cx(R, h), cx(-R, h)) }, { name: 'costat esquerre', p: seg(cx(-R, h), cx(-R)) }]; }
  }
  return [];
}
function inside(v, z, R, eps) {
  const r = cabs(z), t = carg(z, true);
  switch (v.contour) {
    case 'circ': return r < R;
    case 'semi': return z.im > 1e-12 && r < R;
    case 'indent': return z.im > 1e-12 && r < R && r > eps;
    case 'sector': return r < R && t > 1e-9 && t < v.phi - 1e-9;
    case 'key': return r < R && r > eps && Math.abs(z.im) + (z.re < 0 ? 1 : 0) > 1e-12;
    case 'rect': return Math.abs(z.re) < R && z.im > 1e-12 && z.im < v.h - 1e-12;
  }
  return false;
}
function evaluate(v, R, eps, n = 1200) {
  const ps = pieces(v, R, eps).map(q => {
    const nn = q.p.kind === 'arc' ? Math.max(n, Math.ceil(q.p.r * Math.abs(q.p.t1 - q.p.t0) * 60)) : Math.max(n, Math.ceil(cabs(cadd(q.p.b, cscale(q.p.a, -1))) * 60));
    return Object.assign({}, q, { val: cpath(v.f, q.p.z, q.p.dz, Math.min(nn, 20000)) });
  });
  const total = ps.reduce((s, q) => cadd(s, q.val), cx(0));
  const inn = v.poles.filter(p => !p.onAxis && inside(v, p.z, R, eps));
  const sres = inn.reduce((s, p) => cadd(s, p.res), cx(0));
  return { pieces: ps, total, residues: cscale(cx(-sres.im, sres.re), 2 * PI), inside: inn };
}
G.CONTOUR = { pieces, inside, evaluate };
})(typeof window !== 'undefined' ? window : globalThis);
