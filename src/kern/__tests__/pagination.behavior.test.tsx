import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { Pagination, KernProvider } from '../index'

test('clamps an out-of-range page', () => {
  const change = vi.fn()
  render(<KernProvider locale="zh-CN"><Pagination page={99} pageSize={10} total={100} onPageChange={change} aria-label="分页" /></KernProvider>)
  expect(change).toHaveBeenCalledWith(10)
  expect(screen.getByRole('button', { name: '第 10 页' })).toHaveAttribute('aria-current', 'page')
})

test('boundary buttons disable and page buttons report', () => {
  const change = vi.fn()
  render(<KernProvider locale="zh-CN"><Pagination page={1} pageSize={10} total={30} onPageChange={change} aria-label="分页" /></KernProvider>)
  expect(screen.getByRole('button', { name: '上一页' })).toBeDisabled()
  fireEvent.click(screen.getByRole('button', { name: '第 2 页' }))
  expect(change).toHaveBeenCalledWith(2)
  expect(screen.getByRole('navigation', { name: '分页' })).toBeInTheDocument()
})
