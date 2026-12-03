import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '../../guide/demos/check-box/basic.demo'

test('checkbox renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
