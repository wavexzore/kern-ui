import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { FormField, TextField, KernProvider } from '../index'

test('FormField wires label, hint and error to the control', () => {
  render(<KernProvider locale="zh-CN"><FormField label="邮箱" hint="工作邮箱" error="格式不正确" required><TextField /></FormField></KernProvider>)
  const input = screen.getByRole('textbox', { name: /邮箱/ })
  expect(input).toHaveAttribute('aria-invalid', 'true')
  expect(input).toHaveAttribute('aria-required', 'true')
  const describedBy = input.getAttribute('aria-describedby')
  expect(describedBy).toContain('-error')
  expect(screen.getByText('格式不正确')).toHaveAttribute('role', 'alert')
  expect(screen.getByText(/必填/)).toBeInTheDocument()
})

test('FormField group labels the group instead of the control', () => {
  render(<KernProvider locale="zh-CN"><FormField label="渠道" group><div role="radiogroup" /></FormField></KernProvider>)
  expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-labelledby')
})
