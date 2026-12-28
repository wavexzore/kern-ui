import { expect, test } from 'vitest'
import { registry } from '../registry'

test('registry invariants', () => {
  expect(registry).toHaveLength(34)
  expect(registry.every((e) => e.status === 'stable')).toBe(true)
  expect(new Set(registry.map((e) => e.slug)).size).toBe(34)
  for (const e of registry) expect(e.api.props.length).toBeGreaterThan(0)
})
