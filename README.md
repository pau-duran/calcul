# Càlcul: límits, derivades i integrals

Eina web (per a ordinador) per practicar càlcul amb **exercicis generats a l'atzar**.

- **Pantalla d'inici** per triar què vols fer (Pràctica, El meu exercici, Examen o Teoria), amb una explicació breu de cada opció.
- **Pàgines**: Pràctica (amb els temes Límits · Derivades · Integrals · Integrals complexes · Mix) · El meu exercici · Examen · Teoria. Cada tema té el seu color.
- **Mode clar i fosc** (botó a la capçalera; es recorda l'elecció).
- **Tipus i dificultat**: a cada pàgina tries quins tipus surten i el nivell (fàcil, mitjà, difícil).
  - Límits: substitució, racionals a l'infinit, 0/0 amb polinomis, conjugat, k/0 i laterals, trigonomètrics, 1^∞, L'Hôpital.
  - Derivades: potències, producte, quocient, cadena, trigonomètriques i inverses, exponencials i logaritmes, derivació logarítmica.
  - Integrals: immediates, composicions lineals, canvi de variable, per parts, racionals, definides, teorema fonamental.
  - Integrals complexes (ordenades per dificultat): circumferència unitat, semicercle («sunrise»), lema de Jordan, indentació, sector, forat de pany («Pacman»), rectangle, Fresnel.
- **Resposta**: editor visual MathLive (fraccions, exponents i arrels com al paper) amb teclat de botons o el teclat de l'ordinador. Es comprova numèricament: s'accepta qualsevol expressió equivalent.
- **Pas a pas** amb pistes graduals; la solució només es mostra si la demanes.
- **Correcció visible**: missatge de correcte / gairebé / incorrecte amb la resposta que has escrit; en encertar, la teva resposta i la forma de referència.
- **Dreceres**: Enter comprova · Alt+N nou exercici · Alt+P canvia de mode (repte → omple els buits → tutor) · Alt+T teoria · Alt+L llista de tipus. El botó «?» al costat del camp explica com s'escriu.
- **El meu exercici**: l'alumne escriu el seu propi límit, derivada, primitiva, o integral definida (o impròpia) i el treballa igual que els aleatoris: detecció de la forma o del mètode, pas a pas amb pistes, comprovació de la resposta i teoria associada.
- **Mode examen**: l'alumne tria quants exercicis fàcils, mitjans i difícils vol, de quins temes i amb temps límit opcional. Sense pistes (només «Pas següent», que resta punts); nota i correcció detallada en lliurar, i historial dels últims exàmens.
- **Glossari**: els termes tècnics de la teoria tenen un «?» amb una definició breu en passar-hi el ratolí (p. ex. ALPES, residu, tall de branca).
- **Tres maneres de resoldre**:
  - *Repte*: escrius només el resultat i tens dos intents (una resposta que no s'entén o que és «gairebé» no en gasta cap). Si falles els dos, veus la resolució i pots fer l'exercici amb el tutor.
  - *Omple els buits*: es veu tota la resolució amb els resultats de cada pas en blanc. Els forats s'omplen en qualsevol ordre i cadascun es corregeix sol; cada forat té pista i «Mostra-ho».
  - *Tutor*: un pas cada vegada, amb barra de progrés. Les pistes són graduades: primer una pista i, al final, la forma de la resposta amb els nombres amagats. Pots tornar a un pas anterior («↺ torna aquí»).
  - En tots els modes hi ha «Torna a començar»; un exercici només compta una vegada a les estadístiques.
- **Pas següent (només a l'examen)**: cada pas demanat resta $\frac{1}{m+1}$ del valor de l'exercici, on $m$ és el nombre de passos. La nota surt amb decimals.
- **Figures que no diuen la resposta**: mentre l'alumne resol, la figura de la columna de teoria no mostra el valor del límit, de la integral ni dels trams del contorn. Els valors apareixen quan l'exercici queda resolt.
- **Correcció pensada per a la PAU**: si la resposta és un decimal d'un valor que no és un decimal curt, s'avisa que cal donar el valor exacte. En una primitiva sense $+C$, es recorda que cal escriure-la.
- **Etiquetes de temari**: cada tipus porta <b>Batx.</b> (entra a la PAU) o <b>Univ.</b> (ampliació universitària). Fora de la PAU hi ha les integrals complexes i les racionals d'ampliació (arrels complexes amb arctan i denominadors de grau 3 o més). Les racionals de PAU tenen denominador de grau 1 o 2 amb arrels reals. Per moure un tipus d'un grup a l'altre, cal editar `NOPAU` a `js/ui.js`.
- **Examen «Batxillerat»**: un interruptor fa que només hi entri temari de PAU.
- **Llegendes a totes les figures**. Als límits, la corba es pinta en blau per l'esquerra i en taronja per la dreta, i al costat surten els passos de batxillerat: valor $f(a)$, límit per l'esquerra, límit per la dreta i conclusió.
- **Pàgina de Teoria per capítols** (Límits, Derivades, Integrals, Integrals complexes). Cada capítol comença amb «Conceptes i teoremes»: definicions i teoremes, blocs plegables «Aprofundeix» amb el rigor universitari (ε–δ, demostracions, Cauchy–Riemann, Laurent…), una figura interactiva pròpia (ε–δ, secant→tangent, sumes de Riemann, pla complex), connexions entre temes i una nota d'història. Després, una secció per tipus d'exercici amb la teoria, la figura, la demostració, tres exemples resolts (fàcil, mitjà i difícil, generats a l'atzar), els errors típics i preguntes ràpides «Comprova-ho».
- Les columnes de tipus i de teoria es poden plegar; el teclat de botons es pot amagar. Correcció amb avisos de «només falla el signe» o «falta un factor constant», i recompte d'encerts per tipus.
- **Teoria interactiva** al costat: explicació, figura amb controls lliscants (zoom de límits, secant→tangent, sumes de Riemann, funció àrea, contorns al pla complex amb R i ε) i demostració pas a pas.

La recta tangent, les àrees entre corbes i la derivació implícita es reserven per a una futura secció de «Problemes» (els generadors són al codi amb `prob: true`).

## Estructura
- `index.html` — pàgina i estils.
- `js/core.js` — utilitats, nombres complexos, lector LaTeX→math.js i corrector.
- `js/gen-*.js` — generadors d'exercicis (un objecte per tipus a `TYPES`); `js/gen-extra.js` hi afegeix variants dins de cada tipus.
- `js/own.js` — exercicis proposats per l'alumne (anàlisi de l'expressió, valor exacte o numèric).
- `js/contour.js` — contorns del pla complex i integració numèrica.
- `js/chapters.js` — contingut dels capítols de la pàgina Teoria (introduccions, errors típics i preguntes).
- `js/theory.js` — explicacions i demostracions.
- `js/fig.js` — figures interactives. `js/ui.js` — interfície.
- Llibreries per CDN (jsDelivr): MathLive 0.107.1 (MIT) i math.js 13.2.3 (Apache 2.0).

Web: https://pau-duran.github.io/calcul/
