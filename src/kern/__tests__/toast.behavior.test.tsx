import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { Trigger, ToastProvider, toast } from '../index'

function Harness() {
  return <ToastProvider><Trigger onClick={() => { toast.success('一', { id: 'a' }); toast.info('二', { id: 'b' }); toast.warning('三', { id: 'c' }); toast.error('四', { id: 'd' }) }}>推送</Trigger></ToastProvider>
}

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers(); for (const id of ['a', 'b', 'c', 'd', 'fixed']) toast.dismiss(id) })

test('keeps at most three toasts', () => {
  render(<Harness />)
  fireEvent.click(screen.getByRole('button', { name: '推送' }))
  expect(screen.getAllByRole('status')).toHaveLength(2)
  expect(screen.getAllByRole('alert')).toHaveLength(1)
  expect(screen.queryByText('一')).not.toBeInTheDocument()
  expect(screen.getByText('四')).toBeInTheDocument()
})

test('respects the provider max', () => {
  render(<ToastProvider max={2}><span>host</span></ToastProvider>)
  act(() => { toast.info('一', { id: 'a' }); toast.info('二', { id: 'b' }); toast.info('三', { id: 'c' }) })
  expect(screen.getAllByRole('status')).toHaveLength(2)
  expect(screen.queryByText('一')).not.toBeInTheDocument()
})

test('pauses timers while hovering', () => {
  render(<ToastProvider><span>host</span></ToastProvider>)
  act(() => { toast.info('停留', { id: 'fixed', duration: 500 }) })
  fireEvent.mouseEnter(document.querySelector('.kern-toast-region') as Element)
  act(() => { vi.advanceTimersByTime(2000) })
  expect(screen.getByText('停留')).toBeInTheDocument()
  fireEvent.mouseLeave(document.querySelector('.kern-toast-region') as Element)
  act(() => { vi.advanceTimersByTime(500) })
  expect(screen.queryByText('停留')).not.toBeInTheDocument()
})

test('same id updates in place and auto-dismisses', () => {
  render(<ToastProvider><span>host</span></ToastProvider>)
  act(() => { toast.info('旧', { id: 'fixed', duration: 1000 }); toast.success('新', { id: 'fixed', duration: 1000 }) })
  expect(screen.getAllByRole('status')).toHaveLength(1)
  expect(screen.getByText('新')).toBeInTheDocument()
  act(() => { vi.advanceTimersByTime(1000) })
  expect(screen.queryByText('新')).not.toBeInTheDocument()
})
