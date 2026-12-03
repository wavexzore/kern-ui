import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '../../guide/demos/text-area/basic.demo'

test('textarea renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
