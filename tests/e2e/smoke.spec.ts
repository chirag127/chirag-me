import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const PAGES = ['/me/', '/me/work/', '/me/library/', '/me/profile/', '/me/now/', '/me/sign-in/', '/me/networth/']

for (const path of PAGES) {
  test(`${path} loads without page errors`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    const response = await page.goto(path)
    expect(response?.ok()).toBe(true)
    await expect(page.locator('main#main')).toBeVisible()
    expect(errors).toEqual([])
  })
}

test('theme follows the stored choice before paint, and the system setting by default', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/me/')
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)

  await page.addInitScript(() => localStorage.setItem('theme', 'light'))
  await page.goto('/me/')
  await expect(page.locator('html')).not.toHaveClass(/\bdark\b/)
})

test('theme menu switches to dark and remembers it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/me/')
  await page.getByRole('button', { name: 'Theme' }).or(page.locator('summary[aria-label="Theme"]')).first().click()
  await page.locator('[data-theme-choice="dark"]').click()
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
})

test('no ads and no trackers in the static HTML', async ({ request }) => {
  const html = await (await request.get('/me/')).text()
  expect(html).not.toMatch(/adsbygoogle|pagead2|clarity\.ms|googletagmanager/)
})

test('net worth page ships no figures', async ({ request }) => {
  const html = await (await request.get('/me/networth/')).text()
  expect(html).not.toMatch(/₹\s?\d/)
  const data = await request.get('/me/data/networth.json')
  expect(data.status()).toBe(404)
})

for (const scheme of ['light', 'dark'] as const) {
  test(`home has no serious accessibility violations (${scheme})`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: scheme })
    await page.goto('/me/')
    await page.screenshot({ path: info.outputPath(`home-${scheme}.png`), fullPage: false })
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    const bad = result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(bad.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([])
  })
}
