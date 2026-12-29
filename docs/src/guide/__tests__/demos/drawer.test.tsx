import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/drawer/basic.demo'

test('drawer renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
