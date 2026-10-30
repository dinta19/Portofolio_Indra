import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('CV content, experience disclosures, project dialog, contacts and download', async ({ page, request }) => {
  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Detail kecil.')
  await expect(page.locator('.hero-art')).toBeVisible()
  expect(await page.locator('.hero-art').evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true)
  await expect(page.locator('.experience-item')).toHaveCount(4)
  await expect(page.locator('.project-card')).toHaveCount(2)
  await expect(page.locator('#job-peruri')).toBeVisible()
  const oldJob = page.locator('.experience-item').nth(1)
  await oldJob.getByRole('button').click()
  await expect(oldJob.locator('.job-details')).toBeVisible()
  await oldJob.getByRole('button').click()
  await expect(oldJob.locator('.job-details')).toBeHidden()
  const projectButton = page.locator('.project-link').first()
  await projectButton.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('dialog')).toContainText('Mr.Laundry')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(projectButton).toBeFocused()
  await expect(page.locator('a[href="mailto:indrafataa19@gmail.com"]').first()).toHaveAttribute('href', 'mailto:indrafataa19@gmail.com')
  await expect(page.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute('href', 'https://www.linkedin.com/in/indra-fata-109920285/')
  const cv = await request.get('/CV-Muhammad-Indra-Fata-QA.pdf')
  expect(cv.ok()).toBe(true)
  expect((await cv.body()).subarray(0, 4).toString()).toBe('%PDF')
  await expect(page.getByRole('link', { name: 'Unduh CV' })).toHaveAttribute('download', '')
  expect(runtimeErrors).toEqual([])
})

test('language, theme and email copy persist and work', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Small details.')
  await expect(page.locator('.education-card')).toContainText('3.74')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: 'Copy email address' }).click()
  await expect(page.getByRole('status')).toHaveText('Email copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('indrafataa19@gmail.com')
})

test('mobile navigation and both languages fit small screens', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Buka navigasi' }).click()
  await expect(page.locator('#mobile-nav')).toBeVisible()
  await page.locator('#mobile-nav').getByRole('link', { name: 'Proyek' }).click()
  await expect(page.locator('#mobile-nav')).toHaveCount(0)
  await expect(page).toHaveURL(/#projects$/)
  for (const lang of ['id', 'en']) {
    await page.getByRole('button', { name: lang.toUpperCase(), exact: true }).click()
    for (const width of [320, 360, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 850 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${lang} overflow at ${width}px`).toBe(true)
    }
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({ path: 'tmp/qa/mobile-english.png', fullPage: true })
})

test('light and dark modes pass accessibility checks and reduced motion is respected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.hero-art')).toHaveCSS('animation-name', 'none')
  for (const theme of ['light', 'dark']) {
    await page.evaluate((selected) => document.documentElement.dataset.theme = selected, theme)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(results.violations.map(({ id, nodes }) => ({ id, elements: nodes.map((node) => node.target) }))).toEqual([])
    await page.screenshot({ path: `tmp/qa/desktop-${theme}.png`, fullPage: true })
  }
  await page.locator('.project-link').first().click()
  const modalResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(modalResults.violations.map(({ id }) => id)).toEqual([])
})

test('default motion and anchor targets are present', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  expect(await page.locator('.hero-art').evaluate((el) => getComputedStyle(el).animationName)).toBe('levitate')
  const missingTargets = await page.locator('a[href^="#"]').evaluateAll((links) => links.map((a) => a.getAttribute('href')).filter((href) => !document.getElementById(href.slice(1))))
  expect(missingTargets).toEqual([])
  await expect(page.locator('body')).not.toContainText('undefined')
})
