import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/multi-combo-box/basic.demo'

test('multi-select renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
