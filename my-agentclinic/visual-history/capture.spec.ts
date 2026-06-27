import { expect, test } from '@playwright/test'

const outputDirectory = process.env.VISUAL_OUTPUT_DIR

if (!outputDirectory) {
  throw new Error(
    'VISUAL_OUTPUT_DIR is required. Run captures through npm run visual:capture.',
  )
}

test('captures the AgentClinic home page', async ({ page }, testInfo) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(
    page.getByRole('heading', { level: 1, name: 'AgentClinic' }),
  ).toBeVisible()
  await expect(
    page.getByText(/helps AI agents get relief from the humans they support/i),
  ).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  await page.screenshot({
    path: `${outputDirectory}/home-${testInfo.project.name}.png`,
    animations: 'disabled',
    caret: 'hide',
    fullPage: true,
  })
})
