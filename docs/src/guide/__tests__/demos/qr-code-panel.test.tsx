import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/qr-code-panel/basic.demo'

test('qr-code-panel renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
