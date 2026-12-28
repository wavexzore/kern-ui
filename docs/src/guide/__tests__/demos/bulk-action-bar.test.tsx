import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/bulk-action-bar/basic.demo'

test('bulk-bar renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
