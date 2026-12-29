import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/watermark/basic.demo'

test('watermark renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
