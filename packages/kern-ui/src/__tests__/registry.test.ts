import { expect, test } from 'vitest'
import { registry } from '../registry'
import { COMPONENTS } from '../../../../docs/scripts/counts'

test('registry invariants', () => {
  expect(registry).toHaveLength(COMPONENTS)
  expect(registry.every((e) => e.status === 'stable')).toBe(true)
  expect(new Set(registry.map((e) => e.slug)).size).toBe(COMPONENTS)
  for (const e of registry) expect(e.api.props.length).toBeGreaterThan(0)
})
