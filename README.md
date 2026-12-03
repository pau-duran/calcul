# Càlcul: límits, derivades i integrals

Eina web (per a ordinador) per practicar càlcul amb **exercicis generats a l'atzar**.

- **Pàgines**: Límits · Derivades · Integrals · Integrals complexes · Mix.
- **Tipus i dificultat**: a cada pàgina tries quins tipus surten i el nivell (fàcil, mitjà, difícil).
  - Límits: substitució, racionals a l'infinit, 0/0 amb polinomis, conjugat, k/0 i laterals, trigonomètrics, 1^∞, L'Hôpital.
  - Derivades: potències, producte, quocient, cadena, trigonomètriques i inverses, exponencials i logaritmes, derivació logarítmica, implícita, recta tangent.
  - Integrals: immediates, composicions lineals, canvi de variable, per parts, racionals, definides, àrees, teorema fonamental.
  - Integrals complexes (ordenades per dificultat): circumferència unitat, semicercle («sunrise»), lema de Jordan, indentació, sector, forat de pany («Pacman»), rectangle, Fresnel.
- **Resposta**: editor visual MathLive (fraccions, exponents i arrels com al paper) amb teclat de botons o el teclat de l'ordinador. Es comprova numèricament: s'accepta qualsevol expressió equivalent.
- **Pas a pas** amb pistes graduals; la solució només es mostra si la demanes.
- **Teoria interactiva** al costat: explicació, figura amb controls lliscants (zoom de límits, secant→tangent, sumes de Riemann, funció àrea, contorns al pla complex amb R i ε) i demostració pas a pas.

## Estructura
- `index.html` — pàgina i estils.
- `js/core.js` — utilitats, nombres complexos, lector LaTeX→math.js i corrector.
- `js/gen-*.js` — generadors d'exercicis (un objecte per tipus a `TYPES`).
- `js/contour.js` — contorns del pla complex i integració numèrica.
- `js/theory.js` — explicacions i demostracions.
- `js/fig.js` — figures interactives. `js/ui.js` — interfície.
- Llibreries per CDN (jsDelivr): MathLive 0.107.1 (MIT) i math.js 13.2.3 (Apache 2.0).

Web: https://pau-duran.github.io/calcul/
