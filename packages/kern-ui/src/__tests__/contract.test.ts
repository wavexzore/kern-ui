import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, test } from 'vitest'
import { registry } from '../registry'

const read = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8')
const core = JSON.parse(read('../../../../tokens/core.json')) as { tokens: Array<{ name: string }> }
const tokenNames = new Set(core.tokens.map((t) => t.name))
const cssLines = read('../kern.css').split('\n')

// 按选择器列表逐项比对，避免 `.kern-bulk-action-bar .kern-trigger` 这类下游覆盖被误算进来
const selectorMembers = (line: string) => line.slice(0, line.indexOf('{')).split(',').map((s) => s.trim())
const usesSelector = (line: string, selector: string) => selectorMembers(line).some((member) => member.startsWith(selector))

const withContract = registry.filter((entry) => entry.contract)

describe('组件契约', () => {
  test('每个组件都必须有契约', () => {
    expect(withContract.map((e) => e.slug).sort()).toEqual(registry.map((e) => e.slug).sort())
  })

  for (const entry of withContract) {
    const contract = entry.contract!

    describe(entry.slug, () => {
      test('spec 指向存在的规范文件', () => {
        const path = contract.spec.split('#')[0]
        expect(read(`../../../../${path}`).length).toBeGreaterThan(0)
      })

      test('状态以 default 起手，交互件必须声明 focus-visible 与 disabled', () => {
        const ids = contract.states.map((s) => s.id)
        expect(ids[0]).toBe('default')
        if (entry.interactive) {
          expect(ids).toEqual(expect.arrayContaining(['focus-visible', 'disabled']))
        }
      })

      test('每个状态都带双语说明', () => {
        for (const state of contract.states) {
          expect(state.note.zh.trim().length, `${state.id} zh`).toBeGreaterThan(0)
          expect(state.note.en.trim().length, `${state.id} en`).toBeGreaterThan(0)
        }
      })

      test('状态选择器能在 kern.css 原文命中', () => {
        for (const state of contract.states) {
          for (const selector of state.selectors) {
            expect(cssLines.some((line) => line.includes("{") && usesSelector(line, selector)), selector).toBe(true)
          }
        }
      })

      test('引用的 token 都在单一真相源里', () => {
        const used = new Set([...contract.tokens, ...contract.states.flatMap((s) => s.tokens)])
        for (const token of used) expect(tokenNames.has(token), token).toBe(true)
      })

      test('状态 token 是组件 token 的子集', () => {
        const allowed = new Set<string>(contract.tokens)
        for (const state of contract.states) {
          for (const token of state.tokens) expect(allowed.has(token), `${state.id}: ${token}`).toBe(true)
        }
      })

      test('样式里出现的 token 都在白名单内', () => {
        const selectors = contract.states.flatMap((s) => s.selectors)
        const allowed = new Set<string>(contract.tokens)
        const leaked: Array<[string, string]> = []
        for (const line of cssLines) {
          if (!line.includes("{") || !selectors.some((s) => usesSelector(line, s))) continue
          for (const hit of line.matchAll(/var\((--[a-z0-9-]+)\)/g)) {
            // --radix-* 是组件内部尺寸变量，不属于设计 token
            if (!allowed.has(hit[1]) && !hit[1].startsWith('--radix-')) leaked.push([hit[1], line.slice(0, 60)])
          }
        }
        expect(leaked).toEqual([])
      })

      test('禁止项非空', () => {
        expect(contract.forbidden.length).toBeGreaterThan(0)
        for (const item of contract.forbidden) expect(item.zh.length * item.en.length).toBeGreaterThan(0)
      })
    })
  }
})
