import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { contracts } from '../../packages/kern-ui/src/contracts'
import { registry } from '../../packages/kern-ui/src/registry'
import { pageRoutes } from '../src/routes/pages'

const guides = ['design-principles','tokens','typography-density','quick-start','forms','data-table','overlays-toast','accessibility','i18n','testing','contributing']

// 边界态：只看默认态会漏掉禁用/加载/错误这些真出事故的地方
const BOUNDARY = /^(disabled|loading|busy|invalid|error|readonly|read-only|danger|open)$/

type Report = { id: string; nodes: number; html: string }

async function violations(page: Page): Promise<Report[]> {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()
  return result.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => ({ id: v.id, nodes: v.nodes.length, html: v.nodes[0]?.html ?? '' }))
}

async function scan(page: Page, path: string) {
  await page.goto(path)
  await page.waitForTimeout(120)
  const first = page.locator('.kern-demo__stage button:not([disabled])').first()
  if (await first.count()) {
    await first.click({ force: true, timeout: 2000 }).catch(() => undefined)
    await page.waitForTimeout(350)
    await page.waitForFunction(() => {
      const root = document.getElementById('root')
      return !root || !root.hasAttribute('aria-hidden') || root.hasAttribute('inert')
    }, null, { timeout: 1500 }).catch(() => undefined)
    // cmdk 首次挂载会短暂 aria-busy 且列表为空，等它填好再扫
    await page.waitForFunction(() => !document.querySelector('[aria-busy="true"]'), null, { timeout: 2000 }).catch(() => undefined)
  }
  expect(await violations(page)).toEqual([])
}

// 控件级目标：契约的选择器有时挂在内部说明文字上，直接按控件更贴近真实边界
const CONTROLS = 'button, input, select, textarea, [role=button], [role=textbox], [role=switch], [role=checkbox], [role=radio], [role=combobox]'
const TEXTISH = 'input, textarea, [role=textbox], [role=combobox], [role=searchbox]'

const SURFACES = '[role=tooltip], [role=dialog], [role=alertdialog], [role=menu], [role=listbox]'

async function openSurface(page: Page, slug: string) {
  await page.goto(`/guide/components/${slug}`)
  const trigger = page.locator('.kern-demo__stage button:not([disabled])').first()
  if (!(await trigger.count())) return null
  if (slug === 'tooltip') await trigger.hover()
  else await trigger.click({ force: true })
  const surface = page.locator(SURFACES).first()
  await surface.waitFor({ state: 'visible', timeout: 4000 })
  // 400ms 的 hover 延迟与 120ms 进场都要走完，再扫
  await page.waitForTimeout(800)
  // Select 会 aria-hide #root，等 inert 落到同一节点再扫，避免 hideOthers 竞态
  await page.waitForFunction(() => {
    const root = document.getElementById('root')
    return !root || !root.hasAttribute('aria-hidden') || root.hasAttribute('inert')
  }, null, { timeout: 1500 }).catch(() => undefined)
  return surface
}

async function sweep(page: Page, slug: string) {
  const found: string[] = []
  let forced = 0
  for (const state of (contracts[slug]?.states ?? []).filter((s) => BOUNDARY.test(s.id))) {
    if (state.id === 'danger') continue
    await page.goto(`/guide/components/${slug}`)
    // 示例是懒加载的，等控件真的出现再按，别在空 stage 上扫
    const waitFor = state.id === 'invalid' || state.id === 'error' || state.id === 'readonly' ? TEXTISH : CONTROLS
    const ready = await page.waitForSelector(`.kern-demo__stage ${waitFor}`, { timeout: 4000 }).catch(() => null)
    if (!ready) continue
    // 首个控件出现 ≠ 示例渲染完（懒加载分块），等一拍再按，否则只按到半个 DOM
    await page.waitForTimeout(400)
    const applied = await page.evaluate(
      ({ controls, textish, id }) => {
        const targets = [...document.querySelectorAll(`.kern-demo__stage ${controls}`)].slice(0, 8)
          .filter((el) => !el.hasAttribute('aria-disabled') && !(el as HTMLButtonElement).disabled)
        if (!targets.length) return { n: 0, dangling: [] }
        const form = (el: Element) => el as HTMLButtonElement & HTMLInputElement
        for (const el of targets) {
          if (id === 'disabled') {
            if ('disabled' in el) form(el).disabled = true
            else el.setAttribute('aria-disabled', 'true')
          } else if (id === 'loading' || id === 'busy') {
            el.setAttribute('aria-busy', 'true')
          } else if (id === 'invalid' || id === 'error') {
            if (!el.matches(textish)) continue
            el.setAttribute('aria-invalid', 'true')
            // 示例里通常没有错误行：就地造一个再接线，验证 aria-describedby 可解析且错误色过对比度
            const stage = el.closest('.kern-demo__stage')
            let error = stage?.querySelector('.kern-form-field__error, [data-state=error], .kern-inline-alert')
            if (stage && !error) {
              error = document.createElement('p')
              error.className = 'kern-form-field__error'
              error.textContent = '示例错误'
              el.after(error)
            }
            if (error) {
              if (!error.id) error.id = `forced-error-${Math.random().toString(36).slice(2, 8)}`
              el.setAttribute('aria-describedby', error.id)
            }
          } else if (id === 'readonly' || id === 'read-only') {
            if ('readOnly' in el && el.matches('input, textarea')) form(el).readOnly = true
            else if (el.matches(textish)) el.setAttribute('aria-readonly', 'true')
          }
        }
        const dangling = [...document.querySelectorAll('.kern-demo__stage [aria-describedby]')].flatMap((node) =>
          node.getAttribute('aria-describedby')!.split(/\s+/)
            .filter((id) => !document.getElementById(id))
            .map((id) => `${node.tagName.toLowerCase()}[aria-describedby=${id}]`))
        return { n: targets.length, dangling }
      },
      { controls: CONTROLS, textish: TEXTISH, id: state.id },
    )
    if (!applied.n) continue
    forced += 1
    // axe 不查 IDREF 悬空，自己查一遍
    found.push(...applied.dangling.map((d) => `${state.id} → 悬空 describedby: ${d}`))
    found.push(...(await violations(page)).map((v) => `${state.id} → ${v.id}: ${v.nodes} ${v.html}`))
  }
  if ((contracts[slug]?.states ?? []).some((s) => s.id === 'open')) {
    const surface = await openSurface(page, slug)
    if (surface) {
      found.push(...(await violations(page)).map((v) => `open → ${v.id}: ${v.nodes} ${v.html}`))
      const name = await surface.evaluate((el) => {
        const labelledBy = el.getAttribute('aria-labelledby')
        if (labelledBy) return labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim()
        return el.getAttribute('aria-label') ?? (el.textContent ?? '').trim()
      })
      if (!name) found.push('open → surface 缺可访问名')
    }
  }
  return { found, forced }
}

// 金丝雀：扫描器本身失效时别一片绿
test('axe 能抓到已知问题', async ({ page }) => {
  await page.goto('/guide/components')
  await page.evaluate(() => {
    const img = document.createElement('img')
    img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='
    document.querySelector('.kern-content')?.append(img)
  })
  expect((await violations(page)).map((v) => v.id)).toContain('image-alt')
})

test('mobile docs drawer axe', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/guide/components')
  await page.locator('.kern-docs__menu').click()
  await page.waitForTimeout(200)
  expect(await violations(page)).toEqual([])
})

test('overview and guides axe', async ({ page }) => {
  await scan(page, '/guide/components')
  for (const g of guides) await scan(page, `/guide/${g}`)
})

for (const e of registry) {
  test(`axe ${e.slug}`, async ({ page }) => { await scan(page, `/guide/components/${e.slug}`) })
}

for (const [path] of pageRoutes) {
  test(`axe page ${path}`, async ({ page }) => { await scan(page, path) })
}

for (const e of registry) {
  const states = (contracts[e.slug]?.states ?? []).filter((s) => BOUNDARY.test(s.id))
  if (!states.length) continue
  test(`axe 边界态 ${e.slug}`, async ({ page }) => {
    const { found, forced } = await sweep(page, e.slug)
    expect(found).toEqual([])
    // 一个态都没按上去时别假装通过
    expect(forced).toBeGreaterThan(0)
  })
}
