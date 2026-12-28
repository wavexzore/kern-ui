import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/trigger/basic.demo'

test('button renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
