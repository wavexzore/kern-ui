import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/menu/basic.demo'

test('menu renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
