/* theory.js — idea i demostració pas a pas per a cada tipus d'exercici */
(function (G) {
'use strict';
const R = String.raw;
G.THEORY = {
/* ---------------- LÍMITS ---------------- */
'l-subst': { idea: R`Si $f$ és [[contínua|<b>contínua</b>]] a $a$, aleshores $\lim_{x\to a}f(x)=f(a)$. Polinomis, racionals (on el denominador no s'anul·la), arrels (amb radicand positiu), exponencials, logaritmes i trigonomètriques són contínues al seu domini.`,
  dem: [R`<b>Continuïtat.</b> $f$ és contínua a $a$ si $\forall\varepsilon>0\ \exists\delta>0$ tal que $|x-a|<\delta\Rightarrow|f(x)-f(a)|<\varepsilon$.`,
    R`<b>Suma.</b> Si $|f-L|<\varepsilon/2$ i $|g-M|<\varepsilon/2$, aleshores $|(f+g)-(L+M)|\le|f-L|+|g-M|<\varepsilon$.`,
    R`<b>Producte.</b> $fg-LM=f\,(g-M)+M\,(f-L)$. Com que $f$ és [[fitada]] a prop de $a$, els dos termes es poden fer tan petits com vulguem.`,
    R`Aplicant suma i producte a partir de $\lim x=a$ i $\lim c=c$, tot polinomi és continu. Amb el quocient (si $M\neq0$), les racionals també.`] },
'l-inf': { idea: R`Amb $\frac{P(x)}{Q(x)}$ i $x\to\pm\infty$, domina el terme de [[grau]] més alt de cada polinomi. Si $\operatorname{gr}P<\operatorname{gr}Q$, el límit és $0$; si són iguals, és el quocient dels [[coeficients principals]]; si $\operatorname{gr}P>\operatorname{gr}Q$, és $\pm\infty$. <br>Amb arrels, $\sqrt{x^2}=|x|$: compte quan $x\to-\infty$.`,
  dem: [R`Divideix numerador i denominador per $x^m$, amb $m=\operatorname{gr}Q$.`, R`Cada terme $\frac{c}{x^k}$ amb $k>0$ tendeix a $0$.`, R`El denominador tendeix al seu coeficient principal $b_m\neq0$, i el numerador a $0$, a $a_m$ o a $\pm\infty$ segons els graus.`] },
'l-fact': { idea: R`Si $P(a)=Q(a)=0$, pel [[teorema del factor|<b>teorema del factor</b>]] tots dos són divisibles per $(x-a)$. Simplifica'l ([[Ruffini]]) i torna a substituir. La simplificació és legítima perquè el límit no mira el valor a $x=a$.`,
  dem: [R`Divisió entera: $P(x)=(x-a)C(x)+P(a)$.`, R`Si $P(a)=0$, aleshores $P(x)=(x-a)C(x)$.`, R`Per a $x\neq a$: $\frac{P(x)}{Q(x)}=\frac{C_1(x)}{C_2(x)}$. Les dues funcions coincideixen a prop de $a$ (excepte a $a$), per tant tenen el mateix límit.`] },
'l-conj': { idea: R`Davant d'una diferència amb arrels, multiplica i divideix pel [[conjugat|<b>conjugat</b>]]: $(\sqrt A-B)(\sqrt A+B)=A-B^2$. Així l'arrel desapareix del factor que fa nosa.`,
  dem: [R`$\sqrt{x+a^2}-a$ tendeix a $0$ igual que $x$, però no sabem a quin ritme.`, R`$\frac{\sqrt{x+a^2}-a}{x}\cdot\frac{\sqrt{x+a^2}+a}{\sqrt{x+a^2}+a}=\frac{x}{x(\sqrt{x+a^2}+a)}$.`, R`Ara es simplifica la $x$ i el límit és $\frac{1}{2a}$. La mateixa idea funciona per a $\infty-\infty$.`] },
'l-k0': { idea: R`Si el numerador tendeix a $k\neq0$ i el denominador a $0$, el quocient es fa gran en valor absolut: hi ha una [[asímptota vertical|<b>asímptota vertical</b>]]. El signe de cada costat ([[límits laterals]]) decideix si el límit és $+\infty$, $-\infty$ o no existeix (laterals diferents).`,
  dem: [R`$\lim_{x\to a}f=L\iff\lim_{x\to a^+}f=L=\lim_{x\to a^-}f$.`, R`Per a $x\to a^+$, $x-a>0$; per a $x\to a^-$, $x-a<0$. Una potència parella de $(x-a)$ és positiva pels dos costats.`, R`Si els laterals són $+\infty$ i $-\infty$, el límit no existeix.`] },
'l-trig': { idea: R`Límit fonamental (amb $x$ en [[radians|<b>radians</b>]]): $$\lim_{x\to0}\frac{\sin x}{x}=1.$$ D'aquí surten les [[infinitèsims equivalents|<b>equivalències</b>]] per a $u\to0$: $\sin u\sim u$, $\tan u\sim u$, $1-\cos u\sim\frac{u^2}{2}$. Només es poden fer servir en productes i quocients. Mou el punt de la figura i mira com es comprimeix el quocient.`,
  dem: [R`Circumferència unitat, $0<x<\frac\pi2$. Triangle $OAP$: àrea $\frac12\sin x$.`, R`Sector circular d'angle $x$: àrea $\frac12x$. Triangle $OAT$ (tangent a $A$): àrea $\frac12\tan x$.`, R`Les tres regions estan incloses les unes en les altres: $\sin x\le x\le\tan x$.`, R`Dividint per $\sin x>0$ i invertint: $\cos x\le\frac{\sin x}{x}\le1$. Pel [[sandvitx|<b>sandvitx</b>]], com que $\cos x\to1$, el límit és $1$. La funció és parella, i per l'esquerra surt el mateix.`, R`Corol·lari: $1-\cos x=2\sin^2\frac x2$, i per tant $\frac{1-\cos x}{x^2}=\frac12\left(\frac{\sin(x/2)}{x/2}\right)^2\to\frac12$.`] },
'l-e': { idea: R`[[indeterminació|Indeterminació]] $1^\infty$: la base tendeix a 1 i l'exponent a infinit. Regla pràctica: $$\lim f^{\,g}=e^{\lim g\,(f-1)}.$$`,
  dem: [R`Convenció: $e$ és la base amb $(e^x)'=e^x$. En particular, $\ln'(1)=1$, és a dir, $\lim_{u\to0}\frac{\ln(1+u)}{u}=1$.`, R`$f^g=e^{g\ln f}$. Amb $u=f-1\to0$: $g\ln f=g\,(f-1)\cdot\frac{\ln(1+u)}{u}$.`, R`L'últim factor tendeix a 1. Per continuïtat de l'exponencial, $\lim f^g=e^{\lim g(f-1)}$.`, R`Cas $f=1+\frac1x$, $g=x$: $g(f-1)=1$, i per tant $\left(1+\frac1x\right)^x\to e$.`] },
'l-lhop': { idea: R`Si $\frac fg$ té la forma $\frac00$ o $\frac\infty\infty$ i existeix $\lim\frac{f'}{g'}$, aleshores $$\lim\frac{f}{g}=\lim\frac{f'}{g'}.$$ Es deriven numerador i denominador <b>per separat</b>. Les formes $0\cdot\infty$ i $\infty-\infty$ s'han de passar abans a quocient.`,
  dem: [R`Cas $\frac00$ a $a$ finit. Posem $f(a)=g(a)=0$, i les dues funcions són contínues a $[a,x]$.`, R`<b>[[valor mitjà de Cauchy|Valor mitjà de Cauchy]].</b> Considerem $h(t)=f(t)\,g(x)-g(t)\,f(x)$, que compleix $h(a)=h(x)=0$.`, R`Per [[Rolle|<b>Rolle</b>]] hi ha $c\in(a,x)$ amb $h'(c)=0$, és a dir, $\frac{f(x)}{g(x)}=\frac{f'(c)}{g'(c)}$.`, R`Quan $x\to a^+$, també $c\to a^+$, i el quocient tendeix a $\lim\frac{f'}{g'}$. Per l'esquerra és igual.`, R`<b>Compte:</b> si $\lim\frac{f'}{g'}$ no existeix, la regla no diu res. Exemple: $\frac{x+\sin x}{x}\to1$, però $1+\cos x$ no té límit.`] },
/* ---------------- DERIVADES ---------------- */
'd-pot': { idea: R`$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h},\qquad (x^n)'=nx^{n-1}\ (n\in\mathbb R).$$ Abans de derivar, escriu arrels i fraccions com a potències: $\sqrt[3]{x^2}=x^{2/3}$, $\frac{1}{\sqrt x}=x^{-1/2}$. Mou la $h$ de la figura i mira com la secant es converteix en la tangent.`,
  dem: [R`Per a $n$ natural, pel [[binomi de Newton]]: $(x+h)^n=x^n+nx^{n-1}h+\binom n2x^{n-2}h^2+\ldots$`, R`$\frac{(x+h)^n-x^n}{h}=nx^{n-1}+h\,(\ldots)$.`, R`Quan $h\to0$ queda $nx^{n-1}$. Per a exponents reals: $x^n=e^{n\ln x}$ i la regla de la cadena.`] },
'd-prod': { idea: R`$$(uv)'=u'v+uv'.$$ No és $u'v'$.`,
  dem: [R`Sumem i restem $u(x+h)v(x)$ al numerador del [[quocient incremental]].`, R`$\frac{u(x+h)v(x+h)-u(x)v(x)}{h}=u(x+h)\frac{v(x+h)-v(x)}{h}+v(x)\frac{u(x+h)-u(x)}{h}$.`, R`$u$ és contínua perquè és derivable, de manera que $u(x+h)\to u(x)$. El límit és $uv'+vu'$.`] },
'd-quot': { idea: R`$$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}.$$ L'ordre del numerador importa. Per a $\frac{\text{constant}}{v}$, és més ràpid derivar $c\,v^{-1}$.`,
  dem: [R`Sigui $q=\frac uv$. Aleshores $u=q\,v$.`, R`Pel producte: $u'=q'v+qv'$.`, R`Aïllant: $q'=\frac{u'-qv'}{v}=\frac{u'v-uv'}{v^2}$.`] },
'd-cad': { idea: R`$$(f\circ g)'(x)=f'(g(x))\cdot g'(x),\qquad\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}.$$ Es deriva la funció exterior sense tocar la interior i es multiplica per la derivada de la interior. Compta les capes.`,
  dem: [R`Sigui $u=g(x)$, $k=g(x+h)-g(x)\to0$.`, R`Definim $\varphi(k)=\frac{f(u+k)-f(u)}{k}$ si $k\neq0$ i $\varphi(0)=f'(u)$. Així $\varphi$ és contínua a $0$ i $f(u+k)-f(u)=\varphi(k)\,k$ per a <i>tot</i> $k$.`, R`$\frac{f(g(x+h))-f(g(x))}{h}=\varphi(k)\cdot\frac{g(x+h)-g(x)}{h}\to f'(u)\,g'(x)$.`, R`L'argument ingenu (multiplicar i dividir per $\Delta u$) falla quan $\Delta u=0$ per a $h$ arbitràriament petits. Per això es fa servir $\varphi$.`] },
'd-trig': { idea: R`$(\sin x)'=\cos x$, $(\cos x)'=-\sin x$, $(\tan x)'=\frac{1}{\cos^2x}=1+\tan^2x$, $(\arcsin x)'=\frac{1}{\sqrt{1-x^2}}$, $(\arctan x)'=\frac{1}{1+x^2}$. Amb la cadena, cada fórmula es multiplica per $u'$.`,
  dem: [R`$\sin(x+h)=\sin x\cos h+\cos x\sin h$.`, R`$\frac{\sin(x+h)-\sin x}{h}=\sin x\,\frac{\cos h-1}{h}+\cos x\,\frac{\sin h}{h}$.`, R`$\frac{\cos h-1}{h}\to0$ i $\frac{\sin h}{h}\to1$, per tant $(\sin x)'=\cos x$.`, R`<b>Inverses:</b> si $y=\arctan x$, aleshores $\tan y=x$. Derivant: $(1+\tan^2y)\,y'=1$, d'on $y'=\frac{1}{1+x^2}$.`] },
'd-explog': { idea: R`$(e^x)'=e^x$, $(a^x)'=a^x\ln a$, $(\ln x)'=\frac1x$, $(\log_ax)'=\frac{1}{x\ln a}$. Abans de derivar, fes servir les propietats dels logaritmes: $\ln\frac AB=\ln A-\ln B$, $\ln A^n=n\ln A$.`,
  dem: [R`$\frac{e^{x+h}-e^x}{h}=e^x\,\frac{e^h-1}{h}\to e^x$. El límit $\frac{e^h-1}{h}\to1$ és el que defineix $e$.`, R`$a^x=e^{x\ln a}$; per la cadena, $(a^x)'=a^x\ln a$.`, R`$y=\ln x\iff e^y=x$. Derivant implícitament, $e^yy'=1$, d'on $y'=\frac1x$.`] },
'd-logd': { idea: R`Per a $y=f(x)^{g(x)}$ (base i exponent variables), pren logaritmes: $$\ln y=g\ln f\ \Rightarrow\ \frac{y'}{y}=g'\ln f+g\frac{f'}{f}.$$`,
  dem: [R`$f^g=e^{g\ln f}$ (amb $f>0$).`, R`Per la cadena: $(f^g)'=e^{g\ln f}\,(g\ln f)'$.`, R`$(g\ln f)'=g'\ln f+g\,\frac{f'}{f}$. Multiplicant per $f^g$ surt la fórmula.`] },
'd-impl': { idea: R`Si $y$ ve donada [[implícitament]] per $F(x,y)=0$, deriva els dos membres respecte de $x$ tractant $y=y(x)$: $(y^2)'=2y\,y'$, $(xy)'=y+xy'$, $(e^{y})'=e^{y}y'$. Després aïlla $y'$.`,
  dem: [R`Sobre la corba, $F(x,y(x))=0$ per a tot $x$.`, R`Derivant (cadena en dues variables, amb [[derivada parcial|derivades parcials]]): $F_x+F_y\,y'=0$.`, R`Si $F_y\neq0$: $y'=-\dfrac{F_x}{F_y}$ ([[teorema de la funció implícita]]).`] },
'd-tang': { idea: R`La recta tangent a $y=f(x)$ en $x=a$ passa per $(a,f(a))$ i té pendent $f'(a)$: $$y=f(a)+f'(a)(x-a).$$`,
  dem: [R`La secant per $(a,f(a))$ i $(a+h,f(a+h))$ té pendent $\frac{f(a+h)-f(a)}{h}$.`, R`Quan $h\to0$, aquest pendent tendeix a $f'(a)$: la secant es converteix en la tangent.`, R`Equació punt-pendent: $y-f(a)=f'(a)(x-a)$.`] },
/* ---------------- INTEGRALS ---------------- */
'i-imm': { idea: R`$F$ és una [[primitiva]] de $f$ si $F'=f$. Dues primitives difereixen en una constant: $\int f\,dx=F+C$. <br>$\int x^n=\frac{x^{n+1}}{n+1}$ ($n\neq-1$), $\int\frac1x=\ln|x|$, $\int e^x=e^x$, $\int a^x=\frac{a^x}{\ln a}$, $\int\sin=-\cos$, $\int\cos=\sin$, $\int\frac{1}{\cos^2x}=\tan x$, $\int\frac1{1+x^2}=\arctan x$.`,
  dem: [R`Si $F'=G'=f$ en un interval, aleshores $(F-G)'=0$.`, R`Pel [[teorema del valor mitjà]], per a $x_1<x_2$: $(F-G)(x_2)-(F-G)(x_1)=0\cdot(x_2-x_1)=0$.`, R`Per tant $F-G$ és constant. Això justifica la $+C$, però només en un <b>interval</b>.`] },
'i-lin': { idea: R`Si $F'=f$, aleshores $$\int f(ax+b)\,dx=\frac{1}{a}F(ax+b)+C.$$ És el canvi $u=ax+b$, $du=a\,dx$.`,
  dem: [R`Derivem la proposta: $\frac{d}{dx}\left[\frac1aF(ax+b)\right]=\frac1aF'(ax+b)\cdot a$.`, R`Això és $f(ax+b)$. Per tant és una primitiva.`] },
'i-sub': { idea: R`$$\int f(g(x))\,g'(x)\,dx=\int f(u)\,du,\qquad u=g(x).$$ Tria com a $u$ la part «interior» d'una composició, de manera que $du$ aparegui a l'integrand (llevat d'una constant).`,
  dem: [R`Sigui $F$ una primitiva de $f$.`, R`Per la regla de la cadena, $\frac{d}{dx}F(g(x))=f(g(x))\,g'(x)$.`, R`Per tant $F(g(x))$ és una primitiva de l'integrand. El canvi de variable és la regla de la cadena llegida a l'inrevés.`] },
'i-parts': { idea: R`$$\int u\,dv=uv-\int v\,du.$$ Regla [[ALPES|<b>ALPES</b>]] per triar $u$: Arcs, Logaritmes, Potències, Exponencials, Sinus. El primer que aparegui és $u$. Si torna a sortir la integral original, aïlla-la.`,
  dem: [R`Regla del producte: $(uv)'=u'v+uv'$.`, R`Integrant els dos membres: $uv=\int u'v\,dx+\int uv'\,dx$.`, R`Aïllant: $\int uv'\,dx=uv-\int u'v\,dx$, és a dir, $\int u\,dv=uv-\int v\,du$.`] },
'i-rac': { idea: R`Per a $\frac{P}{Q}$ amb denominador de grau 1 o 2 i arrels reals: (1) si $\operatorname{gr}P\ge\operatorname{gr}Q$, primer divideix; (2) factoritza $Q$ i descompon en [[fraccions simples]]: $\frac{A}{x-a}\to A\ln|x-a|$, i amb una arrel doble, $\frac{B}{(x-a)^2}\to-\frac{B}{x-a}$; (3) si el numerador és la derivada del denominador, és immediata: $\ln|Q|$. És el que entra a la PAU.`,
  dem: [R`Si $Q=(x-a)(x-b)$ amb $a\neq b$: $\frac{P}{Q}=\frac{A}{x-a}+\frac{B}{x-b}$.`, R`Multiplicant per $(x-a)$ i fent $x=a$: $A=\frac{P(a)}{a-b}$. Anàlogament, $B=\frac{P(b)}{b-a}$.`, R`Arrel doble: $\frac{P}{(x-a)^2}=\frac{A}{x-a}+\frac{B}{(x-a)^2}$, amb $B=P(a)$ i $A=P'(a)$ (si $P$ és de grau 1).`] },
'i-rac2': { idea: R`Casos que van més enllà de la PAU. <b>Factor quadràtic sense arrels reals:</b> completa el quadrat, $x^2+2px+q=(x+p)^2+k^2$, i fes servir $\int\frac{du}{u^2+k^2}=\frac1k\arctan\frac uk$. Si el numerador té $x$, separa'l: una part dona $\ln(x^2+k^2)$ i l'altra, $\arctan$. <b>Denominadors de grau 3 o més:</b> una fracció simple per cada factor: $\frac{A}{x-a}$ per a cada arrel real i $\frac{Bx+C}{x^2+px+q}$ per a cada factor quadràtic irreductible.`,
  dem: [R`Tot polinomi real es factoritza en factors lineals i quadràtics irreductibles (teorema fonamental de l'àlgebra, agrupant arrels complexes conjugades).`, R`La descomposició en fraccions simples existeix i és única: és un resultat d'àlgebra lineal sobre l'espai dels polinomis de grau $<\operatorname{gr}Q$.`, R`$\int\frac{dx}{(x+p)^2+k^2}$: amb $u=\frac{x+p}{k}$ queda $\frac1k\int\frac{du}{1+u^2}=\frac1k\arctan u$.`, R`$\int\frac{mx+n}{x^2+k^2}dx=\frac m2\ln(x^2+k^2)+\frac nk\arctan\frac xk$: la primera part és $\frac{u'}{u}$.`] },
'i-def': { idea: R`<b>[[regla de Barrow|Regla de Barrow]]:</b> si $F'=f$ i $f$ és contínua a $[a,b]$, $$\int_a^bf(x)\,dx=F(b)-F(a).$$ La integral definida és el límit de les [[sumes de Riemann]]: mou $n$ a la figura.`,
  dem: [R`<b>[[teorema fonamental del càlcul|TFC]] (part 1).</b> $G(x)=\int_a^xf$ compleix $G'=f$ (vegeu el tipus «Teorema fonamental del càlcul»).`, R`$F$ i $G$ són primitives de $f$, per tant $F=G+C$.`, R`$F(b)-F(a)=G(b)-G(a)=\int_a^bf-0$.`] },
'i-area': { idea: R`Àrea entre $f\ge g$ a $[a,b]$: $\int_a^b(f-g)\,dx$. Procediment: (1) troba els talls; (2) decideix quina corba va per sobre a cada tram; (3) integra cada tram per separat. Si la funció canvia de signe, les parts es compensen.`,
  dem: [R`Cada rectangle de la suma de Riemann té alçada $f(x_i)-g(x_i)\ge0$ i base $\Delta x$.`, R`La suma aproxima l'àrea, i en el límit en dona el valor exacte.`, R`Si $f-g$ canvia de signe, $\int(f-g)$ és una àrea <i>amb signe</i>: cal partir l'interval.`] },
'i-tfc': { idea: R`<b>TFC.</b> Si $f$ és contínua, $G(x)=\int_a^xf(t)\,dt$ és derivable i $G'(x)=f(x)$. Amb límits variables: $$\frac{d}{dx}\int_{v(x)}^{u(x)}f(t)\,dt=f(u)\,u'-f(v)\,v'.$$ Arrossega la $x$ a la figura: l'àrea acumulada creix al ritme de l'altura $f(x)$.`,
  dem: [R`$\frac{G(x+h)-G(x)}{h}=\frac1h\int_x^{x+h}f(t)\,dt$ ([[additivitat]]).`, R`Siguin $m_h$ i $M_h$ el mínim i el màxim de $f$ a $[x,x+h]$ ([[Weierstrass]]). Aleshores $m_h\le\frac1h\int_x^{x+h}f\le M_h$.`, R`$f$ és contínua: $m_h,M_h\to f(x)$. Pel [[sandvitx]], $G'(x)=f(x)$.`, R`Amb un límit $u(x)$: $\int_a^{u(x)}f=G(u(x))$; per la cadena, la derivada és $f(u(x))\,u'(x)$.`] },
/* ---------------- COMPLEXA ---------------- */
'c-circ': { idea: R`<p><b>Quan:</b> integrals de $0$ a $2\pi$ d'una funció de $\cos\theta$ i $\sin\theta$, com $\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$.</p>
<p><b>Idea:</b> quan $\theta$ va de $0$ a $2\pi$, el punt $z=e^{i\theta}$ fa exactament una volta a la [[circumferència unitat]]. Per tant la integral real ja <i>és</i> una [[integral de contorn]]; només cal escriure-ho tot amb $z$ (per la [[fórmula d'Euler]]): $$\cos\theta=\tfrac12\left(z+\tfrac1z\right),\quad\sin\theta=\tfrac1{2i}\left(z-\tfrac1z\right),\quad d\theta=\frac{dz}{iz}.$$</p>
<p><b>Recepta:</b> (1) substitueix i simplifica fins a una fracció de polinomis en $z$; (2) troba'n els [[pol|pols]] i queda't amb els de dins, $|z|<1$; (3) $I=2\pi i\sum\operatorname{Res}$ ([[teorema dels residus]]).</p>
<p>A la figura, fes créixer el radi $r$: el valor salta just quan la circumferència passa per sobre d'un pol.</p>`,
  dem: [R`<b>[[teorema dels residus|Teorema dels residus]].</b> Si $f$ és [[holomorfa]] dins i sobre un camí tancat $\gamma$ recorregut en [[sentit antihorari]], excepte en uns pols interiors $z_k$: $\oint_\gamma f=2\pi i\sum\operatorname{Res}(f,z_k)$.`,
    R`<b>Com es calcula un [[residu]].</b> [[pol simple|Pol simple]] de $\frac PQ$: $\operatorname{Res}=\frac{P(z_0)}{Q'(z_0)}$. Pol d'[[ordre del pol|ordre]] $m$: $\frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\big[(z-z_0)^mf\big]$.`,
    R`<b>Per què la integral és la mateixa.</b> [[parametritzar|Parametritzant]] $z=e^{i\theta}$, $\theta\in[0,2\pi]$: $dz=ie^{i\theta}d\theta=iz\,d\theta$. Substituir és exactament la definició d'integral sobre aquest camí.`,
    R`<b>Exemple típic.</b> Per a $\frac{1}{a+b\cos\theta}$ ($a>|b|$) queda $\frac{2}{i}\oint\frac{dz}{bz^2+2az+b}$. Les dues arrels tenen producte $1$: una és dins del disc i l'altra fora. Surt $\frac{2\pi}{\sqrt{a^2-b^2}}$.`] },
'c-semi': { idea: R`<p><b>Quan:</b> $\int_{-\infty}^{\infty}\frac{P(x)}{Q(x)}\,dx$, amb $Q$ sense arrels reals i [[grau|$\operatorname{gr}Q\ge\operatorname{gr}P+2$]] (el denominador guanya per dos graus o més).</p>
<p><b>Idea:</b> la recta real no és un camí tancat. La tanquem amb mitja circumferència de radi $R$ per dalt (el «sunrise»). Quan $R$ creix, el tros recte es converteix en la integral que volem, i l'arc es fa petit: $|f|\sim\frac{1}{R^2}$ i la longitud només és $\pi R$.</p>
<p><b>Recepta:</b> (1) pols de $\frac PQ$ al [[semipla superior]] ($\operatorname{Im}z>0$); (2) els seus residus; (3) $$I=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}.$$ El resultat ha de ser real: si et surt imaginari, hi ha un error de signe o de pol.</p>
<p>A la figura, fes créixer $R$: la contribució de l'arc s'esvaeix i el total s'iguala a $2\pi i\sum\operatorname{Res}$.</p>`,
  dem: [R`Per a $R$ prou gran, el contorn tancat (segment $[-R,R]$ + arc) conté tots els pols del semipla superior. Pel teorema dels residus, la integral sobre el contorn val $2\pi i\sum\operatorname{Res}$ per a tot $R$ gran.`,
    R`<b>[[estimació ML|Estimació ML]]:</b> $\left|\int_\gamma f\right|\le L(\gamma)\cdot\max_\gamma|f|$ (longitud per màxim).`,
    R`Sobre l'arc, $|f(z)|\le\frac{M}{R^2}$ (perquè la diferència de graus és $\ge2$) i la longitud és $\pi R$. Per tant $\left|\int_{\text{arc}}\right|\le\frac{\pi M}{R}\to0$.`,
    R`Fent $R\to\infty$: el segment dona la integral impròpia, l'arc dona $0$, i queda $I=2\pi i\sum\operatorname{Res}$.`] },
'c-jordan': { idea: R`<p><b>Quan:</b> $\int_{-\infty}^{\infty}\frac{P(x)}{Q(x)}\cos kx\,dx$ o amb $\sin kx$.</p>
<p><b>El parany:</b> no integris $\cos kz$. Al pla complex creix exponencialment (per exemple, $\cos(iy)=\cosh y$) i l'arc no s'anul·laria.</p>
<p><b>Idea:</b> fes servir $e^{ikz}$ amb $k>0$. A l'eix real, $e^{ikx}=\cos kx+i\sin kx$ ([[fórmula d'Euler]]), i al [[semipla superior]] $|e^{ikz}|=e^{-ky}\le1$. Calcula la integral amb $e^{ikx}$ i després pren-ne la [[part real]] (per al cosinus) o la [[part imaginària]] (per al sinus).</p>
<p><b>Recepta:</b> (1) pols de $\frac PQ$ al semipla superior; (2) residus de $\frac{P}{Q}e^{ikz}$; (3) $J=2\pi i\sum\operatorname{Res}$; (4) $I=\operatorname{Re}J$ o $I=\operatorname{Im}J$. El [[lema de Jordan]] garanteix que l'arc s'anul·la fins i tot si $\frac PQ$ només decau com $\frac1R$.</p>`,
  dem: [R`Sobre l'arc, $z=Re^{i\theta}=R\cos\theta+iR\sin\theta$, i $|e^{ikz}|=e^{-kR\sin\theta}\le1$ (perquè $\sin\theta\ge0$ a $[0,\pi]$).`,
    R`<b>Desigualtat de Jordan:</b> $\sin\theta\ge\frac{2\theta}{\pi}$ a $[0,\frac\pi2]$ (la corba queda per sobre de la corda). Per tant $\int_0^\pi e^{-kR\sin\theta}d\theta<\frac{\pi}{kR}$.`,
    R`Si $|g(z)|\le M_R\to0$ a l'arc: $\left|\int_{\text{arc}}g\,e^{ikz}dz\right|\le M_R\,R\cdot\frac{\pi}{kR}=\frac{\pi M_R}{k}\to0$.`,
    R`Amb $e^{-ikz}$ caldria tancar per baix (en [[sentit horari]]), i el resultat porta un signe menys.`] },
'c-indent': { idea: R`<p><b>Quan:</b> el denominador té una arrel <i>real</i> simple, com $\int_{-\infty}^{\infty}\frac{\sin x}{x}\,dx$ o $\frac{1}{x(x^2+1)}$.</p>
<p><b>Problema:</b> el contorn passaria per sobre del pol, i allà l'integrand no està definit.</p>
<p><b>Idea:</b> esquivem el pol amb un semicercle petit de radi $\varepsilon$ per sobre. Aquest semicercle fa mitja volta al voltant del pol, i per tant aporta la meitat d'una volta: $-\pi i\operatorname{Res}$ (amb signe menys perquè va en [[sentit horari]]). La integral que en surt és un [[valor principal]]: $$\operatorname{VP}\!\int_{-\infty}^\infty f=2\pi i\sum_{\text{dins}}\operatorname{Res}+\pi i\sum_{\text{sobre l'eix}}\operatorname{Res}.$$ Els pols de l'eix compten la meitat.</p>
<p>Mou $\varepsilon$ i $R$ a la figura.</p>`,
  dem: [R`A prop d'un [[pol simple]], $f(z)=\frac{c}{z-z_0}+h(z)$ amb $c=\operatorname{Res}(f,z_0)$ i $h$ [[fitada]].`,
    R`[[parametritzar|Parametritzem]] el semicercle: $z=z_0+\varepsilon e^{i\theta}$, $\theta$ de $\pi$ a $0$. Aleshores $\int\frac{c}{z-z_0}dz=\int_\pi^0c\,i\,d\theta=-\pi i c$.`,
    R`La part $h$ aporta com a molt $\pi\varepsilon\max|h|\to0$ (estimació ML).`,
    R`Sumant-ho tot i fent $\varepsilon\to0$, $R\to\infty$: $\operatorname{VP}\!\int f-\pi i\operatorname{Res}(f,z_0)=2\pi i\sum_{\text{dins}}\operatorname{Res}$.`] },
'c-sector': { idea: R`<p><b>Quan:</b> $\int_0^\infty\frac{dx}{x^n+a^n}$ (de $0$ a $\infty$, no de $-\infty$ a $\infty$).</p>
<p><b>Idea:</b> com que la integral comença a $0$, el semicercle no serveix. Fem servir un sector d'angle $\frac{2\pi}{n}$ (un «tros de pizza»): l'eix real, un arc i un radi de tornada. Sobre el radi de tornada, $z=re^{2\pi i/n}$ i $z^n=r^n$: l'integrand torna a ser el mateix! Aquest costat aporta, doncs, $-e^{2\pi i/n}I$, un múltiple de la integral que volem.</p>
<p><b>Recepta:</b> l'arc tendeix a $0$, i dins del sector hi ha un sol pol, $z_0=ae^{i\pi/n}$: $$\left(1-e^{2\pi i/n}\right)I=2\pi i\operatorname{Res}_{z_0}.$$ Aïlla $I$. No cal conèixer cap primitiva.</p>`,
  dem: [R`Radi de tornada: $z=re^{2\pi i/n}$, $dz=e^{2\pi i/n}dr$, i $z^n=r^ne^{2\pi i}=r^n$.`, R`Es recorre de $R$ a $0$ (per tancar el camí), i per tant aporta $-e^{2\pi i/n}\int_0^R\frac{dr}{r^n+a^n}$.`, R`Arc: longitud $\frac{2\pi R}{n}$, $|f|\le\frac{1}{R^n-a^n}$. Producte $\to0$ si $n\ge2$.`, R`Pols: arrels de $z^n=-a^n$, és a dir, $z=ae^{i\pi(2k+1)/n}$. Dins del sector només hi ha $z_0=ae^{i\pi/n}$, amb residu $\frac{1}{nz_0^{n-1}}=-\frac{z_0}{na^n}$.`] },
'c-key': { idea: R`<p><b>Quan:</b> $\int_0^\infty x^{\alpha-1}R(x)\,dx$ amb $0<\alpha<1$, com $\int_0^\infty\frac{dx}{\sqrt x\,(1+x)}$ ($\alpha=\frac12$).</p>
<p><b>Problema:</b> $z^{\alpha-1}=e^{(\alpha-1)\ln z}$ és [[multivaluada]]: el valor depèn de quantes voltes has fet al voltant de l'origen. Per triar-ne un, traiem del pla la semirecta $[0,\infty)$ (el [[tall de branca]]) i fem servir l'[[argument]] $0\le\arg z<2\pi$.</p>
<p><b>Idea:</b> el contorn del forat de pany («Pacman») ressegueix el tall per dalt i per sota, i es tanca amb un cercle gran (radi $R$) i un de petit (radi $\varepsilon$). Per dalt, $\arg z=0$; per sota, després de la volta, $\arg z=2\pi$, i $z^{\alpha-1}$ queda multiplicat per $e^{2\pi i\alpha}$. Per això les dues vores no es cancel·len: $$\left(1-e^{2\pi i\alpha}\right)I=2\pi i\sum\operatorname{Res}.$$</p>
<p><b>Compte:</b> als residus, escriu els pols amb l'argument entre $0$ i $2\pi$ (per exemple $-1=e^{i\pi}$).</p>`,
  dem: [R`Vora de dalt ($\arg z=0$): $z^{\alpha-1}=x^{\alpha-1}$. Aporta $I$.`, R`Vora de sota ($\arg z=2\pi$): $z^{\alpha-1}=x^{\alpha-1}e^{2\pi i(\alpha-1)}=x^{\alpha-1}e^{2\pi i\alpha}$, recorreguda cap a l'origen. Aporta $-e^{2\pi i\alpha}I$.`, R`Cercle gran: $\sim2\pi R\cdot\frac{R^{\alpha-1}}{R}=2\pi R^{\alpha-1}\to0$. Cercle petit: $\sim2\pi\varepsilon\cdot\varepsilon^{\alpha-1}=2\pi\varepsilon^{\alpha}\to0$ (estimació ML).`, R`Resultat: $I=\frac{2\pi i\sum\operatorname{Res}}{1-e^{2\pi i\alpha}}$. Per a $\frac{1}{1+x}$ (pol a $-1=e^{i\pi}$) dona $\frac{\pi}{\sin\pi\alpha}$.`] },
'c-rect': { idea: R`<p><b>Quan:</b> integrands amb exponencials ($e^{ax}$, $\cosh x$) o amb la [[gaussiana]] $e^{-x^2}$, on desplaçar verticalment, $x\mapsto x+ih$, reprodueix l'integrand llevat d'un factor. Exemple: $e^{z+2\pi i}=e^z$ (l'exponencial és [[periòdica]] en la direcció imaginària).</p>
<p><b>Idea:</b> rectangle amb base $[-R,R]$ i alçada $h$. El costat de dalt torna a donar un múltiple de $I$; els costats verticals tenen longitud fixa $h$ i l'integrand hi tendeix a $0$.</p>
<p><b>Recepta:</b> (1) tria $h$ perquè el costat de dalt reprodueixi l'integrand; (2) pols de dins del rectangle; (3) $(1-\text{factor})\,I=2\pi i\sum\operatorname{Res}$. Si no hi ha pols ([[funció entera]]), la suma és $0$ ([[teorema de Cauchy]]).</p>`,
  dem: [R`$\frac{e^{az}}{1+e^z}$ ($0<a<1$): amb $h=2\pi$, $e^{z+2\pi i}=e^z$, i el costat de dalt aporta $-e^{2\pi ia}I$.`, R`Costats verticals: $|f|\le\frac{e^{aR}}{e^R-1}\to0$ (dreta) i $|f|\le\frac{e^{-aR}}{1-e^{-R}}\to0$ (esquerra), amb longitud fixa $h$.`, R`L'únic pol de dins és $z=i\pi$ (on $e^z=-1$), amb residu $\frac{e^{i\pi a}}{e^{i\pi}}=-e^{i\pi a}$: $\left(1-e^{2\pi ia}\right)I=-2\pi ie^{i\pi a}$, d'on $I=\frac{\pi}{\sin\pi a}$.`, R`<b>Gaussiana:</b> $e^{-z^2}$ és [[funció entera|entera]]. El rectangle d'alçada $\frac b2$ dona $\int_{-\infty}^\infty e^{-x^2}\cos bx\,dx=\sqrt\pi\,e^{-b^2/4}$ ([[teorema de Cauchy]], sense residus).`] },
'c-fresnel': { idea: R`<p><b>Quan:</b> $\int_0^\infty\cos x^2\,dx$ i $\int_0^\infty\sin x^2\,dx$ (integrals de Fresnel, de l'òptica).</p>
<p><b>Idea:</b> són la [[part real]] i la [[part imaginària]] de $\int_0^\infty e^{ix^2}dx$. Integrem $e^{iz^2}$ sobre un sector d'angle $\frac\pi4$. Sobre el radi de tornada, $z=re^{i\pi/4}$, $z^2=ir^2$ i $iz^2=-r^2$: hi apareix la [[gaussiana]] $\int_0^\infty e^{-r^2}dr=\frac{\sqrt\pi}{2}$, que sabem calcular.</p>
<p><b>Recepta:</b> $e^{iz^2}$ no té pols ([[funció entera]]), i per tant la integral sobre el contorn tancat és $0$ ([[teorema de Cauchy]]). L'arc s'anul·la i queda $$\int_0^\infty e^{ix^2}dx=e^{i\pi/4}\frac{\sqrt\pi}{2}=\frac{\sqrt{2\pi}}{4}(1+i).$$</p>`,
  dem: [R`$e^{iz^2}$ és entera, per tant $\oint=0$ sobre el sector.`, R`Radi de tornada, $z=re^{i\pi/4}$: $iz^2=i\cdot ir^2=-r^2$. Recorregut cap a l'origen, aporta $-e^{i\pi/4}\int_0^Re^{-r^2}dr$.`, R`Arc: $|e^{iz^2}|=e^{-R^2\sin2\theta}$. Amb la desigualtat de Jordan, $\left|\int_{\text{arc}}\right|\le\frac{\pi}{4R}\to0$.`, R`Per tant $\int_0^\infty e^{ix^2}dx=e^{i\pi/4}\frac{\sqrt\pi}2$, i les parts real i imaginària valen $\frac{\sqrt{2\pi}}{4}$ cadascuna.`] }
};
/* mapa de cada tema: es mostra plegat a sobre de la teoria de cada tipus */
G.PRIMER = {
  lim: { title: 'Mapa del tema: com atacar un límit', body: R`<p><b>1. Substitueix.</b> Si surt un nombre, aquest és el límit (funció [[contínua]]).</p>
<p><b>2. Si surt una [[indeterminació]]</b>, el resultat no està decidit i cal transformar l'expressió:</p>
<ul><li>$\frac{k}{0}$ amb $k\neq0$: no és indeterminació; estudia els [[límits laterals]] (signe).</li><li>$\frac00$ amb polinomis: factoritza i simplifica ([[Ruffini]]).</li><li>$\frac00$ amb arrels: multiplica pel [[conjugat]].</li><li>$\frac00$ trigonomètric: [[infinitèsims equivalents]].</li><li>$\frac\infty\infty$: compara [[grau|graus]] (divideix pel terme dominant).</li><li>$\infty-\infty$: conjugat o fracció comuna.</li><li>$1^\infty$: $e^{\lim g(f-1)}$.</li><li>Si res d'això funciona: L'Hôpital.</li></ul>`},
  der: { title: 'Mapa del tema: com derivar qualsevol funció', body: R`<p>La derivada $f'(a)$ és el pendent de la recta tangent a la gràfica a $x=a$ (el límit dels pendents de les secants).</p>
<p><b>Mira l'operació «de més a fora»</b> de l'expressió i aplica la regla corresponent; després repeteix per dins:</p>
<ul><li>suma o resta → deriva cada terme;</li><li>constant per funció → la constant es manté;</li><li>producte → $u'v+uv'$;</li><li>quocient → $\frac{u'v-uv'}{v^2}$;</li><li>funció d'una altra funció → regla de la cadena: derivada de fora (sense tocar l'interior) per derivada de dins;</li><li>base i exponent variables → derivació logarítmica.</li></ul>
<p>Taula bàsica: $(x^n)'=nx^{n-1}$, $(e^x)'=e^x$, $(\ln x)'=\frac1x$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$.</p>`},
  int: { title: 'Mapa del tema: quin mètode d\'integració', body: R`<p>Integrar és fer el camí invers de derivar: buscar una [[primitiva]] $F$ amb $F'=f$. Comprova sempre el resultat derivant-lo.</p>
<p><b>Prova els mètodes en aquest ordre:</b></p>
<ul><li><b>Immediata:</b> és a la taula (potències, $\frac1x$, exponencials, trigonomètriques)?</li><li><b>Lineal:</b> és una funció de la taula aplicada a $ax+b$? Divideix per $a$.</li><li><b>Canvi de variable:</b> hi ha una funció i (quasi) la seva derivada multiplicant?</li><li><b>Per parts:</b> producte de dues funcions de tipus diferent ([[ALPES]]).</li><li><b>Racional:</b> fracció de polinomis → divideix si cal i descompon en [[fraccions simples]].</li></ul>
<p>Per a una integral definida, calcula la primitiva i aplica la [[regla de Barrow]].</p>`},
  cx: { title: 'Nou en variable complexa? Comença aquí', body: R`<p><b>1. Nombres complexos.</b> $z=x+iy$, amb $i^2=-1$. $x$ és la [[part real]] i $y$ la [[part imaginària]]. Es dibuixa com el punt $(x,y)$ del [[pla complex]]. El [[mòdul]] $|z|=\sqrt{x^2+y^2}$ és la distància a l'origen, i l'[[argument]] $\arg z$, l'angle amb l'eix real. En [[forma polar]], $z=re^{i\theta}$, gràcies a la [[fórmula d'Euler]] $e^{i\theta}=\cos\theta+i\sin\theta$. Així, $|z|=R$ és la circumferència de radi $R$, i $\operatorname{Im}z>0$, el [[semipla superior]].</p>
<p><b>2. Integral sobre un camí.</b> Si el camí $\gamma$ es descriu com $z(t)$, $t\in[a,b]$ ([[parametritzar]]): $$\int_\gamma f(z)\,dz=\int_a^b f(z(t))\,z'(t)\,dt.$$ Exemple clau: una volta a $|z|=1$ amb $z=e^{it}$ dona $\oint\frac{dz}{z}=\int_0^{2\pi}\frac{ie^{it}}{e^{it}}\,dt=2\pi i$. D'aquí ve el $2\pi i$ de totes les fórmules.</p>
<p><b>3. Pols i residus.</b> Un [[pol]] és un punt on el denominador s'anul·la. El [[residu]] és el que «queda» en fer una volta petita al voltant del pol: aquesta volta val $2\pi i\operatorname{Res}$. Per a un [[pol simple]] de $\frac PQ$: $\operatorname{Res}=\frac{P(z_0)}{Q'(z_0)}$. Exemple: $\frac{1}{z^2+1}$ a $z=i$ té residu $\frac{1}{2i}$.</p>
<p><b>4. [[teorema dels residus|Teorema dels residus]].</b> Per a un camí tancat recorregut en [[sentit antihorari]]: $$\oint_\gamma f\,dz=2\pi i\sum_{\text{pols de dins}}\operatorname{Res}.$$</p>
<p><b>5. La recepta (sempre la mateixa).</b> (1) Tria una funció complexa que sobre l'eix real sigui el teu integrand (o en tingui la part real). (2) Tria un [[contorn]] tancat que contingui el tros d'eix real que vols. (3) Calcula els residus dels pols de dins. (4) Comprova que les peces que no vols (arcs, cercles petits) tendeixen a $0$, o bé que són un múltiple de la teva integral. (5) Aïlla la integral.</p>`}
};
})(typeof window !== 'undefined' ? window : globalThis);
/* glossari: termes amb «?» (es marquen amb [[terme]] o [[terme|text]]) */
(function (G) {
'use strict';
const R = String.raw;
G.GLOSS = {
  'alpes': R`Regla per triar $u$ quan integres per parts. Agafa com a $u$ la primera funció que aparegui en aquest ordre: <b>A</b>rcs ($\arctan$, $\arcsin$), <b>L</b>ogaritmes, <b>P</b>otències ($x^n$), <b>E</b>xponencials, <b>S</b>inus i cosinus. Exemple: a $\int x\ln x\,dx$ hi ha un logaritme (L) i una potència (P); L va abans, per tant $u=\ln x$ i $dv=x\,dx$.`,
  'ruffini': R`Mètode per dividir un polinomi per $(x-a)$. Si el residu és 0, $a$ és una arrel i el polinomi queda $(x-a)\cdot\text{quocient}$.`,
  'teorema del factor': R`$P(a)=0$ si i només si $(x-a)$ és un factor de $P(x)$. Exemple: $x^2-9$ s'anul·la a $x=3$, i per tant $x^2-9=(x-3)(x+3)$.`,
  'conjugat': R`El conjugat de $\sqrt A-B$ és $\sqrt A+B$. El producte de tots dos, $A-B^2$, ja no té arrel.`,
  'infinitèsims equivalents': R`Funcions que tendeixen a 0 amb el mateix «ritme»: el seu quocient tendeix a 1. Exemple: $\sin u\sim u$ quan $u\to0$. Es poden substituir l'una per l'altra en productes i quocients, mai en sumes.`,
  'sandvitx': R`Si $g\le f\le h$ i $g$ i $h$ tendeixen al mateix límit $L$, aleshores $f$ també hi tendeix. També es diu teorema de la compressió.`,
  'asímptota vertical': R`Recta $x=a$ on la funció es fa infinitament gran (en valor absolut) quan $x\to a$. Exemple: $\frac1x$ a $x=0$.`,
  'radians': R`Unitat d'angle en què una volta són $2\pi$ (i $180^\circ=\pi$). Els límits i les derivades trigonomètriques només surten així en radians.`,
  'rolle': R`Si $f$ és contínua a $[a,b]$, derivable a $(a,b)$ i $f(a)=f(b)$, hi ha almenys un punt $c$ entremig amb $f'(c)=0$ (tangent horitzontal).`,
  'valor mitjà de cauchy': R`Versió del teorema del valor mitjà per a dues funcions: existeix $c$ entre $a$ i $b$ amb $\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(c)}{g'(c)}$.`,
  'weierstrass': R`Una funció contínua en un interval tancat $[a,b]$ sempre hi assoleix un màxim i un mínim.`,
  'binomi de newton': R`$(a+b)^n=\sum_{k}\binom nk a^{n-k}b^k$. Exemple: $(x+h)^2=x^2+2xh+h^2$.`,
  'quocient incremental': R`$\frac{f(x+h)-f(x)}{h}$: el pendent de la recta secant entre els punts d'abscissa $x$ i $x+h$.`,
  'primitiva': R`$F$ és una primitiva de $f$ si $F'=f$. Exemple: $x^2$ és una primitiva de $2x$, i també ho és $x^2+5$.`,
  'regla de barrow': R`$\int_a^b f(x)\,dx=F(b)-F(a)$, on $F$ és qualsevol primitiva de $f$.`,
  'sumes de riemann': R`Aproximació de l'àrea amb rectangles: $\sum f(x_i)\,\Delta x$. Si els rectangles es fan cada cop més estrets, la suma tendeix a la integral.`,
  'fraccions simples': R`Descomposició d'una fracció de polinomis en sumes de fraccions senzilles, com $\frac{A}{x-a}+\frac{B}{x-b}$, que s'integren directament.`,
  'contínua': R`Sense salts ni forats: $\lim_{x\to a}f(x)=f(a)$. A la pràctica, n'hi ha prou de substituir.`,
  'coeficients principals': R`El coeficient del terme de grau més alt. A $3x^2-x+1$ és $3$.`,
  'implícitament': R`La funció no ve aïllada com $y=f(x)$, sinó dins d'una equació. Exemple: $x^2+y^2=25$.`,
  'teorema de la funció implícita': R`Si $F_y\neq0$ en un punt, l'equació $F(x,y)=0$ defineix $y$ com a funció derivable de $x$ a prop d'aquell punt.`,
  'pol': R`Punt on una funció complexa es fa infinita. Exemple: $z=i$ per a $\frac{1}{z^2+1}$. És simple si el denominador s'hi anul·la una sola vegada.`,
  'residu': R`El coeficient de $\frac{1}{z-z_0}$ quan escrius $f$ a prop del pol $z_0$. Per a un pol simple de $\frac{P}{Q}$ val $\frac{P(z_0)}{Q'(z_0)}$.`,
  'holomorfa': R`Derivable en sentit complex. Les funcions racionals, exponencials i trigonomètriques ho són a tot arreu menys als seus pols.`,
  'teorema dels residus': R`La integral sobre un camí tancat (recorregut en sentit antihorari) és $2\pi i$ per la suma dels residus dels pols que queden a dins.`,
  'estimació ml': R`$\left|\int_\gamma f\,dz\right|\le L\cdot M$, on $L$ és la longitud del camí i $M$ el màxim de $|f|$ sobre el camí.`,
  'lema de jordan': R`Sobre l'arc superior $|z|=R$ es compleix $\int_0^\pi e^{-kR\sin\theta}d\theta<\frac{\pi}{kR}$. Gràcies a això, l'arc tendeix a 0 quan l'integrand porta un factor $e^{ikz}$.`,
  'valor principal': R`Manera simètrica de calcular una integral que passa per un pol $x_0$: es treu l'interval $(x_0-\varepsilon,x_0+\varepsilon)$ i es fa $\varepsilon\to0$.`,
  'tall de branca': R`Semirecta que es treu del pla perquè una funció multivaluada (com $z^{\alpha}$ o $\ln z$) prengui un sol valor a cada punt.`,
  'funció entera': R`Funció holomorfa a tot el pla complex, sense cap pol. Exemples: $e^z$, $\sin z$, $e^{-z^2}$.`,
  'teorema de cauchy': R`Si $f$ és holomorfa a dins i sobre un camí tancat, la integral sobre aquest camí és $0$.`,
  'pla complex': R`Pla on el punt $(x,y)$ representa el nombre $z=x+iy$. L'eix horitzontal és l'eix real i el vertical, l'imaginari.`,
  'part real': R`Si $z=x+iy$, la part real és $x=\operatorname{Re}z$. Exemple: $\operatorname{Re}\,e^{ix}=\cos x$.`,
  'part imaginària': R`Si $z=x+iy$, la part imaginària és $y=\operatorname{Im}z$ (un nombre real, sense la $i$). Exemple: $\operatorname{Im}\,e^{ix}=\sin x$.`,
  'mòdul': R`$|z|=\sqrt{x^2+y^2}$: la distància de $z$ a l'origen. Exemple: $|3+4i|=5$.`,
  'argument': R`L'angle $\arg z$ que forma $z$ amb l'eix real positiu, en radians. Exemple: $\arg i=\frac\pi2$, $\arg(-1)=\pi$.`,
  'forma polar': R`$z=re^{i\theta}$, amb $r=|z|$ i $\theta=\arg z$. Multiplicar complexos és multiplicar mòduls i sumar arguments.`,
  "fórmula d'euler": R`$e^{i\theta}=\cos\theta+i\sin\theta$. Per tant $e^{i\theta}$ és el punt de la circumferència unitat a angle $\theta$, i $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$.`,
  'semipla superior': R`Els punts amb part imaginària positiva, $\operatorname{Im}z>0$: la meitat del pla per sobre de l'eix real.`,
  'sentit antihorari': R`El sentit contrari a les agulles del rellotge (també es diu sentit positiu). La regió tancada queda sempre a l'esquerra.`,
  'sentit horari': R`El sentit de les agulles del rellotge. Una integral recorreguda així canvia de signe respecte de l'antihorari.`,
  'contorn': R`Camí tancat del pla complex (format per segments i arcs) sobre el qual s'integra.`,
  'integral de contorn': R`Integral d'una funció complexa al llarg d'un camí: $\int_\gamma f(z)\,dz=\int_a^b f(z(t))\,z'(t)\,dt$.`,
  'circumferència unitat': R`La circumferència $|z|=1$, de centre l'origen i radi $1$. Els seus punts són $e^{i\theta}$.`,
  'pol simple': R`Pol on el denominador s'anul·la una sola vegada (arrel simple). Exemple: $z=i$ per a $\frac{1}{z^2+1}=\frac{1}{(z-i)(z+i)}$.`,
  'ordre del pol': R`Quantes vegades s'anul·la el denominador al pol. Exemple: $\frac{1}{(z-i)^2}$ té un pol d'ordre 2 a $z=i$.`,
  'parametritzar': R`Descriure un camí amb una funció d'un paràmetre real: per exemple, la circumferència de radi $R$ és $z(\theta)=Re^{i\theta}$, $\theta\in[0,2\pi]$.`,
  'multivaluada': R`Expressió que pot prendre més d'un valor en el mateix punt. Exemple: $\sqrt z$ (dos valors) o $\ln z$ (infinits, que difereixen en $2\pi i$).`,
  'periòdica': R`Que es repeteix en desplaçar la variable: $e^{z+2\pi i}=e^z$, igual que $\sin(x+2\pi)=\sin x$.`,
  'gaussiana': R`La funció $e^{-x^2}$. La seva integral és $\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi$ (i de $0$ a $\infty$, $\frac{\sqrt\pi}{2}$).`,
  'fitada': R`Que no es fa arbitràriament gran: hi ha un $M$ amb $|h|\le M$.`,
  'indeterminació': R`Resultat formal com $\frac00$, $\frac\infty\infty$, $\infty-\infty$, $0\cdot\infty$ o $1^\infty$, que no determina el límit: pot valer qualsevol cosa segons el cas.`,
  'límits laterals': R`El límit quan $x$ s'acosta a $a$ només per la dreta ($x\to a^+$) o només per l'esquerra ($x\to a^-$). El límit existeix si els dos coincideixen.`,
  'grau': R`L'exponent més alt d'un polinomi: $\operatorname{gr}(3x^4-x+2)=4$.`,
  'teorema del valor mitjà': R`Si $f$ és contínua a $[a,b]$ i derivable a $(a,b)$, hi ha un $c$ entremig amb $f'(c)=\frac{f(b)-f(a)}{b-a}$: alguna tangent és paral·lela a la secant.`,
  'derivada parcial': R`Derivada respecte d'una variable tractant les altres com a constants. $F_x$ és la derivada de $F(x,y)$ respecte de $x$.`,
  'additivitat': R`$\int_a^bf+\int_b^cf=\int_a^cf$: les integrals d'intervals consecutius es sumen.`,
  'teorema fonamental del càlcul': R`Si $f$ és contínua, la funció àrea $G(x)=\int_a^xf(t)\,dt$ és derivable i $G'(x)=f(x)$. Derivar i integrar són operacions inverses.`
};
})(typeof window !== 'undefined' ? window : globalThis);
