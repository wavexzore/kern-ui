import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Demo from '@examples/file-drop-zone/basic.demo'

test('file-dropzone renders', async () => {
  const { container } = render(<Demo />)
  expect(container.firstElementChild).toBeTruthy()
})
