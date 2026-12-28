import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/radio-group/basic.demo'

test('radio renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
