import { expect, test } from '@playwright/test'
import { seedApp } from './helpers'

test('privacy policy renders with technical data-handling detail', async ({ page }) => {
  await seedApp(page, { auth: false })
  await page.goto('/privacy')

  await expect(
    page.getByRole('heading', { level: 1, name: 'Privacy Policy' }),
  ).toBeVisible()
  await expect(page.getByText('Neon Postgres').first()).toBeVisible()
  await expect(page.getByText('Google Fonts').first()).toBeVisible()
  await expect(page.getByText('gpa_session').first()).toBeVisible()
  await expect(page.getByText('mcmstack@gmail.com').first()).toBeVisible()
})

test('terms and conditions render with governing law', async ({ page }) => {
  await seedApp(page, { auth: false })
  await page.goto('/terms')

  await expect(
    page.getByRole('heading', { level: 1, name: 'Terms and Conditions' }),
  ).toBeVisible()
  await expect(page.getByText('Sri Lanka').first()).toBeVisible()
})

test('legal links are visible on the landing page', async ({ page }) => {
  await seedApp(page, { auth: false })
  await page.goto('/')

  const privacy = page.getByRole('link', { name: 'Privacy Policy' }).first()
  const terms = page.getByRole('link', { name: 'Terms' }).first()
  await expect(privacy).toBeVisible()
  await expect(terms).toBeVisible()

  await privacy.click()
  await expect(page).toHaveURL(/\/privacy$/)
})
