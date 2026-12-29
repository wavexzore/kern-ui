import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/input-number/basic.demo'

test('input-number renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
