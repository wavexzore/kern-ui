import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { AsyncComboBox, KernProvider } from '../index'

const options = [{ value: 'a', label: '缓存项' }]

function Harness({ onValueChange }: { onValueChange?: (v: string) => void }) {
  const [value, setValue] = useState('a')
  return (
    <KernProvider locale="zh-CN">
      <AsyncComboBox
        value={value}
        onValueChange={(next) => { setValue(next); onValueChange?.(next) }}
        defaultOptions={options}
        loadOptions={async () => []}
        clearable
        placeholder="可清空"
        aria-label="异步选择"
      />
    </KernProvider>
  )
}

test('clear control matches combo-box pattern and removes value on click', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Harness onValueChange={onValueChange} />)
  const trigger = screen.getByRole('combobox', { name: '异步选择' })
  const clear = screen.getByRole('button', { name: '清除' })
  expect(clear.tagName).toBe('SPAN')
  expect(clear).toHaveClass('kern-combo-box__clear')
  await user.click(clear)
  expect(onValueChange).toHaveBeenCalledWith('')
  expect(trigger).toHaveTextContent('可清空')
  expect(screen.queryByRole('button', { name: '清除' })).toBeNull()
})

test('clear control works with keyboard without opening the popover', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Harness onValueChange={onValueChange} />)
  const trigger = screen.getByRole('combobox', { name: '异步选择' })
  const clear = screen.getByRole('button', { name: '清除' })
  clear.focus()
  await user.keyboard('{Enter}')
  expect(onValueChange).toHaveBeenCalledWith('')
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
})
