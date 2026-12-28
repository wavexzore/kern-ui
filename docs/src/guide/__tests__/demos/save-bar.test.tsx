import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/save-bar/basic.demo'

test('save-bar renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
