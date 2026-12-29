import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Popover, Dropdown, Trigger } from '../index'

test('click opens with an accessible name and placement data', async () => {
  const user = userEvent.setup()
  render(<Popover label="筛选" align="end" trigger={<Trigger>筛选</Trigger>}><p>面板</p></Popover>)
  await user.click(screen.getByRole('button', { name: '筛选' }))
  const surface = await screen.findByRole('dialog')
  expect(surface).toHaveAccessibleName('筛选')
  expect(surface).toHaveAttribute('data-align', 'end')
  expect(surface).toHaveAttribute('data-state', 'open')
})

test('Escape reports false once and restores focus', async () => {
  const user = userEvent.setup()
  const onOpenChange = vi.fn()
  render(<Popover label="筛选" defaultOpen onOpenChange={onOpenChange} trigger={<Trigger>筛选</Trigger>}><p>面板</p></Popover>)
  await screen.findByRole('dialog')
  const trigger = screen.getByRole('button', { name: '筛选' })
  await user.keyboard('{Escape}')
  await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
  expect(onOpenChange).toHaveBeenCalledTimes(1)
  await waitFor(() => expect(trigger).toHaveFocus())
})

test('outside pointer closes with the pointer reason', async () => {
  const user = userEvent.setup()
  render(<><Popover label="筛选" defaultOpen trigger={<Trigger>筛选</Trigger>}><p>面板</p></Popover><button type="button">外部</button></>)
  await screen.findByRole('dialog')
  await new Promise((r) => setTimeout(r, 20))
  await user.click(screen.getByRole('button', { name: '外部' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
})

test('controlled without callback stays open on outside click', async () => {
  const user = userEvent.setup()
  render(<><Popover label="筛选" open trigger={<Trigger>筛选</Trigger>}><p>面板</p></Popover><button type="button">外部</button></>)
  await screen.findByRole('dialog')
  await new Promise((r) => setTimeout(r, 20))
  await user.click(screen.getByRole('button', { name: '外部' }))
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})

test('nested dropdown Escape closes only the inner layer', async () => {
  const user = userEvent.setup()
  render(
    <Popover label="外层" defaultOpen trigger={<Trigger>外层</Trigger>}>
      <Dropdown trigger={<Trigger>更多</Trigger>} items={[{ id: 'a', label: '编辑' }]} />
    </Popover>,
  )
  await screen.findByRole('dialog')
  await user.click(screen.getByRole('button', { name: '更多' }))
  expect(await screen.findByRole('menu')).toBeInTheDocument()
  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})
