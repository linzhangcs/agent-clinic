import { expect, test } from '@playwright/test'

test('presents the home page without console errors or horizontal overflow', async ({
  page,
}) => {
  const consoleErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })

  await page.goto('/')

  await expect(
    page.getByRole('heading', { level: 1, name: 'AgentClinic' }),
  ).toBeVisible()
  await expect(
    page.getByText(/helps AI agents get relief from the humans they support/i),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { level: 3, name: 'AI agents' }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { level: 3, name: 'Clinic staff' }),
  ).toBeVisible()
  await expect(page.locator('main')).toHaveCount(1)
  await expect(page.locator('h1')).toHaveCount(1)

  const hasHorizontalOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  )
  expect(hasHorizontalOverflow).toBe(false)
  expect(consoleErrors).toEqual([])
})
