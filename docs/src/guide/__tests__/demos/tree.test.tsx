import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/tree/basic.demo'

test('tree renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
