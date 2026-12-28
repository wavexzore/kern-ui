import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { DateField, KernProvider } from '../index'

test('range preset emits both ends', async () => {
  const change = vi.fn()
  render(<KernProvider locale="zh-CN"><DateField mode="range" aria-label="日期范围" onChange={change} presets={[{ label: '近 7 天', from: '2026-11-26', to: '2026-12-02' }]} /></KernProvider>)
  fireEvent.click(screen.getByRole('button', { name: '选择日期' }))
  fireEvent.click(await screen.findByRole('button', { name: '近 7 天' }))
  expect(change).toHaveBeenCalledWith({ from: '2026-11-26', to: '2026-12-02' })
  expect(screen.getByRole('textbox', { name: '日期范围' })).toHaveValue('2026-11-26 ~ 2026-12-02')
})

test('single mode accepts typed ISO dates', () => {
  const change = vi.fn()
  render(<KernProvider locale="zh-CN"><DateField aria-label="日期" onChange={change} /></KernProvider>)
  fireEvent.change(screen.getByRole('textbox', { name: '日期' }), { target: { value: '2026-12-02' } })
  expect(change).toHaveBeenCalledWith('2026-12-02')
})

test('calendar uses project calendar class and provider locale', async () => {
  render(<KernProvider locale="zh-CN"><DateField value="2026-12-02" aria-label="日期" /></KernProvider>)
  fireEvent.click(screen.getByRole('button', { name: '选择日期' }))
  const grid = await screen.findByRole('grid')
  expect(grid.closest('.kern-calendar')).toBeTruthy()
  expect(screen.getByText('2026年12月')).toBeInTheDocument()
})
