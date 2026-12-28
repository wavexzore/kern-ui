import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/skeleton/basic.demo'

test('skeleton renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
