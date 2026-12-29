import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/timeline/basic.demo'

test('timeline renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
