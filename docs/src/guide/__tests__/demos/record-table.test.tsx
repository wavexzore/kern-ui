import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/record-table/basic.demo'

test('data-table renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
