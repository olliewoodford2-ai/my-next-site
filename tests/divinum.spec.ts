import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('the opening clearly introduces DIVINUM and offers a route into the work', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /We make digital feel like something/ })).toBeVisible()
  await expect(page.getByText(/independent creative studio shaping identities and digital experiences/)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Explore selected work' })).toHaveAttribute('href', '#work')
  await page.screenshot({ path: 'screenshots/visual-qa/desktop-opening.png' })
})

test('the project film scrubs between full-frame studies and reverses cleanly', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const film = page.locator('.project-film')
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto'
    const element = document.querySelector('.project-film')!
    window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY)
  })
  await expect(film).toBeVisible()
  const geometry = await film.boundingBox()
  expect(geometry?.width).toBeGreaterThanOrEqual(1438)
  expect(geometry?.height).toBeGreaterThanOrEqual(898)
  await page.screenshot({ path: 'screenshots/visual-qa/desktop-aurelle.png' })
  await page.evaluate(async () => {
    const stage = document.querySelector<HTMLElement>('.project-film')!
    let steps = 0
    while (Number(stage.dataset.storyProgress ?? 0) < 0.54 && steps++ < 160) {
      window.scrollBy(0, 32)
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
    }
  })
  const progress = Number(await film.getAttribute('data-story-progress'))
  expect(progress).toBeGreaterThanOrEqual(0.54)
  expect(progress).toBeLessThan(0.57)
  const midpoint = await page.locator('.project-slide').evaluateAll((slides) => slides.map((slide) => ({
    opacity: Number(getComputedStyle(slide).opacity),
    copyOpacity: Number(getComputedStyle(slide.querySelector('.project-slide__copy')!).opacity),
  })))
  expect(midpoint[0].opacity).toBeGreaterThan(0.1)
  expect(midpoint[0].opacity).toBeLessThan(0.9)
  expect(midpoint[1].opacity).toBeGreaterThan(0.1)
  expect(midpoint[1].opacity).toBeLessThan(0.9)
  expect(Math.max(...midpoint.map(({ copyOpacity }) => copyOpacity))).toBeLessThan(0.1)
  await page.screenshot({ path: 'screenshots/visual-qa/desktop-project-transition.png' })
  await page.evaluate(async () => {
    const stage = document.querySelector<HTMLElement>('.project-film')!
    let steps = 0
    while (Number(stage.dataset.storyProgress ?? 0) < 0.94 && steps++ < 160) {
      window.scrollBy(0, 32)
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
    }
  })
  await expect(page.getByRole('heading', { name: 'FLYGHT' })).toBeVisible()
  await page.screenshot({ path: 'screenshots/visual-qa/desktop-project-film.png' })
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(page.getByRole('heading', { name: /We make digital feel like something/ })).toBeVisible()

})

test('reduced motion leaves every project chapter available without pinning', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /We make digital feel like something/ })).toBeVisible()
  await expect(page.locator('.project-film__track')).toBeVisible()
  await expect(page.locator('.project-film__track')).toHaveCSS('transform', 'none')
})

test('the mobile menu is keyboard operable and removes closed links from interaction', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const toggle = page.getByRole('button', { name: 'Open navigation menu' })
  const mobileNav = page.getByRole('navigation', { name: 'Mobile navigation' })
  await expect(toggle).toBeVisible()
  await page.screenshot({ path: 'screenshots/visual-qa/mobile-opening.png' })
  await expect(mobileNav).toBeHidden()
  await toggle.click()
  await expect(page.getByRole('link', { name: /01 Work/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await expect(mobileNav).toBeHidden()
  await page.locator('.project-slide--aurelle').scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'screenshots/visual-qa/mobile-project-film.png' })
})

test('project studies are accurately labeled and link to their live pages', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Maison Aurelle' })).toBeVisible()
  await expect(page.getByText('A fictional maison', { exact: false })).toBeVisible()
  await expect(page.getByRole('link', { name: /Enter the world/ }).nth(0)).toHaveAttribute('href', /Maison-Aurelle/)
  await expect(page.locator('.project-slide--flyght h3')).toHaveText('FLYGHT')
  await expect(page.locator('.project-slide--flyght .project-slide__type')).toContainText('A speculative study')
  await expect(page.locator('.project-slide--flyght a')).toHaveAttribute('href', /demo-private-aviation-website/)
})

test('enquiries open the real studio email address', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: /studio@divinum\.studio/ })).toHaveAttribute('href', /mailto:studio@divinum\.studio/)
})

test('the full document has no automated axe accessibility violations', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()

  expect(results.violations.map(({ id, impact, description, nodes }) => ({
    id,
    impact,
    description,
    summary: nodes.map(({ failureSummary }) => failureSummary),
    elements: nodes.map(({ target }) => target),
  }))).toEqual([])
})

test('the page has no horizontal overflow from narrow phone to ultra-wide desktop', async ({ page }) => {
  await page.goto('/')

  for (const width of [320, 390, 768, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 })
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }))
    expect(dimensions.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1)
  }
})
