# DIVINUM repair and polish progress

**Status:** immersive experience implemented and local production browser QA passed; an external branch preview has not yet been inspected.

## Current baseline

- Branch: `design-upgrade`, based on the latest fetched `origin/main` commit `fcfe7c4`.
- Framework: Next.js 15.5.31, React 19.3.1, React Three Fiber 9.8.2, Drei 10.7.9, postprocessing 3.2.2.
- The old local `main` ref was 14 commits behind GitHub. Work in its previous tree was preserved in `stash@{0}` and on `overnight-fix`; neither was dropped.

## Work completed

- Kept the existing six-scene DIVINUM experience, App Router and Vercel deployment model.
- Updated unsupported Next 14 dependencies and aligned the React Three stack. Split the renderer behind a client-only dynamic import so the app prerenders cleanly and the browser does not load Fiber 8 against Next's React 19 runtime.
- Consolidated audio into one shared AudioContext. Sound stays off until the visitor opts in; scene sequences are cancelled on scene changes and oscillator resources are released.
- Reduced scroll-driven React subscriptions and stabilized Lenis/Zustand selectors. Scene transitions continue to follow page progress in both directions.
- Fixed the hero headline reveal deadlock: a fully clipped heading could not intersect the reveal observer. The animated canvas no longer intercepts pointer input meant for links and forms.
- Added a reduced-motion path that leaves editorial content visible, removes the decorative moving canvas and makes scene navigation immediate.
- Added lint setup, Playwright production-browser checks, axe checks and test artifact ignores.
- The enquiry flow explicitly says no backend is connected and does not claim to send or store a message.
- Replaced the static fixed folio concept with an original full-bleed paper installation opening and a viewport-pinned sequence of Maison Aurelle and FLYGHT project chapters. The project images reframe as the page scrolls; a copy-free image dissolve separates the stories, then masked editorial titles and a progress rule appear.
- Applied the typography specialist's Flecha display, GT Standard body and GT Mono metadata roles to the new motion sequence. Phone and reduced-motion layouts show the same stories as static full-width cards.
- Independent Visual QA reviewed opening, first project, transition, second project and mobile captures; the viewport sizing and transition copy were adjusted from those findings.

## Verification

- `npm ci`: passed; npm reports zero vulnerabilities. It emits a Node engine warning for nested `eslint-visitor-keys` on Node 20.18.0 and a deprecation notice for ESLint 9.38.0.
- `npx tsc --noEmit`: passed.
- `npm run lint`: passed without lint warnings/errors (Next reports that `next lint` is deprecated for Next 16).
- `npm run build`: passed; `/` is prerendered, 155 kB first-load JS.
- `npm run test:e2e`: passed, 8/8 production browser tests, including full-screen project frame dimensions, chapter reversal, reduced motion, axe and mobile navigation.
- Desktop and mobile captures: [`desktop-1440x900.png`](verification/desktop-1440x900.png), [`mobile-390x844.png`](verification/mobile-390x844.png).

The browser suite covers the masked opening headline, pinned image chapters, reverse scrolling, reduced motion, accurate project labels and links, mobile menu keyboard behavior, axe WCAG 2/2.1 A/AA checks, the studio email path, and horizontal overflow from 320px through 2560px.

The production build is static-prerendered by Next.js and retains Vercel compatibility. No production deployment was run.

## Remaining work

- Push `design-upgrade` and verify the Vercel preview once the provider creates it.
- The project images are served from the linked study sites. Confirm their image-host availability before the public launch, or move approved project captures into the local asset pipeline.
- Font files are present, but no license documentation was found in this checkout. Confirm commercial webfont rights before public use.
- Automated screenshots were used for responsive visual review; a Watch frame-by-frame recording review and Lighthouse run were not completed.
- `npm ci` reports a Node engine warning for the nested `eslint-visitor-keys` dependency because this workspace runs Node 20.18.0; typecheck, lint, build, browser suite and npm audit still complete successfully.

## Source-of-truth note

The earlier `phase2-*` and `gemini-*` reports describe a previous local implementation and branch. Treat this file as the current status; retain those historical reports for context rather than relying on their completion claims.
