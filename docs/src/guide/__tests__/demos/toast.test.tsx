import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/toast/basic.demo'

test('toast renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
