import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '../../guide/demos/inline-alert/basic.demo'

test('alert renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
