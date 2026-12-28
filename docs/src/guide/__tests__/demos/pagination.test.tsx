import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/pagination/basic.demo'

test('pagination renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
