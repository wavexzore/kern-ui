import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/carousel/basic.demo'

test('carousel renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
