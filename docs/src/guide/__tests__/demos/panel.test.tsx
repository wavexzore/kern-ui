import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/panel/basic.demo'

test('panel renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
