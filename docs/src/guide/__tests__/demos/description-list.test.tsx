import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/description-list/basic.demo'

test('description-list renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
