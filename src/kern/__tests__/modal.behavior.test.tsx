import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { Trigger, Modal } from '../index'

function Harness({ busy }: { busy?: boolean }) {
  const [open, setOpen] = useState(true)
  return <Modal open={open} onOpenChange={setOpen} busy={busy} title="编辑成员" description="修改后立即生效"><p>内容</p></Modal>
}

test('Escape closes even while busy', () => {
  const onOpenChange = vi.fn()
  render(<Modal open onOpenChange={onOpenChange} busy title="编辑"><p>内容</p></Modal>)
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(onOpenChange).toHaveBeenCalledWith(false)
})

test('overlay click closes', () => {
  render(<Harness />)
  fireEvent.click(document.querySelector('.kern-modal-overlay') as Element)
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('overlay click does not close while busy', () => {
  render(<Harness busy />)
  fireEvent.click(document.querySelector('.kern-modal-overlay') as Element)
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})

test('footer actions work while busy', () => {
  render(<Modal open onOpenChange={() => undefined} busy title="提交中" footer={<Trigger>重试</Trigger>}><p>内容</p></Modal>)
  expect(screen.getByRole('button', { name: '重试' })).toBeEnabled()
})
