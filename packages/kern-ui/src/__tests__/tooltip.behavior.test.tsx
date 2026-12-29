import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { Tooltip, Trigger } from '../index'

function Demo(props: Record<string, unknown> = {}) {
  return <Tooltip content="导出 CSV" trigger={<Trigger>悬停</Trigger>} delay={0} {...props} />
}

test('399ms stays closed, 400ms opens', async () => {
  vi.useFakeTimers()
  try {
    render(<Tooltip content="导出 CSV" trigger={<Trigger>悬停</Trigger>} delay={400} />)
    const trigger = screen.getByRole('button', { name: '悬停' })
    fireEvent.pointerMove(trigger)
    await act(async () => { vi.advanceTimersByTime(399) })
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    await act(async () => { vi.advanceTimersByTime(1) })
    expect(screen.getByRole('tooltip')).toBeInTheDocument()
  } finally {
    vi.useRealTimers()
  }
})

test('trigger describes the surface, focus stays on trigger', async () => {
  render(<Demo />)
  const trigger = screen.getByRole('button', { name: '悬停' })
  fireEvent.pointerMove(trigger)
  const surface = await screen.findByRole('tooltip')
  await waitFor(() => expect(trigger).toHaveAttribute('aria-describedby', surface.id))
  expect(document.activeElement).not.toBe(surface)
})

test('Escape closes without moving focus', async () => {
  const onOpenChange = vi.fn()
  render(<Demo onOpenChange={onOpenChange} />)
  const trigger = screen.getByRole('button', { name: '悬停' })
  trigger.focus()
  fireEvent.pointerMove(trigger)
  await screen.findByRole('tooltip')
  fireEvent.keyDown(document, { key: 'Escape' })
  await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument())
  expect(trigger).toHaveFocus()
})

test('controlled without callback stays open on Escape and reports false once with spy', async () => {
  const none = render(<Demo open />)
  fireEvent.pointerMove(screen.getByRole('button', { name: '悬停' }))
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.getByRole('tooltip')).toBeInTheDocument()
  none.unmount()

  const onOpenChange = vi.fn()
  render(<Demo open onOpenChange={onOpenChange} />)
  fireEvent.pointerMove(screen.getByRole('button', { name: '悬停' }))
  fireEvent.keyDown(document, { key: 'Escape' })
  await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
  expect(onOpenChange).toHaveBeenCalledTimes(1)
})

test('disabled trigger in a wrapper still shows on hover', async () => {
  render(<Tooltip content="只读" delay={0} trigger={<Trigger disabled>禁用</Trigger>} />)
  fireEvent.pointerMove(screen.getByRole('button', { name: '禁用' }))
  expect(await screen.findByRole('tooltip')).toBeInTheDocument()
})
