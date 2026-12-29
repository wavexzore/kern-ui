import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/popconfirm/basic.demo'

test('popconfirm renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
