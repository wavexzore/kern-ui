import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/popover/basic.demo'

test('popover renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
