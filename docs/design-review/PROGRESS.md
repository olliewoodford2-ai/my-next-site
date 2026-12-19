# DIVINUM repair and polish progress

**Status:** implementation and local verification complete; branch preview still needs to be deployed and checked.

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

## Verification

- `npm ci`: passed; npm reports zero vulnerabilities. It emits a Node engine warning for nested `eslint-visitor-keys` on Node 20.18.0 and a deprecation notice for ESLint 9.38.0.
- `npx tsc --noEmit`: passed.
- `npm run lint`: passed without lint warnings/errors (Next reports that `next lint` is deprecated for Next 16).
- `npm run build`: passed; `/` is prerendered, 122 kB first-load JS.
- `npm run test:e2e`: passed, 8/8 production browser tests.
- `npm audit`: passed, 0 vulnerabilities.
- Desktop and mobile captures: [`desktop-1440x900.png`](verification/desktop-1440x900.png), [`mobile-390x844.png`](verification/mobile-390x844.png).

The browser suite covers visible opening headline, reduced motion, opt-in audio, all sections and project URLs, forward/reverse scene navigation, axe WCAG 2/2.1 A/AA checks, preview-only enquiry behavior, and horizontal overflow from 320px through 2560px.

The production build is static-prerendered by Next.js and retains Vercel compatibility. No production deployment was run.

## Remaining work

- Push `design-upgrade` and verify the Vercel preview once the provider creates it.
- The current checkout contains no Maison Aurelle or Private Aviation capture assets. The portfolio cards use authored browser-window mockups and link to the live project sites; replace the mockups with approved captures when available.
- Font files are present, but no license documentation was found in this checkout. Confirm commercial webfont rights before public use.
- Automated screenshots were used for responsive visual review; a Watch frame-by-frame recording review and Lighthouse run were not completed.
- `npm ci` reports a Node engine warning for the nested `eslint-visitor-keys` dependency because this workspace runs Node 20.18.0; typecheck, lint, build, browser suite and npm audit still complete successfully.

## Source-of-truth note

The earlier `phase2-*` and `gemini-*` reports describe a previous local implementation and branch. Treat this file as the current status; retain those historical reports for context rather than relying on their completion claims.
