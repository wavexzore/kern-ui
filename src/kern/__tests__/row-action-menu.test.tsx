import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '../../guide/demos/row-action-menu/basic.demo'

test('row-actions renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
