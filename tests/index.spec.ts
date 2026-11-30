import { expect, test } from '@nuxt/test-utils/playwright'

test('home page', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Nuxt site template' })).toBeVisible()
  await expect(page.getByText('Hello, world!')).toBeVisible()

  await expect(page).toHaveScreenshot()
})

test('greeting api', async ({ page }) => {
  const response = await page.goto('/api/hello?name=Nuxt')

  expect(response?.status()).toBe(200)
  expect(await response?.json()).toEqual({ message: 'Hello, Nuxt!' })
})

test('og image for home page', async ({ page }) => {
  await page.goto('/')

  const ogImage = await page.locator('meta[property="og:image"]').first().getAttribute('content')
  const url = new URL(ogImage!)
  expect(url.pathname).toMatch(/^\/_og\//)

  const response = await page.goto(url.pathname)
  expect(response?.status()).toBe(200)
  expect(response?.headers()['content-type']).toContain('image/png')

  await expect(page).toHaveScreenshot()
})
