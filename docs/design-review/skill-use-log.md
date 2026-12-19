# Skill use log

This log records skills and fallback workflows actually applied to the current repair. It does not treat unavailable plugins as invoked.

## Applied

- **Systematic Debugging** (`~/.claude/skills/systematic-debugging`): reproduced the production prerender/client crash, inspected the React/Fiber dependency tree and module boundaries, traced the Next 15 + Fiber 8 incompatibility, then upgraded the compatible stack and confirmed the crash was gone.
- **Writing Plans / Executing Plans** (`~/.claude/skills/writing-plans`, `executing-plans`): worked in ordered passes: preserve Git state, repair dependency/runtime issues, implement behavior fixes, then verify production output and browser behavior.
- **Test Driven Development** (`~/.claude/skills/test-driven-development`): added browser coverage for behavior before finalizing fixes, then strengthened the hero assertion after visual inspection revealed an opacity bug missed by `toBeVisible()`.
- **Verification Before Completion** (`~/.claude/skills/verification-before-completion`): ran clean install, type check, lint, production build, production Playwright/axe suite and npm audit before preparing the commit.
- **Design Taste Frontend** (`~/.claude/skills/design-taste-frontend`) and **Design Motion Principles** (`~/.claude/skills/design-motion-principles`): preserved DIVINUM's dark editorial identity, kept section-specific cinematic motion, and repaired the headline's reveal without replacing the page with a generic template.
- **GSAP React / ScrollTrigger** (`~/.claude/skills/gsap-react`, `gsap-scrolltrigger`): retained the existing GSAP and Lenis model, removed repeated per-frame timeline setup and ensured scene animation cleanup on unmount/scene change.
- **Review Animations, Improve Animations, Find Animation Opportunities, Animation Performance, Animation Vocabulary** (`~/.claude/skills/review-animations`, `improve-animations`, `find-animation-opportunities`, `animation-performance`, `animation-vocabulary`): reviewed reveal behavior, used section-specific progression, capped canvas pixel ratio and checked the one-shot observer/timeline lifecycle.
- **Break UI / Mobile Native** (`~/.claude/skills/break-ui`, `mobile-native`): exercised widths from 320px through 2560px and inspected 390px mobile output; retained responsive navigation and reduced-motion behavior.
- **Wireframe Prototyping** (`~/.claude/skills/wireframe-prototyping`): retained the six-section information structure and made targeted interaction/visual fixes rather than adding sections.
- **Independent code review**: a reviewer checked the React/Three stack, audio lifecycle, navigation, accessibility/motion and tests. The review found the reduced-motion gap, which was then fixed and covered by a browser test.
- **Browser fallback**: inspected the live deployment and six references using the connected browser workflow; inspected local production output with desktop/mobile screenshots and Playwright. The standalone Agent Browser and Watch recording workflow were not used in this session.
- **Accessibility fallback**: ran axe-core Playwright checks against the main content for WCAG 2 and 2.1 A/AA criteria. The AccessLint plugin itself was unavailable here.

## Unavailable as callable skills in this session

- Anthropic Frontend Design, UI/UX Pro Max, AccessLint, Vercel React Best Practices, Vercel Composition Patterns and Vercel React View Transitions were not in the active skill catalog. Their relevant engineering and accessibility guidance was applied directly where possible.
- Agent Browser and Watch Skill files may exist in the user's separate Claude installation, but those native integrations were not available in this session. Browser inspection and Playwright screenshots were used instead; no frame-by-frame recording review is claimed.
- A Vercel preview could not be inspected until the branch is pushed and the preview exists.
