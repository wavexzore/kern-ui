import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/breadcrumb/basic.demo'

test('breadcrumb renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
