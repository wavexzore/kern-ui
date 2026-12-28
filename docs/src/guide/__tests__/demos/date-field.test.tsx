import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/date-field/basic.demo'

test('date-picker renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
