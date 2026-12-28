import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/form-field/basic.demo'

test('field renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
