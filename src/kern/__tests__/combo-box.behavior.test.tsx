import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test } from 'vitest'
import { ComboBox, KernProvider } from '../index'

const options = [{ value: 'a', label: '选项 A' }, { value: 'b', label: '选项 B' }]

function Harness() {
  const [value, setValue] = useState('a')
  return <KernProvider locale="zh-CN"><ComboBox options={options} value={value} onValueChange={setValue} clearable placeholder="请选择" aria-label="选择" /></KernProvider>
}

test('selects with the keyboard', async () => {
  const user = userEvent.setup()
  render(<KernProvider locale="zh-CN"><ComboBox options={options} aria-label="选择" /></KernProvider>)
  const trigger = screen.getByRole('combobox', { name: '选择' })
  await user.click(trigger)
  await user.keyboard('{ArrowDown}{Enter}')
  expect(trigger).toHaveTextContent('选项 A')
})

test('clear button empties the value', async () => {
  const user = userEvent.setup()
  render(<Harness />)
  const trigger = screen.getByRole('combobox')
  await user.click(screen.getByRole('button', { name: '清除' }))
  expect(trigger).toHaveTextContent('请选择')
})
