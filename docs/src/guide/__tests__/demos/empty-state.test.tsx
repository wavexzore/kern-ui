import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/empty-state/basic.demo'

test('empty-state renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
