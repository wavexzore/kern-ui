import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/dropdown/basic.demo'

test('dropdown renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
