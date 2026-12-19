# Reference research

## Inspection method and limits

The eight requested sites were checked in a browser-based page reader, then key experiences were opened in the live in-app browser. I inspected screenshots and scroll states where pages rendered. Several WebGL-heavy pages stayed on their loading screen in this environment; their visible DOM and page text informed structural observations, but I do not claim verified details about their complete motion or responsive behavior. Screenshots from the live reference pages were visually inspected during the session. Local implementation screenshots will be recorded in `verification/` after the final pass.

## Supplied references

| Reference | What was observed | Principle carried into DIVINUM |
| --- | --- | --- |
| [PEAR](https://pear.no/) | Live view: a vivid blue, classical-statue opening, compact headline and direct partnership CTA. On scroll, the full-frame image reframes through tighter crops and successive work moments, with a persistent chapter rail and short story copy. The proposition is specific: custom software and revenue share, with fit and terms explained. | Pair a memorable first image and plain commercial offer with full-frame visual chapters, crop changes and progressive story disclosure. DIVINUM uses its own paper installation and project imagery instead of copying PEAR’s allegorical art or blue field. |
| [OBYS](https://obys.agency/) | The live page exposes a large project index with category, scope and numbered entries. Its black loading/transition state did not resolve into a stable visual in this browser. [Makhno case study](https://obys.agency/work/makhno) documents project disciplines and rationale. | Number projects, explain the role and premise, and give each work a real destination. Avoid copying its list or transition design. |
| [Active Theory](https://activetheory.net/home) | The browser displayed a black WebGL stage and the accessibility tree exposed no project content during inspection. The reader returned a JavaScript requirement. | Immersive rendering must have a meaningful fallback; do not let the visual layer become the only content. |
| [Lusion](https://lusion.co/) | A 3D canvas and menu structure were present; the visual stayed in a loading state. The content explicitly states the offer, then introduces featured work with service tags and contact routes. [Oryzo AI](https://lusion.co/projects/oryzo_ai/) gives project premise, services and live-work links. | Make interactive craft legible through the project premise, services and outcome; maintain a direct contact path. |
| [Locomotive](https://locomotive.ca/en) | The page reader exposed featured work and plain-language positioning. [Lightship](https://locomotive.ca/en/work/lightship-1) explains a challenge—making a new product category understandable—and its progressive-disclosure approach. | Use immersion to clarify the story and product, with a navigable structure. |
| [Hello Monday](https://hellomonday.com/) | Work and filters are prominent; studio positioning and distinct collaboration, general enquiry and careers routes are visible. The linked [Dream With AI](https://hellomonday.com/work/dream-with-ai) page was not reliably readable in the page reader. | Let visitors discover work quickly and make the appropriate contact route clear. |
| [Jakub Krehel](https://jakub.kr/) | Portfolio and writing are organized around design engineering. [Shared layout animations](https://jakub.kr/work/shared-layout-animations) uses inspectable examples to explain FLIP/shared-element motion. | Let interaction demonstrate craft; use explanatory copy only when it adds value. |
| [Jhey Tompkins](https://www.jhey.dev/) | The portfolio emphasizes experiments and prototypes. The linked [Flip to tip demo](https://www.jhey.dev/prototypes/2026/flip-to-tip/index.html) was not reliably accessible. | Make the playful experimental element concrete and optional, with a clear route through the site. |

## Project-site inspection

- [Maison Aurelle](https://olliewoodford2-ai.github.io/Maison-Aurelle/) presents itself as a fictional maison built for demonstration. Its storefront and atelier imagery, quiet editorial copy and chaptered product story make a strong visual case study, but it must be labeled as a fictional/self-initiated study.
- [FLYGHT](https://olliewoodford2-ai.github.io/demo-private-aviation-website/) uses aircraft-cabin imagery, journey-focused messaging and aircraft detail. It is presented here as a speculative brand study, without claims of a real aviation operator or client outcome.

## DIVINUM-specific decisions

- Use actual imagery from the two publicly linked project sites and label their speculative status.
- Keep project title, premise, scope labels and outbound link in HTML.
- Use section-specific scroll movement and color fields to carry the Material Index idea. Avoid a persistent WebGL canvas that competes with the work.
- Reference screenshot limits are noted above; this is evidence of the inspected pages, not a complete audit of every interaction, breakpoint, cursor or loading path.
