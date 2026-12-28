import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/ip-list-editor/basic.demo'

test('ip-list-editor renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
