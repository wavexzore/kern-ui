import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Dropdown, Trigger } from '../index'

const items = [
  { id: 'edit', label: '编辑' },
  { id: 'archive', label: '归档', disabled: true, disabledReason: '已归档' },
  { id: 'delete', label: '删除', danger: true },
]

test('click opens, Down highlights the first item', async () => {
  const user = userEvent.setup()
  render(<Dropdown trigger={<Trigger>更多</Trigger>} items={items} />)
  await user.click(screen.getByRole('button', { name: '更多' }))
  const menu = await screen.findByRole('menu')
  await waitFor(() => expect(menu).toHaveFocus())
  await user.keyboard('{ArrowDown}')
  await waitFor(() => expect(screen.getAllByRole('menuitem')[0]).toHaveAttribute('data-highlighted'))
})

test('arrow keys skip disabled items', async () => {
  const user = userEvent.setup()
  render(<Dropdown trigger={<Trigger>更多</Trigger>} items={items} />)
  await user.click(screen.getByRole('button', { name: '更多' }))
  await screen.findByRole('menu')
  await user.keyboard('{ArrowDown}{ArrowDown}')
  await waitFor(() => expect(screen.getByRole('menuitem', { name: '删除' })).toHaveFocus())
  await user.keyboard('{Home}')
  await waitFor(() => expect(screen.getByRole('menuitem', { name: '编辑' })).toHaveFocus())
})

test('typeahead matches an exact label', async () => {
  const user = userEvent.setup()
  render(<Dropdown trigger={<Trigger>更多</Trigger>} items={items} />)
  await user.click(screen.getByRole('button', { name: '更多' }))
  await screen.findByRole('menu')
  await user.keyboard('删除')
  await waitFor(() => expect(screen.getByRole('menuitem', { name: '删除' })).toHaveFocus())
})

test('Enter selects once, restores focus, Escape never selects', async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  render(<Dropdown trigger={<Trigger>更多</Trigger>} items={items} onSelect={onSelect} />)
  const trigger = screen.getByRole('button', { name: '更多' })
  await user.click(trigger)
  await screen.findByRole('menu')
  await user.keyboard('{ArrowDown}{Enter}')
  await waitFor(() => expect(onSelect).toHaveBeenCalledTimes(1))
  expect(onSelect.mock.calls[0][0].id).toBe('edit')
  await waitFor(() => expect(trigger).toHaveFocus())

  await user.click(trigger)
  await screen.findByRole('menu')
  await user.keyboard('{ArrowDown}{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
  expect(onSelect).toHaveBeenCalledTimes(1)
})

test('controlled without callback stays open after select', async () => {
  const user = userEvent.setup()
  render(<Dropdown open trigger={<Trigger>更多</Trigger>} items={items} />)
  await screen.findByRole('menu')
  await user.click(screen.getByRole('button', { name: '更多' }))
  expect(screen.getByRole('menu')).toBeInTheDocument()
})

test('visible:false is not rendered and disabledReason is described', async () => {
  const user = userEvent.setup()
  render(
    <Dropdown
      trigger={<Trigger>更多</Trigger>}
      items={[...items, { id: 'copy', label: '复制', visible: false }]}
    />,
  )
  await user.click(screen.getByRole('button', { name: '更多' }))
  await screen.findByRole('menu')
  expect(screen.queryByRole('menuitem', { name: '复制' })).not.toBeInTheDocument()
  const disabled = screen.getByRole('menuitem', { name: '归档' })
  const describedBy = disabled.getAttribute('aria-describedby')
  expect(describedBy).toBeTruthy()
  expect(document.getElementById(describedBy as string)).toHaveTextContent('已归档')
})
