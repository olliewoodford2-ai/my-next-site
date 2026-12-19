# Agent handoff

## Checkout and preserved work

- Work on branch `design-upgrade`, based on `origin/main` at `fcfe7c4`.
- The former local `main` ref was stale (`b08c092`, 14 commits behind). The latest remote implementation is the foundation for this branch.
- Before syncing, the pre-existing Phase 2 working tree and untracked files were saved as `stash@{0}` with message `Preserve pre-existing Phase 2 working tree before syncing design-upgrade with origin/main`.
- Branch `overnight-fix` still points to the prior checkout at `6f681f0`. Keep the stash and branch until the owner has reviewed the handoff.
- `screenshots/` existed as untracked material and was left untouched. It includes reference captures and opening screenshots.

## Current implementation areas

- `app/page.tsx`: DOM editorial sections, navigation, honest preview form and canvas boundary.
- `src/components/three/SceneRenderer.tsx`: client-only selection of the six existing scenes.
- `src/components/three/SceneContext.tsx`: scene activity context, separated from the Fiber import.
- `src/hooks/useSoundManager.ts`: shared opt-in audio engine and scene-sequence cleanup.
- `src/hooks/useLenis.ts`: single smooth-scroll lifecycle and reduced-motion-aware navigation.
- `tests/divinum.spec.ts`, `playwright.config.ts`: browser and axe coverage against the optimized production server.

## Run and verify

```sh
npm ci
npx tsc --noEmit
npm run lint
npm run build
npm run test:e2e
npm audit
```

`npm run test:e2e` builds the production output and starts `next start` for browser tests. Localhost binding may require the approved sandbox proxy in this environment. Node is 20.18.0; clean install emits an engine warning for nested `eslint-visitor-keys`, though checks pass.

## Finish steps

1. Complete final checks and commit only source, docs and intended test files.
2. Push `design-upgrade` (never `main`) and inspect the Vercel preview deployment.
3. Test the preview on desktop and mobile, including canvas rendering, project links, sound opt-in and contact copy.
4. Ask the owner for approved Maison Aurelle and Private Aviation screenshots and font license records if they are available elsewhere.
5. Do not merge or deploy to production without separate authorization.
