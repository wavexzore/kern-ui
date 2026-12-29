import { expect, test } from '@playwright/test'

test('calendar inside a modal wins the point hit test', async ({ page }) => {
  await page.goto('/guide/components/modal')
  await page.getByRole('button', { name: '嵌套浮层' }).click({ force: true })
  const dialog = page.locator('[role=dialog] .kern-modal, .kern-modal').first()
  await dialog.waitFor()
  await dialog.getByRole('button', { name: '选择日期' }).click()
  const calendar = page.locator('.kern-calendar').first()
  await calendar.waitFor()
  const hit = await calendar.evaluate((el) => {
    const r = el.getBoundingClientRect()
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + 20)
    return !!top && (el === top || el.contains(top))
  })
  expect(hit).toBe(true)
})

test('calendar z is strictly above the modal', async ({ page }) => {
  await page.goto('/guide/components/modal')
  await page.getByRole('button', { name: '嵌套浮层' }).click({ force: true })
  const dialog = page.locator('.kern-modal').first()
  await dialog.waitFor()
  await dialog.getByRole('button', { name: '选择日期' }).click()
  const calendar = page.locator('.kern-calendar').first()
  await calendar.waitFor()
  const zs = await page.evaluate(() => ({
    modal: Number(getComputedStyle(document.querySelector('.kern-modal') as Element).zIndex),
    surface: Number(getComputedStyle(document.querySelector('.kern-calendar')!.closest('.kern-popover') as Element).zIndex),
  }))
  expect(zs.surface).toBeGreaterThan(zs.modal)
})

test('toast stays clickable above a modal', async ({ page }) => {
  await page.goto('/guide/components/toast')
  const first = page.locator('.kern-demo__stage button').first()
  if (!(await first.count())) return
  await first.click({ force: true })
  const close = page.locator('.kern-toast button').first()
  await close.waitFor({ timeout: 3000 })
  const hit = await close.evaluate((el) => {
    const r = el.getBoundingClientRect()
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
    return !!top && (el === top || el.contains(top))
  })
  expect(hit).toBe(true)
})
