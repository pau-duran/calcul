/* chapters.js — contingut ampliat de la pàgina Teoria (capítols per tema)
   G.CH[tema]   : introducció del capítol (definicions, teoremes, capa «Aprofundeix», història, connexions, preguntes)
   G.ERR[tipus] : errors típics de cada tipus d'exercici
   G.QZ[tipus]  : preguntes ràpides (la primera opció és la correcta; es barregen en mostrar-les) */
(function (G) {
'use strict';
const R = String.raw;
const def = (t, b) => `<div class="def"><span class="bt">${t}</span>${b}</div>`;
const thm = (t, b) => `<div class="teo"><span class="bt">${t}</span>${b}</div>`;
const deep = (t, b) => `<details class="deep"><summary>Aprofundeix: ${t}</summary><div class="dpb">${b}</div></details>`;

G.CH = {
lim: { n: 1, title: 'Límits', lead: R`Cap a on s'acosta una funció: la base de tot el càlcul.`,
  intro: R`<p>Un límit descriu cap a on s'acosta $f(x)$ quan $x$ s'acosta a $a$, <i>sense importar què passa exactament a $a$</i>. Pot ser que $f(a)$ no existeixi (un forat a la gràfica) o que sigui diferent del límit.</p>`
  + def('Definició (intuïtiva)', R`$\lim_{x\to a}f(x)=L$ vol dir que podem fer $f(x)$ tan a prop de $L$ com vulguem, només prenent $x$ prou a prop de $a$ (però $x\neq a$).`)
  + deep('la definició ε–δ', R`<p>$$\lim_{x\to a}f(x)=L\iff\forall\varepsilon>0\ \exists\delta>0:\ 0<|x-a|<\delta\ \Rightarrow\ |f(x)-L|<\varepsilon.$$ Es llegeix així: per a qualsevol tolerància $\varepsilon$ al voltant de $L$, hi ha una finestra $\delta$ al voltant de $a$ on tota la funció hi cap. La figura de sota ho mostra.</p>
<p><b>Exemple.</b> $\lim_{x\to2}(3x-1)=5$: donat $\varepsilon$, prenem $\delta=\frac\varepsilon3$, perquè $|3x-1-5|=3|x-2|<3\delta=\varepsilon$.</p>
<p><b>Variants.</b> A l'infinit: $\lim_{x\to+\infty}f=L$ si $\forall\varepsilon\ \exists M:\ x>M\Rightarrow|f(x)-L|<\varepsilon$. Límit infinit: $\lim_{x\to a}f=+\infty$ si $\forall K\ \exists\delta:\ 0<|x-a|<\delta\Rightarrow f(x)>K$.</p>`)
  + def('Límits laterals', R`$\lim_{x\to a^-}f$ i $\lim_{x\to a^+}f$: $x$ s'acosta a $a$ només per l'esquerra o només per la dreta. El límit existeix si i només si els dos [[límits laterals]] existeixen i coincideixen.`)
  + R`<h4>Àlgebra de límits</h4><p>Si $\lim f=L$ i $\lim g=M$ són finits: el límit de la suma és $L+M$; el del producte, $LM$; el del quocient, $\frac LM$ (si $M\neq0$); i el de $f^g$, $L^M$ (si $L>0$). Quan hi apareixen $0$ o $\infty$ poden sortir [[indeterminació|indeterminacions]]: $\frac00$, $\frac\infty\infty$, $\infty-\infty$, $0\cdot\infty$, $1^\infty$, $0^0$, $\infty^0$. Cada tipus d'exercici d'aquest capítol és una manera de desfer-ne alguna.</p>
<h4>Continuïtat</h4>`
  + def('Funció contínua', R`$f$ és [[contínua]] a $a$ si (1) $f(a)$ existeix, (2) $\lim_{x\to a}f(x)$ existeix i (3) tots dos coincideixen. Les funcions elementals (polinomis, racionals, arrels, exponencials, logaritmes, trigonomètriques) són contínues on estan definides.`)
  + R`<p><b>Tipus de discontinuïtat.</b> <i>Evitable</i>: el límit existeix però no coincideix amb $f(a)$ (o $f(a)$ no existeix). <i>De salt</i>: els laterals són finits però diferents. <i>Asimptòtica o essencial</i>: algun lateral és infinit o no existeix (com $\sin\frac1x$ a $0$).</p>`
  + thm('Teorema de Bolzano', R`Si $f$ és contínua a $[a,b]$ i $f(a)$ i $f(b)$ tenen signes oposats, hi ha algun $c\in(a,b)$ amb $f(c)=0$.`)
  + thm('Teorema de Weierstrass', R`Si $f$ és contínua a $[a,b]$, assoleix un màxim i un mínim absoluts en aquest interval.`)
  + thm('Teorema del sandvitx', R`Si $g\le f\le h$ a prop de $a$ i $\lim g=\lim h=L$, aleshores $\lim f=L$. Exemple: $-|x|\le x\sin\frac1x\le|x|$, i per tant $x\sin\frac1x\to0$.`)
  + deep('jerarquia d\'infinits i infinitèsims', R`<p><b>Infinits</b> (quan $x\to+\infty$, amb $p>0$ i $a>1$): $$\ln x\ \ll\ x^p\ \ll\ a^x\ \ll\ x^x.$$ El de la dreta sempre guanya: $\frac{x^{100}}{1{,}01^x}\to0$.</p>
<p><b>[[infinitèsims equivalents|Infinitèsims equivalents]]</b> (quan $x\to0$): $\sin x\sim x$, $\tan x\sim x$, $\arcsin x\sim x$, $1-\cos x\sim\frac{x^2}{2}$, $\ln(1+x)\sim x$, $e^x-1\sim x$, $(1+x)^k-1\sim kx$. <b>Només es poden substituir en productes i quocients</b>, mai dins d'una suma o una resta.</p>`),
  hist: R`El concepte de límit ja era a la base del càlcul de Newton i Leibniz (s. XVII), però sense una definició precisa: parlaven d'«infinitèsims». Cauchy (1821) en va donar una primera definició, i Weierstrass (cap al 1860) la va escriure amb $\varepsilon$ i $\delta$ tal com la fem servir avui.`,
  conn: R`La <b>derivada</b> és un límit (el del [[quocient incremental]], capítol 2) i la <b>integral definida</b> també (el de les [[sumes de Riemann]], capítol 3). Els límits són el llenguatge de tot el càlcul.`,
  quiz: [
    { q: R`Si $\lim_{x\to2^-}f=3$, $\lim_{x\to2^+}f=3$ i $f(2)=5$, aleshores…`, o: [R`el límit a $2$ val $3$ i $f$ té una discontinuïtat evitable`, R`el límit a $2$ no existeix`, R`el límit a $2$ val $5$`, R`$f$ és contínua a $2$`], w: R`Els laterals coincideixen, i per tant el límit és $3$. Com que $f(2)\neq3$, la discontinuïtat és evitable.` },
    { q: R`Quina d'aquestes expressions <b>no</b> és una indeterminació?`, o: [R`$\frac{1}{0}$`, R`$\frac00$`, R`$1^\infty$`, R`$\infty-\infty$`], w: R`$\frac k0$ amb $k\neq0$ dona un límit infinit (o inexistent si els laterals tenen signe diferent), però no és una indeterminació.` },
    { q: R`Quan $x\to+\infty$, quina funció creix més de pressa?`, o: [R`$1{,}01^x$`, R`$x^{100}$`, R`$x\ln x$`, R`$\ln x$`], w: R`Qualsevol exponencial amb base $>1$ acaba guanyant qualsevol potència.` }] },

der: { n: 2, title: 'Derivades', lead: R`Com canvia una funció: pendents, velocitats i ritmes de canvi.`,
  intro: R`<p>La derivada mesura la rapidesa amb què canvia una funció. Geomètricament és el pendent de la recta tangent; en física, la velocitat instantània.</p>`
  + def('Derivada en un punt', R`$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h},$$ si el límit existeix i és finit. El [[quocient incremental]] és el pendent de la recta secant entre $a$ i $a+h$; el límit, el pendent de la tangent. A la figura, fes $h$ petit.`)
  + R`<p>La <b>funció derivada</b> $f'(x)$ assigna a cada punt el seu pendent. Notacions: $f'(x)$ (Lagrange), $\frac{df}{dx}$ (Leibniz) i $\dot x$ per a derivades respecte del temps (Newton).</p>`
  + thm('Derivable ⇒ contínua', R`Si $f$ és derivable a $a$, és contínua a $a$. El recíproc és fals: $|x|$ és contínua a $0$ però no hi és derivable (té una punta).`)
  + deep('demostració i contraexemple', R`<p>$f(a+h)-f(a)=\frac{f(a+h)-f(a)}{h}\cdot h\ \longrightarrow\ f'(a)\cdot0=0$, és a dir, $f(a+h)\to f(a)$.</p><p>Per a $|x|$ a $0$: $\frac{|h|}{h}$ val $1$ si $h>0$ i $-1$ si $h<0$. Els [[límits laterals]] són diferents, i per tant la derivada no existeix.</p>`)
  + R`<h4>Regles i taula</h4><p>Linealitat $(af+bg)'=af'+bg'$; producte $(uv)'=u'v+uv'$; quocient $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$; cadena $(f\circ g)'=f'(g)\,g'$.</p>
<p>$(x^n)'=nx^{n-1}$ · $(e^x)'=e^x$ · $(a^x)'=a^x\ln a$ · $(\ln x)'=\frac1x$ · $(\log_ax)'=\frac{1}{x\ln a}$ · $(\sin x)'=\cos x$ · $(\cos x)'=-\sin x$ · $(\tan x)'=1+\tan^2x=\frac{1}{\cos^2x}$ · $(\arcsin x)'=\frac{1}{\sqrt{1-x^2}}$ · $(\arctan x)'=\frac{1}{1+x^2}$.</p>`
  + deep('per què funciona la regla de la cadena', R`<p>Si $u=g(x)$ i $y=f(u)$, un increment $\Delta x$ provoca $\Delta u$ i aquest, $\Delta y$: $$\frac{\Delta y}{\Delta x}=\frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}\ \longrightarrow\ f'(u)\cdot g'(x).$$ (La demostració rigorosa ha de tractar el cas $\Delta u=0$; es fa amb una funció auxiliar, com a la demostració de la teoria del tipus.)</p>`)
  + thm('Teorema de Rolle', R`Si $f$ és contínua a $[a,b]$, derivable a $(a,b)$ i $f(a)=f(b)$, hi ha algun $c\in(a,b)$ amb $f'(c)=0$ (una tangent horitzontal).`)
  + thm('Teorema del valor mitjà (Lagrange)', R`Si $f$ és contínua a $[a,b]$ i derivable a $(a,b)$, hi ha algun $c$ amb $f'(c)=\frac{f(b)-f(a)}{b-a}$: alguna tangent és paral·lela a la secant. <b>Conseqüències:</b> si $f'>0$ en un interval, $f$ hi és creixent; si $f'=0$, hi és constant.`)
  + thm("Regla de L'Hôpital", R`Si $\frac fg$ dona $\frac00$ o $\frac\infty\infty$, $f$ i $g$ són derivables a prop de $a$ amb $g'\neq0$ i existeix $\lim\frac{f'}{g'}$, aleshores $\lim\frac fg=\lim\frac{f'}{g'}$.`),
  hist: R`Newton (les «fluxions», cap al 1666) i Leibniz (publicat el 1684) van inventar el càlcul diferencial de manera independent, i la disputa sobre qui ho havia fet primer va ser molt agra. La notació $\frac{dy}{dx}$ és de Leibniz; $f'(x)$, de Lagrange (1797).`,
  conn: R`La derivada és un <b>límit</b> (capítol 1), i permet calcular-ne d'altres (L'Hôpital). Derivar és el procés <b>invers d'integrar</b>: ho diu el [[teorema fonamental del càlcul]] (capítol 3). Els residus del capítol 4 també es calculen amb derivades.`,
  quiz: [
    { q: R`Si $f$ és contínua a $a$, aleshores…`, o: [R`pot no ser derivable a $a$`, R`és derivable a $a$`, R`$f'(a)=0$`, R`no té recta tangent a $a$`], w: R`Contínua no implica derivable: $|x|$ a $0$ n'és el contraexemple.` },
    { q: R`$\left(e^{3x}\right)'=$`, o: [R`$3e^{3x}$`, R`$e^{3x}$`, R`$3xe^{3x-1}$`, R`$\frac{e^{3x}}{3}$`], w: R`Regla de la cadena: la derivada de l'exponent és $3$.` },
    { q: R`Pendent de la secant de $f(x)=x^2$ entre $x=1$ i $x=3$:`, o: [R`$4$`, R`$2$`, R`$6$`, R`$8$`], w: R`$\frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}=4$. Pel valor mitjà, és $f'(c)$ per a $c=2$.` }] },

int: { n: 3, title: 'Integrals', lead: R`Desfer derivades i calcular àrees: dues cares de la mateixa idea.`,
  intro: R`<p>Dues idees que semblen molt diferents: (1) la <b>primitiva</b>, desfer una derivada; (2) l'<b>àrea</b> sota una corba. El teorema fonamental del càlcul diu que són la mateixa cosa.</p>`
  + def('Primitiva i integral indefinida', R`$F$ és una [[primitiva]] de $f$ si $F'=f$. Si $F$ ho és, totes les primitives són $F+C$, i s'escriu $\int f(x)\,dx=F(x)+C$.`)
  + deep('per què només difereixen en una constant', R`<p>Si $F'=G'$ en un interval, $(F-G)'=0$ i, pel [[teorema del valor mitjà]], $F-G$ és constant. Compte: només dins d'un interval. Per exemple, $\ln|x|$ pot portar constants diferents a $x<0$ i a $x>0$.</p>`)
  + def('Integral definida (Riemann)', R`Dividim $[a,b]$ en trossos d'amplada $\Delta x$ i sumem rectangles: $\sum f(x_i^*)\,\Delta x$. La integral és el límit d'aquestes [[sumes de Riemann]] quan $\Delta x\to0$: $$\int_a^bf(x)\,dx=\lim_{\Delta x\to0}\sum f(x_i^*)\,\Delta x.$$ És una <b>àrea amb signe</b>: compta en negatiu el que queda per sota de l'eix.`)
  + deep('sumes superiors i inferiors', R`<p>Per a cada partició, la suma inferior fa servir el mínim de $f$ a cada tros i la superior, el màxim. $f$ és integrable si totes dues tendeixen al mateix valor. Són integrables les funcions contínues, les monòtones i les fitades amb un nombre finit de discontinuïtats de salt.</p>`)
  + R`<p><b>Propietats.</b> Linealitat; [[additivitat]] $\int_a^b+\int_b^c=\int_a^c$; $\int_a^af=0$; $\int_b^af=-\int_a^bf$; si $f\le g$, $\int f\le\int g$; i $\left|\int f\right|\le\int|f|$.</p>`
  + thm('Valor mitjà integral', R`Si $f$ és contínua a $[a,b]$, hi ha un $c$ amb $\int_a^bf=f(c)\,(b-a)$: l'àrea és la d'un rectangle d'alçada $f(c)$.`)
  + thm('Teorema fonamental del càlcul', R`Si $f$ és contínua, $G(x)=\int_a^xf(t)\,dt$ és derivable i $G'(x)=f(x)$. Conseqüència, la [[regla de Barrow]]: $$\int_a^bf(x)\,dx=F(b)-F(a)$$ per a qualsevol primitiva $F$.`)
  + deep('demostració del TFC', R`<p>$\frac{G(x+h)-G(x)}{h}=\frac1h\int_x^{x+h}f(t)\,dt=f(c_h)$ per a algun $c_h$ entre $x$ i $x+h$ (valor mitjà integral). Quan $h\to0$, $c_h\to x$ i, per continuïtat, $f(c_h)\to f(x)$.</p><p>Barrow: $G$ i $F$ són primitives de $f$, i per tant $G=F+C$. Com que $G(a)=0$, $C=-F(a)$ i $G(b)=F(b)-F(a)$.</p>`)
  + R`<h4>Integrals impròpies</h4><p>Quan l'interval és infinit o l'integrand no és fitat, la integral es defineix com un límit: $\int_1^\infty f=\lim_{R\to\infty}\int_1^Rf$. Si el límit és finit, la integral és convergent. Exemple clau: $\int_1^\infty\frac{dx}{x^p}$ convergeix si i només si $p>1$.</p>`,
  hist: R`Arquimedes (s. III aC) ja calculava àrees i volums «per exhaustió», omplint figures amb polígons. Newton i Leibniz van descobrir que les àrees es calculen amb primitives. El símbol ∫ és de Leibniz: una S allargada de <i>summa</i>. Riemann (1854) en va donar la definició rigorosa.`,
  conn: R`Integrar desfà derivar (capítol 2). La integral definida i les impròpies són <b>límits</b> (capítol 1). Moltes integrals reals sense primitiva elemental es calculen amb <b>variable complexa</b> (capítol 4).`,
  quiz: [
    { q: R`Si $F'(x)=f(x)$, quina d'aquestes també és una primitiva de $f$?`, o: [R`$F(x)+7$`, R`$7F(x)$`, R`$F(x+7)$`, R`$F'(x)$`], w: R`Les primitives només difereixen en una constant additiva.` },
    { q: R`$\int_{-1}^{1}x^3\,dx=$`, o: [R`$0$`, R`$\frac12$`, R`$\frac14$`, R`$2$`], w: R`$x^3$ és senar: l'àrea negativa de l'esquerra compensa la positiva de la dreta.` },
    { q: R`$\frac{d}{dx}\int_0^xe^{t^2}\,dt=$`, o: [R`$e^{x^2}$`, R`$2xe^{x^2}$`, R`$e^{x^2}-1$`, R`no es pot calcular`], w: R`Pel TFC, no cal conèixer cap primitiva: la derivada és l'integrand avaluat a $x$.` }] },

cx: { n: 4, title: 'Integrals complexes', lead: R`Passar al pla complex per calcular integrals reals impossibles.`,
  intro: R`<p>Moltes integrals reals no tenen primitiva elemental, però es poden calcular passant al pla complex i fent servir els residus. Aquest capítol recull les eines; cada tipus d'exercici n'és una aplicació.</p>
<h4>Nombres complexos</h4><p>$z=x+iy$, amb $i^2=-1$. Conjugat: $\bar z=x-iy$, i $z\bar z=|z|^2$. En [[forma polar]], $z=re^{i\theta}$, amb [[mòdul]] $r=|z|$ i [[argument]] $\theta$, gràcies a la [[fórmula d'Euler]]. <b>Multiplicar</b> és multiplicar mòduls i sumar arguments (mou els controls de la figura). D'aquí surten la fórmula de De Moivre, $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$, i les $n$ arrels $n$-èsimes de qualsevol $w\neq0$, repartides en un polígon regular.</p>`
  + def('Funció holomorfa', R`$f$ és [[holomorfa]] en un obert si hi és derivable en sentit complex: $f'(z_0)=\lim_{h\to0}\frac{f(z_0+h)-f(z_0)}{h}$, on ara $h$ és complex i el límit ha de ser el mateix <i>vingui d'on vingui</i> $h$. Ho són els polinomis, $e^z$, $\sin z$, $\cos z$ i els quocients fora dels zeros del denominador.`)
  + deep('equacions de Cauchy–Riemann', R`<p>Si $f=u+iv$ és holomorfa, en fer $h$ real i $h$ imaginari ha de sortir el mateix: $$u_x=v_y,\qquad u_y=-v_x.$$ Exemple: $\bar z=x-iy$ té $u_x=1$ i $v_y=-1$; per tant <b>no</b> és holomorfa. Conseqüència sorprenent: una funció holomorfa és infinitament derivable i és la suma de la seva sèrie de Taylor. En el cas real, això és fals.</p>`)
  + def('Integral de contorn', R`Si $\gamma$ és $z(t)$, $t\in[a,b]$: $\int_\gamma f(z)\,dz=\int_a^bf(z(t))\,z'(t)\,dt$ ([[integral de contorn]]). Fita útil, l'[[estimació ML]]: $\left|\int_\gamma f\right|\le L(\gamma)\max_\gamma|f|$.`)
  + thm('Teorema de Cauchy', R`Si $f$ és holomorfa dins i sobre un camí tancat $\gamma$ (en una regió sense forats), $\oint_\gamma f(z)\,dz=0$. Per tant, el camí es pot deformar lliurement mentre no travessi cap singularitat.`)
  + thm('Fórmula integral de Cauchy', R`En les mateixes condicions, per a $z_0$ de dins: $$f(z_0)=\frac{1}{2\pi i}\oint_\gamma\frac{f(z)}{z-z_0}\,dz.$$ Els valors de dins queden determinats pels de la vora.`)
  + deep('sèries de Laurent i residus', R`<p>A prop d'una singularitat aïllada $z_0$, $f$ s'escriu com a sèrie amb potències negatives: $$f(z)=\sum_{n=-\infty}^{\infty}c_n(z-z_0)^n.$$ En integrar una volta, $\oint(z-z_0)^n\,dz$ val $2\pi i$ si $n=-1$ i $0$ altrament. Només sobreviu $c_{-1}$, i aquest és el <b>[[residu]]</b>.</p><p><b>Tipus de singularitat.</b> Evitable (cap potència negativa, com $\frac{\sin z}{z}$); [[pol]] d'ordre $m$ (fins a $(z-z_0)^{-m}$); i essencial (infinites potències negatives, com $e^{1/z}$).</p>`)
  + thm('Teorema dels residus', R`$\oint_\gamma f(z)\,dz=2\pi i\sum\operatorname{Res}(f,z_k)$, sumant els pols de dins de $\gamma$ recorregut en sentit antihorari. Amb l'estimació ML i el [[lema de Jordan]] es demostra que els trossos «auxiliars» del contorn s'anul·len.`),
  hist: R`Cardano i Bombelli (s. XVI) van fer servir arrels de nombres negatius per resoldre equacions cúbiques, sense creure-hi gaire. Euler (s. XVIII) va trobar $e^{i\theta}=\cos\theta+i\sin\theta$, i Gauss en va popularitzar la representació al pla. Cauchy (1814–1825) va crear la integració complexa i el càlcul de residus.`,
  conn: R`Les integrals d'aquest capítol són <b>integrals impròpies reals</b> (capítol 3) que es calculen sumant <b>residus</b>, i els residus es calculen amb <b>límits</b> (capítol 1) i <b>derivades</b> (capítol 2).`,
  quiz: [
    { q: R`$|1+i|$ i $\arg(1+i)$ valen:`, o: [R`$\sqrt2$ i $\frac\pi4$`, R`$2$ i $\frac\pi4$`, R`$\sqrt2$ i $\frac\pi2$`, R`$1$ i $\frac\pi4$`], w: R`$|1+i|=\sqrt{1^2+1^2}=\sqrt2$, i el punt $(1,1)$ forma un angle de $45^\circ=\frac\pi4$.` },
    { q: R`$\oint_{|z|=1}\frac{dz}{z}=$`, o: [R`$2\pi i$`, R`$0$`, R`$2\pi$`, R`$\pi i$`], w: R`Amb $z=e^{it}$: $\int_0^{2\pi}\frac{ie^{it}}{e^{it}}\,dt=2\pi i$. El residu de $\frac1z$ a $0$ és $1$.` },
    { q: R`$\oint_{|z|=1}\frac{dz}{z-3}=$`, o: [R`$0$`, R`$2\pi i$`, R`$6\pi i$`, R`$-2\pi i$`], w: R`L'únic pol, $z=3$, és fora del disc: la funció és holomorfa a dins i, pel teorema de Cauchy, la integral és $0$.` }] }
};

G.ERR = {
  'l-subst': [R`Confondre $f(a)$ amb el límit: substituir només és vàlid si $f$ és contínua a $a$.`, R`Oblidar parèntesis amb negatius: $(-2)^2=4$, però $-2^2=-4$.`, R`Donar $\frac00$ com a resultat: és una indeterminació, no un valor.`],
  'l-inf': [R`Dividir pel terme de grau més alt només al numerador: s'ha de fer a tot arreu.`, R`Concloure que $\frac\infty\infty=1$.`, R`Amb arrels i $x\to-\infty$, oblidar que $\sqrt{x^2}=|x|=-x$.`],
  'l-fact': [R`Tatxar termes de sumes abans de factoritzar: només es poden simplificar factors.`, R`A Ruffini, oblidar el $0$ dels graus que falten.`, R`Després de simplificar, no tornar a substituir.`],
  'l-conj': [R`Multiplicar només el numerador pel conjugat: cal multiplicar i dividir.`, R`$(\sqrt A-B)(\sqrt A+B)=A-B^2$, no $A-B$.`, R`No fer servir el conjugat en $\infty-\infty$ amb arrels.`],
  'l-k0': [R`Dir que el límit és $\infty$ sense estudiar el signe de cada costat.`, R`Equivocar el signe del denominador: si $x\to2^-$, $x-2<0$.`, R`Confondre $\frac k0$ (límit infinit) amb $\frac00$ (indeterminació).`],
  'l-tros': [R`Fer servir el tros equivocat: per l'esquerra, el de $x<a$; per la dreta, el de $x\ge a$.`, R`Dir que el límit és $f(a)$: el valor al punt no decideix el límit.`, R`Oblidar que, si els laterals són diferents, el límit no existeix.`],
  'l-trig': [R`Substituir equivalents dins d'una suma: $\sin x-x\sim x-x=0$ és fals.`, R`Treballar en graus: les equivalències només valen en radians.`, R`Oblidar el factor: $\sin3x\sim3x$, no $x$.`],
  'l-e': [R`Dir que $1^\infty=1$.`, R`Equivocar la fórmula: és $e^{\lim g\,(f-1)}$, multiplicant per l'exponent.`, R`Aplicar-la quan la base no tendeix a $1$.`],
  'l-lhop': [R`Aplicar-la sense comprovar que és $\frac00$ o $\frac\infty\infty$.`, R`Derivar el quocient amb la regla del quocient, en lloc de derivar numerador i denominador per separat.`, R`Aplicar-la a $0\cdot\infty$ o $\infty-\infty$ sense reescriure-ho abans com a quocient.`],
  'd-pot': [R`$(\sqrt x)'$: escriu $x^{1/2}$ i baixa l'exponent: $\frac{1}{2\sqrt x}$.`, R`$\left(\frac1{x^2}\right)'=-2x^{-3}$, no $\frac{1}{2x}$.`, R`Derivar una constant com si fos $x$: la derivada d'una constant és $0$.`],
  'd-prod': [R`$(uv)'=u'v'$ és fals.`, R`Oblidar un dels dos termes de $u'v+uv'$.`, R`Desenvolupar el producte quan és més llarg que aplicar la regla.`],
  'd-quot': [R`Invertir l'ordre del numerador: és $u'v-uv'$.`, R`Oblidar elevar al quadrat el denominador.`, R`Amb numerador constant és més ràpid: $\left(\frac kv\right)'=-\frac{kv'}{v^2}$.`],
  'd-cad': [R`Oblidar multiplicar per la derivada de dins.`, R`Derivar també l'interior dins de la funció de fora: $(\sin x^2)'\neq\cos(2x)$.`, R`En composicions de tres funcions, oblidar alguna capa.`],
  'd-trig': [R`Equivocar el signe: $(\cos x)'=-\sin x$.`, R`$(\tan x)'=\frac1{\cos^2x}$, no $\frac1{\cos x}$.`, R`$\sin^2x=(\sin x)^2$: cal la regla de la cadena.`],
  'd-explog': [R`$(a^x)'=xa^{x-1}$ és fals: és $a^x\ln a$.`, R`$(\ln u)'=\frac{u'}{u}$: no oblidis $u'$.`, R`$(e^u)'=e^u\,u'$: no oblidis $u'$.`],
  'd-logd': [R`Aplicar la regla de la potència a $x^x$ ($x\cdot x^{x-1}$ és fals).`, R`Oblidar multiplicar per $y$ al final.`, R`Prendre logaritmes d'una expressió que pot ser negativa sense valor absolut.`],
  'i-imm': [R`Oblidar la $+C$.`, R`$\int\frac{dx}x=\ln|x|+C$, amb valor absolut.`, R`Aplicar $\frac{x^{n+1}}{n+1}$ amb $n=-1$.`],
  'i-lin': [R`Oblidar dividir per $a$: $\int e^{3x}\,dx=\frac13e^{3x}+C$.`, R`Multiplicar per $a$ en lloc de dividir.`, R`Aplicar-ho quan l'interior no és lineal (llavors cal un canvi de variable).`],
  'i-sub': [R`No canviar $dx$ per $du$.`, R`Deixar barrejades $x$ i $u$ a la integral.`, R`En una integral definida, oblidar canviar els límits (o desfer el canvi).`],
  'i-parts': [R`Triar malament $u$: segueix ALPES.`, R`Equivocar el signe: $uv-\int v\,du$.`, R`Quan torna a sortir la integral original, no aïllar-la.`],
  'i-rac': [R`No dividir abans quan $\operatorname{gr}P\ge\operatorname{gr}Q$.`, R`Errors en les constants $A$, $B$: comprova-les substituint un valor.`, R`Amb arrels dobles cal $\frac{A}{x-a}+\frac{B}{(x-a)^2}$.`],
  'i-rac2': [R`Fer fraccions simples amb un factor sense arrels reals com si en tingués.`, R`Al factor quadràtic irreductible, posar només $\frac{B}{x^2+k^2}$: cal $\frac{Bx+C}{x^2+k^2}$.`, R`Equivocar el factor de l'$\arctan$: $\int\frac{dx}{x^2+k^2}=\frac1k\arctan\frac xk$.`],
  'i-def': [R`Restar a l'inrevés: és $F(b)-F(a)$.`, R`Confondre integral i àrea quan hi ha trossos negatius.`, R`Fer un canvi de variable sense canviar els límits.`],
  'i-tfc': [R`Oblidar la cadena quan el límit superior és $g(x)$: $f(g(x))\,g'(x)$.`, R`Si el límit variable és l'inferior, la derivada canvia de signe.`, R`Intentar calcular la primitiva quan no cal.`],
  'c-circ': [R`Oblidar el factor $\frac{1}{iz}$ de $d\theta$.`, R`Comptar pols de fora del disc unitat.`, R`Equivocar $\sin\theta=\frac1{2i}\left(z-\frac1z\right)$: és $2i$, no $2$.`],
  'c-semi': [R`Comptar també els pols del semipla inferior.`, R`Fer-lo servir quan $\operatorname{gr}Q<\operatorname{gr}P+2$: l'arc no s'anul·la.`, R`Donar un resultat imaginari: és senyal d'error.`],
  'c-jordan': [R`Integrar $\cos kz$ en lloc de $e^{ikz}$.`, R`Agafar la part equivocada: la real per al cosinus i la imaginària per al sinus.`, R`Si l'exponent és $e^{-ikz}$, cal tancar per baix.`],
  'c-indent': [R`Comptar el pol de l'eix sencer ($2\pi i$) en lloc de la meitat.`, R`Equivocar el signe del semicercle petit.`, R`Oblidar que el resultat és un valor principal.`],
  'c-sector': [R`Agafar un angle diferent de $\frac{2\pi}{n}$.`, R`Oblidar el factor $e^{2\pi i/n}$ del radi de tornada.`, R`Comptar pols que no són dins del sector.`],
  'c-key': [R`Escriure els pols amb argument fora de $[0,2\pi)$: amb $-1=e^{-i\pi}$ surt un resultat equivocat.`, R`Oblidar el factor $1-e^{2\pi i\alpha}$.`, R`Fer-lo servir amb $\alpha$ fora de $(0,1)$: els cercles no s'anul·len.`],
  'c-rect': [R`Triar una alçada que no reprodueix l'integrand.`, R`Oblidar pols de dins del rectangle o comptar-ne de fora.`, R`No comprovar que els costats verticals s'anul·len.`],
  'c-fresnel': [R`Fer servir un sector d'angle $\frac\pi2$ en lloc de $\frac\pi4$.`, R`Oblidar el factor $e^{i\pi/4}$.`, R`Confondre $\int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}2$ amb $\sqrt\pi$.`]
};

G.QZ = {
  'l-subst': [{ q: R`$\lim_{x\to-1}(x^2+3x)=$`, o: [R`$-2$`, R`$4$`, R`$-4$`, R`$2$`], w: R`$(-1)^2+3(-1)=1-3=-2$.` },
    { q: R`Quan es pot calcular un límit substituint directament?`, o: [R`Quan la funció és contínua al punt`, R`Sempre`, R`Només amb polinomis`, R`Mai si hi ha fraccions`], w: R`Substituir és exactament la definició de continuïtat.` }],
  'l-inf': [{ q: R`$\lim_{x\to\infty}\frac{3x^2+1}{5x^2-x}=$`, o: [R`$\frac35$`, R`$0$`, R`$\infty$`, R`$3$`], w: R`Mateix grau: quocient dels coeficients principals.` },
    { q: R`Si $\operatorname{gr}P<\operatorname{gr}Q$, $\lim_{x\to\infty}\frac PQ=$`, o: [R`$0$`, R`$\infty$`, R`el quocient dels coeficients`, R`$1$`], w: R`El denominador creix més de pressa.` }],
  'l-fact': [{ q: R`$\lim_{x\to2}\frac{x^2-4}{x-2}=$`, o: [R`$4$`, R`$0$`, R`$2$`, R`no existeix`], w: R`$\frac{(x-2)(x+2)}{x-2}=x+2\to4$.` },
    { q: R`Si $P(a)=0$, aleshores…`, o: [R`$x-a$ divideix $P$`, R`$x+a$ divideix $P$`, R`$P$ és constant`, R`$a$ és una arrel doble`], w: R`És el teorema del factor.` }],
  'l-conj': [{ q: R`El conjugat de $\sqrt{x+1}-2$ és:`, o: [R`$\sqrt{x+1}+2$`, R`$\sqrt{x-1}-2$`, R`$-\sqrt{x+1}-2$`, R`$2-\sqrt{x+1}$`], w: R`Es canvia el signe entre els dos termes.` },
    { q: R`$\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}=$`, o: [R`$\frac12$`, R`$0$`, R`$1$`, R`$2$`], w: R`Amb el conjugat queda $\frac{1}{\sqrt{1+x}+1}\to\frac12$.` }],
  'l-k0': [{ q: R`$\lim_{x\to1^+}\frac{3}{x-1}=$`, o: [R`$+\infty$`, R`$-\infty$`, R`$0$`, R`$3$`], w: R`Si $x>1$, el denominador és positiu i petit.` },
    { q: R`$\lim_{x\to1}\frac{3}{x-1}$:`, o: [R`no existeix (els laterals són $\pm\infty$)`, R`$+\infty$`, R`$0$`, R`$3$`], w: R`Per l'esquerra dona $-\infty$ i per la dreta, $+\infty$.` }],
  'l-tros': [{ q: R`Si $f(x)=x+1$ per a $x<2$ i $f(x)=5-x$ per a $x\ge2$, $\lim_{x\to2}f(x)=$`, o: [R`$3$`, R`no existeix`, R`$2$`, R`$5$`], w: R`Per l'esquerra $2+1=3$ i per la dreta $5-2=3$: coincideixen.` },
    { q: R`Si els límits laterals en $a$ són $1$ i $4$, el límit en $a$…`, o: [R`no existeix`, R`val $\frac52$`, R`val $f(a)$`, R`val $4$`], w: R`Els laterals han de coincidir perquè el límit existeixi.` }],
  'l-trig': [{ q: R`$\lim_{x\to0}\frac{\sin5x}{2x}=$`, o: [R`$\frac52$`, R`$1$`, R`$5$`, R`$0$`], w: R`$\sin5x\sim5x$, i per tant $\frac{5x}{2x}=\frac52$.` },
    { q: R`Quan $x\to0$, $1-\cos x\sim$`, o: [R`$\frac{x^2}{2}$`, R`$x$`, R`$x^2$`, R`$0$`], w: R`És un infinitèsim d'ordre 2.` }],
  'l-e': [{ q: R`$\lim_{x\to\infty}\left(1+\frac3x\right)^x=$`, o: [R`$e^3$`, R`$1$`, R`$e$`, R`$\infty$`], w: R`$e^{\lim x\cdot\frac3x}=e^3$.` },
    { q: R`$\lim_{x\to\infty}\left(1+\frac1x\right)^{2x}=$`, o: [R`$e^2$`, R`$e$`, R`$2e$`, R`$1$`], w: R`$e^{\lim 2x\cdot\frac1x}=e^2$.` }],
  'l-lhop': [{ q: R`$\lim_{x\to0}\frac{e^x-1-x}{x^2}=$`, o: [R`$\frac12$`, R`$1$`, R`$0$`, R`$\infty$`], w: R`Dues vegades L'Hôpital: $\frac{e^x-1}{2x}\to\frac{e^x}{2}\to\frac12$.` },
    { q: R`A quin d'aquests límits es pot aplicar L'Hôpital directament?`, o: [R`$\frac{\ln x}{x}$ quan $x\to\infty$`, R`$\frac{x+1}{x}$ quan $x\to0$`, R`$\frac{\sin x}{x+1}$ quan $x\to0$`, R`a qualsevol quocient`], w: R`Només a les formes $\frac00$ o $\frac\infty\infty$.` }],
  'd-pot': [{ q: R`$(x^5-3x^2+7)'=$`, o: [R`$5x^4-6x$`, R`$5x^4-6x+7$`, R`$x^4-3x$`, R`$5x^4-3x$`], w: R`Terme a terme; la constant desapareix.` },
    { q: R`$\left(\frac1{x^3}\right)'=$`, o: [R`$-\frac3{x^4}$`, R`$\frac1{3x^2}$`, R`$-\frac1{3x^4}$`, R`$\frac3{x^4}$`], w: R`$(x^{-3})'=-3x^{-4}$.` }],
  'd-prod': [{ q: R`$(x^2\sin x)'=$`, o: [R`$2x\sin x+x^2\cos x$`, R`$2x\cos x$`, R`$2x\sin x$`, R`$x^2\cos x$`], w: R`$u'v+uv'$.` },
    { q: R`$(xe^x)'=$`, o: [R`$(x+1)e^x$`, R`$e^x$`, R`$xe^x$`, R`$xe^{x-1}$`], w: R`$1\cdot e^x+x\cdot e^x$.` }],
  'd-quot': [{ q: R`$\left(\frac{x}{x+1}\right)'=$`, o: [R`$\frac1{(x+1)^2}$`, R`$\frac{-1}{(x+1)^2}$`, R`$1$`, R`$\frac{2x+1}{(x+1)^2}$`], w: R`$\frac{(x+1)-x}{(x+1)^2}$.` },
    { q: R`A la regla del quocient, el denominador és:`, o: [R`$v^2$`, R`$v$`, R`$u^2$`, R`$uv$`], w: R`$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$.` }],
  'd-cad': [{ q: R`$\left(\sin(x^2)\right)'=$`, o: [R`$2x\cos(x^2)$`, R`$\cos(2x)$`, R`$\cos(x^2)$`, R`$2x\cos(2x)$`], w: R`Derivada de fora (sense tocar l'interior) per derivada de dins.` },
    { q: R`$\left((3x+1)^4\right)'=$`, o: [R`$12(3x+1)^3$`, R`$4(3x+1)^3$`, R`$4x(3x+1)^3$`, R`$12x^3$`], w: R`$4(3x+1)^3\cdot3$.` }],
  'd-trig': [{ q: R`$(\cos2x)'=$`, o: [R`$-2\sin2x$`, R`$2\sin2x$`, R`$-\sin2x$`, R`$-2\cos2x$`], w: R`Signe menys del cosinus i factor $2$ de la cadena.` },
    { q: R`$(\sin^2x)'=$`, o: [R`$2\sin x\cos x$`, R`$\cos^2x$`, R`$2\cos x$`, R`$2\sin x$`], w: R`$2\sin x\cdot(\sin x)'$, que també és $\sin2x$.` }],
  'd-explog': [{ q: R`$(2^x)'=$`, o: [R`$2^x\ln2$`, R`$x2^{x-1}$`, R`$2^x$`, R`$\frac{2^x}{\ln2}$`], w: R`$(a^x)'=a^x\ln a$.` },
    { q: R`$\left(\ln(x^2+1)\right)'=$`, o: [R`$\frac{2x}{x^2+1}$`, R`$\frac1{x^2+1}$`, R`$\frac1{2x}$`, R`$2x\ln(x^2+1)$`], w: R`$\frac{u'}{u}$.` }],
  'd-logd': [{ q: R`$(x^x)'=$`, o: [R`$x^x(\ln x+1)$`, R`$x\cdot x^{x-1}$`, R`$x^x\ln x$`, R`$x^x$`], w: R`$\ln y=x\ln x$, i per tant $\frac{y'}y=\ln x+1$.` },
    { q: R`Quan és especialment útil la derivació logarítmica?`, o: [R`Quan la base i l'exponent depenen de $x$`, R`Sempre, amb polinomis`, R`Només per derivar $\ln x$`, R`Només a $x=0$`], w: R`Per a $f^g$ amb $f$ i $g$ variables, i per a productes i quocients llargs.` }],
  'i-imm': [{ q: R`$\int x^3\,dx=$`, o: [R`$\frac{x^4}4+C$`, R`$3x^2+C$`, R`$x^4+C$`, R`$\frac{x^3}3+C$`], w: R`$\frac{x^{n+1}}{n+1}$.` },
    { q: R`$\int\cos x\,dx=$`, o: [R`$\sin x+C$`, R`$-\sin x+C$`, R`$\cos x+C$`, R`$-\cos x+C$`], w: R`$(\sin x)'=\cos x$.` }],
  'i-lin': [{ q: R`$\int\cos2x\,dx=$`, o: [R`$\frac12\sin2x+C$`, R`$2\sin2x+C$`, R`$\sin2x+C$`, R`$-\frac12\sin2x+C$`], w: R`Es divideix pel coeficient de $x$.` },
    { q: R`$\int\frac{dx}{3x+1}=$`, o: [R`$\frac13\ln|3x+1|+C$`, R`$\ln|3x+1|+C$`, R`$3\ln|3x+1|+C$`, R`$\frac{1}{(3x+1)^2}+C$`], w: R`$\frac1a\ln|ax+b|$.` }],
  'i-sub': [{ q: R`Per a $\int2x\cos(x^2)\,dx$, el canvi adequat és:`, o: [R`$u=x^2$`, R`$u=\cos x$`, R`$u=2x$`, R`$u=\cos(x^2)$`], w: R`$du=2x\,dx$ ja hi és.` },
    { q: R`$\int\frac{2x}{x^2+1}\,dx=$`, o: [R`$\ln(x^2+1)+C$`, R`$\arctan x+C$`, R`$\frac1{x^2+1}+C$`, R`$2\ln x+C$`], w: R`El numerador és la derivada del denominador.` }],
  'i-parts': [{ q: R`A $\int xe^x\,dx$, triem $u=$`, o: [R`$x$`, R`$e^x$`, R`$xe^x$`, R`$1$`], w: R`ALPES: la potència abans que l'exponencial; en derivar-la, desapareix.` },
    { q: R`$\int\ln x\,dx=$`, o: [R`$x\ln x-x+C$`, R`$\frac1x+C$`, R`$x\ln x+C$`, R`$\frac{\ln^2x}2+C$`], w: R`Per parts amb $u=\ln x$ i $dv=dx$.` }],
  'i-rac': [{ q: R`$\frac{1}{(x-1)(x+1)}=$`, o: [R`$\frac{1/2}{x-1}-\frac{1/2}{x+1}$`, R`$\frac1{x-1}+\frac1{x+1}$`, R`$\frac1{x-1}-\frac1{x+1}$`, R`$\frac{1/2}{x-1}+\frac{1/2}{x+1}$`], w: R`$A=\frac12$ (fent $x=1$) i $B=-\frac12$ (fent $x=-1$).` },
    { q: R`$\int\frac{dx}{x^2+1}=$`, o: [R`$\arctan x+C$`, R`$\ln(x^2+1)+C$`, R`$\frac1{2x}\ln(x^2+1)+C$`, R`$-\frac1x+C$`], w: R`$(\arctan x)'=\frac1{1+x^2}$.` }],
  'i-rac2': [{ q: R`$\int\frac{dx}{x^2+4}=$`, o: [R`$\frac12\arctan\frac x2+C$`, R`$\arctan\frac x2+C$`, R`$2\arctan\frac x2+C$`, R`$\ln(x^2+4)+C$`], w: R`$\frac1k\arctan\frac xk$ amb $k=2$.` },
    { q: R`Per a $\frac{1}{x(x^2+1)}$, la descomposició correcta és:`, o: [R`$\frac Ax+\frac{Bx+C}{x^2+1}$`, R`$\frac Ax+\frac B{x^2+1}$`, R`$\frac Ax+\frac B{x+1}+\frac C{x-1}$`, R`$\frac{Ax+B}{x}+\frac{C}{x^2+1}$`], w: R`Un factor quadràtic irreductible porta un numerador de grau 1.` }],
  'i-def': [{ q: R`$\int_0^2x\,dx=$`, o: [R`$2$`, R`$4$`, R`$1$`, R`$0$`], w: R`$\left[\frac{x^2}2\right]_0^2=2$.` },
    { q: R`$\int_0^\pi\sin x\,dx=$`, o: [R`$2$`, R`$0$`, R`$1$`, R`$-2$`], w: R`$[-\cos x]_0^\pi=1+1=2$.` }],
  'i-tfc': [{ q: R`$\frac{d}{dx}\int_1^{x^2}\frac{dt}{t}=$`, o: [R`$\frac2x$`, R`$\frac1{x^2}$`, R`$2x$`, R`$\ln x^2$`], w: R`$f(x^2)\cdot2x=\frac{2x}{x^2}=\frac2x$.` },
    { q: R`$\frac{d}{dx}\int_x^5\cos t\,dt=$`, o: [R`$-\cos x$`, R`$\cos x$`, R`$\sin5-\sin x$`, R`$0$`], w: R`El límit variable és l'inferior: canvia el signe.` }],
  'c-circ': [{ q: R`Amb $z=e^{i\theta}$, $d\theta=$`, o: [R`$\frac{dz}{iz}$`, R`$iz\,dz$`, R`$\frac{dz}z$`, R`$dz$`], w: R`$dz=ie^{i\theta}d\theta=iz\,d\theta$.` },
    { q: R`Quins pols compten?`, o: [R`Els de $|z|<1$`, R`Tots`, R`Els de $|z|>1$`, R`Només els reals`], w: R`Els que queden dins de la circumferència unitat.` }],
  'c-semi': [{ q: R`$\int_{-\infty}^\infty\frac{dx}{x^2+1}=$`, o: [R`$\pi$`, R`$2\pi$`, R`$\frac\pi2$`, R`$2\pi i$`], w: R`$2\pi i\cdot\frac1{2i}=\pi$.` },
    { q: R`Per a $\frac1{x^2+4}$, el pol que compta és:`, o: [R`$2i$`, R`$-2i$`, R`$2$`, R`tots dos, $\pm2i$`], w: R`Només el del semipla superior.` }],
  'c-jordan': [{ q: R`Per a $\int_{-\infty}^\infty\frac{\cos2x}{x^2+1}\,dx$ s'integra:`, o: [R`$\frac{e^{2iz}}{z^2+1}$ tancant per dalt`, R`$\frac{\cos2z}{z^2+1}$`, R`$\frac{e^{-2iz}}{z^2+1}$ tancant per dalt`, R`$\frac{\sin2z}{z^2+1}$`], w: R`$e^{2iz}$ és fitada al semipla superior; al final se'n pren la part real.` },
    { q: R`Per a $k>0$, al semipla superior $|e^{ikz}|$ és:`, o: [R`$\le1$`, R`$\ge1$`, R`$=1$`, R`il·limitat`], w: R`$|e^{ikz}|=e^{-ky}$ amb $y\ge0$.` }],
  'c-indent': [{ q: R`Un pol simple sobre l'eix real aporta:`, o: [R`$\pi i\operatorname{Res}$`, R`$2\pi i\operatorname{Res}$`, R`$0$`, R`$-2\pi i\operatorname{Res}$`], w: R`Mitja volta: la meitat de $2\pi i\operatorname{Res}$.` },
    { q: R`$\int_{-\infty}^\infty\frac{\sin x}{x}\,dx=$`, o: [R`$\pi$`, R`$2\pi$`, R`$0$`, R`$\frac\pi2$`], w: R`Part imaginària de $\operatorname{VP}\int\frac{e^{ix}}x=\pi i$.` }],
  'c-sector': [{ q: R`Per a $\int_0^\infty\frac{dx}{x^3+1}$, l'angle del sector és:`, o: [R`$\frac{2\pi}3$`, R`$\frac\pi3$`, R`$\pi$`, R`$\frac\pi2$`], w: R`$\frac{2\pi}n$ amb $n=3$.` },
    { q: R`Sobre el radi de tornada del sector, $z^n=$`, o: [R`$r^n$`, R`$-r^n$`, R`$ir^n$`, R`$r$`], w: R`$(re^{2\pi i/n})^n=r^ne^{2\pi i}=r^n$.` }],
  'c-key': [{ q: R`Amb el tall a $[0,\infty)$ i $0\le\arg z<2\pi$, $-1=$`, o: [R`$e^{i\pi}$`, R`$e^{-i\pi}$`, R`$e^{2\pi i}$`, R`$e^0$`], w: R`L'argument ha de ser dins de $[0,2\pi)$.` },
    { q: R`$\int_0^\infty\frac{dx}{\sqrt x\,(1+x)}=$`, o: [R`$\pi$`, R`$\frac\pi2$`, R`$2\pi$`, R`$1$`], w: R`$\frac{\pi}{\sin\pi\alpha}$ amb $\alpha=\frac12$.` }],
  'c-rect': [{ q: R`$e^{z+2\pi i}=$`, o: [R`$e^z$`, R`$-e^z$`, R`$e^ze^{2\pi}$`, R`$ie^z$`], w: R`$e^{2\pi i}=1$: l'exponencial té període $2\pi i$.` },
    { q: R`Si l'integrand és una funció entera, la integral sobre el rectangle tancat val:`, o: [R`$0$`, R`$2\pi i$`, R`depèn de l'alçada`, R`$\pi i$`], w: R`Teorema de Cauchy: no hi ha pols.` }],
  'c-fresnel': [{ q: R`$\int_0^\infty\cos(x^2)\,dx=$`, o: [R`$\frac{\sqrt{2\pi}}4$`, R`$\frac{\sqrt\pi}2$`, R`$\sqrt\pi$`, R`$\frac\pi4$`], w: R`Part real de $e^{i\pi/4}\frac{\sqrt\pi}2$.` },
    { q: R`Amb $z=re^{i\pi/4}$, $iz^2=$`, o: [R`$-r^2$`, R`$r^2$`, R`$ir^2$`, R`$-ir^2$`], w: R`$z^2=ir^2$, i per tant $iz^2=i^2r^2=-r^2$.` }]
};
})(typeof window !== 'undefined' ? window : globalThis);
