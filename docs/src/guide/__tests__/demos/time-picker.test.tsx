import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/time-picker/basic.demo'

test('time-picker renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
