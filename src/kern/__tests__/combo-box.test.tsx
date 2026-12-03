import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '../../guide/demos/combo-box/basic.demo'

test('select renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
