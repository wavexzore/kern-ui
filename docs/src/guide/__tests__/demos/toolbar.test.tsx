import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/toolbar/basic.demo'

test('toolbar renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
