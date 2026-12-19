# Engineering decisions

## 2026-12-19

### Continue from current GitHub main

The local `main` was 14 commits behind the live GitHub implementation. Create `design-upgrade` from the fetched remote head (`fcfe7c4`) and preserve the prior local tree in a stash plus `overnight-fix` branch. Do not discard either until the owner reviews it.

### Upgrade the supported rendering stack together

Next 14 was out of support and the dependency audit showed production advisories. Move to patched Next 15.5.31 and align React 19.3.1 with Fiber 9.8.2, Drei 10.7.9 and postprocessing 3.2.2. Next 15's App Router runtime uses React 19 internals; Fiber 8 expects React 18 internals, which caused the `ReactCurrentBatchConfig` browser crash. The aligned stack passes production build and browser checks.

### Keep the 3D system client-only

R3F scene modules are loaded behind a no-SSR dynamic boundary. This keeps renderer internals out of server prerendering while preserving the existing Opening, Hero, Genesis, Oracle, Afterimage and Finale scenes.

### Make audio explicit and bounded

Audio begins muted and creates one shared context only after a visitor activates the sound control. Abort controllers and oscillator cleanup prevent scene tones from continuing after navigation.

### Respect reduced motion and keep form claims honest

For `prefers-reduced-motion`, keep DOM content visible, remove the decorative canvas and make scene navigation immediate. Since there is no contact endpoint, the form clearly describes its local preview behavior and does not pretend to transmit or store submissions.

### Do not fabricate project captures or font rights

No project-specific capture assets or font license records were found in this checkout. Keep the current clearly illustrative mockups and live project links until approved captures are supplied; confirm font rights before commercial release.
