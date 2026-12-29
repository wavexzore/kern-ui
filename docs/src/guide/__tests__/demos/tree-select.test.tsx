import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/tree-select/basic.demo'

test('tree-select renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
