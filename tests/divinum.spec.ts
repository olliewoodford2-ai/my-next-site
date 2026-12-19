import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (error) => console.error('PAGE ERROR:', error.stack ?? error.message))
})

test('the opening message is visible without scrolling', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'We make meaning move.' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'We make meaning move.' })).toHaveCSS('opacity', '1')
})

test('reduced motion keeps content visible and removes the animated canvas', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'We make meaning move.' })).toHaveCSS('opacity', '1')
  await expect(page.locator('.fixed.inset-0.z-0').first()).toBeHidden()
  await page.getByRole('button', { name: 'Jump to The Finale' }).click()
  await expect(page.getByRole('button', { name: 'Jump to The Finale' })).toHaveAttribute('aria-current', 'step')
})

test('audio stays off until the visitor uses the sound control', async ({ page }) => {
  await page.addInitScript(() => {
    const AudioContextConstructor = window.AudioContext
    ;(window as Window & { __audioContextCount?: number }).__audioContextCount = 0
    window.AudioContext = class extends AudioContextConstructor {
      constructor(...args: ConstructorParameters<typeof AudioContextConstructor>) {
        super(...args)
        ;(window as Window & { __audioContextCount?: number }).__audioContextCount! += 1
      }
    }
  })

  await page.goto('/')
  await page.mouse.move(180, 160)
  await expect.poll(() => page.evaluate(() => (window as Window & { __audioContextCount?: number }).__audioContextCount)).toBe(0)

  await page.getByRole('button', { name: 'Unmute sound' }).click()
  await expect(page.getByRole('button', { name: 'Mute sound' })).toHaveAttribute('aria-pressed', 'false')
  await expect.poll(() => page.evaluate(() => (window as Window & { __audioContextCount?: number }).__audioContextCount)).toBe(1)
})

test('every section and project link is present', async ({ page }) => {
  await page.goto('/')
  for (const id of ['studio', 'services', 'work', 'ventures', 'enquiries']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }

  await expect(page.getByRole('link', { name: /Maison Aurelle/ }).first()).toHaveAttribute('href', /Maison-Aurelle/)
  await expect(page.getByRole('link', { name: /Private Aviation/ }).first()).toHaveAttribute('href', /demo-private-aviation-website/)
})

test('scene navigation works in both directions', async ({ page }) => {
  await page.goto('/')
  const finale = page.getByRole('button', { name: 'Jump to The Finale' })
  const opening = page.getByRole('button', { name: 'Jump to The Opening' })

  await finale.click()
  await expect(finale).toHaveAttribute('aria-current', 'step')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
  const finaleScrollY = await page.evaluate(() => window.scrollY)

  await opening.click()
  await expect(opening).toHaveAttribute('aria-current', 'step')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(finaleScrollY)
})

test('the page has no automated axe accessibility violations', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page })
    .include('main')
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

test('the enquiry form reports its preview-only behavior honestly', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Name').fill('Studio Test')
  await page.getByLabel('Email').fill('test@example.com')
  await page.getByLabel('Tell us what you are building').fill('A test project brief.')
  await page.getByRole('button', { name: /Test enquiry flow/ }).click()
  await expect(page.getByRole('status')).toContainText('no message was sent or stored')
})

test('the layout has no horizontal overflow from 320px to 2560px', async ({ page }) => {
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
