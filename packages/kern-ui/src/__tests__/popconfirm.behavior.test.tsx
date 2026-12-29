import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Popconfirm, Trigger } from '../index'

test('opening focuses cancel and Tab cycles inside the actions', async () => {
  const user = userEvent.setup()
  render(<Popconfirm title="确认删除？" trigger={<Trigger>删除</Trigger>} />)
  await user.click(screen.getByRole('button', { name: '删除' }))
  await screen.findByRole('alertdialog')
  await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus())
  await user.tab()
  await waitFor(() => expect(screen.getByRole('button', { name: 'OK' })).toHaveFocus())
  await user.tab()
  await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus())
})

test('Escape cancels without confirming', async () => {
  const user = userEvent.setup()
  const onConfirm = vi.fn()
  render(<Popconfirm title="确认删除？" onConfirm={onConfirm} trigger={<Trigger>删除</Trigger>} />)
  await user.click(screen.getByRole('button', { name: '删除' }))
  await screen.findByRole('alertdialog')
  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
  expect(onConfirm).not.toHaveBeenCalled()
})

test('confirm settles once even under a double click', async () => {
  const onConfirm = vi.fn(() => new Promise<void>((r) => setTimeout(r, 20)))
  render(<Popconfirm title="确认删除？" confirmText="确认删除" onConfirm={onConfirm} trigger={<Trigger>删除</Trigger>} />)
  fireEvent.click(screen.getByRole('button', { name: '删除' }))
  await screen.findByRole('alertdialog')
  const confirm = screen.getByRole('button', { name: '确认删除' })
  fireEvent.click(confirm)
  fireEvent.click(confirm)
  await waitFor(() => expect(onConfirm).toHaveBeenCalledTimes(1))
  await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
})

test('busy keeps the panel open on outside click, Esc still cancels', async () => {
  const user = userEvent.setup()
  render(<><Popconfirm title="确认删除？" busy trigger={<Trigger>删除</Trigger>} /><button type="button">外部</button></>)
  await user.click(screen.getByRole('button', { name: '删除' }))
  await screen.findByRole('alertdialog')
  await new Promise((r) => setTimeout(r, 20))
  await user.click(screen.getByRole('button', { name: '外部' }))
  expect(screen.getByRole('alertdialog')).toBeInTheDocument()
  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
})
