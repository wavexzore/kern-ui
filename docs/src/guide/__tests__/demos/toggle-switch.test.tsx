import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/toggle-switch/basic.demo'

test('switch renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
