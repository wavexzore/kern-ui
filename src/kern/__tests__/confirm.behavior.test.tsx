import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Trigger, ConfirmProvider, KernProvider, confirm } from '../index'

const resolves: boolean[] = []

function Launcher() {
  return (
    <Trigger onClick={() => {
      void confirm({ title: '删除记录', onConfirm: async () => undefined }).then((v) => resolves.push(v))
      void confirm({ title: '第二个' }).then((v) => resolves.push(v))
    }}>运行</Trigger>
  )
}

function setup() {
  resolves.length = 0
  return render(<KernProvider locale="zh-CN"><ConfirmProvider><Launcher /></ConfirmProvider></KernProvider>)
}

test('confirm resolves false when provider is not mounted', async () => {
  const result = await confirm({ title: '无宿主' })
  expect(result).toBe(false)
})

test('confirm queues dialogs and keeps the first open until it resolves', async () => {
  setup()
  fireEvent.click(screen.getByRole('button', { name: '运行' }))
  expect(await screen.findByRole('dialog')).toHaveTextContent('删除记录')
  fireEvent.click(screen.getByRole('button', { name: '确定' }))
  await waitFor(() => expect(screen.getByRole('dialog')).toHaveTextContent('第二个'))
  expect(resolves).toEqual([true])
  fireEvent.click(screen.getByRole('button', { name: '取消' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  expect(resolves).toEqual([true, false])
})

test('a pending onConfirm stays open on Escape and closes after success', async () => {
  let release: () => void = () => undefined
  render(
    <KernProvider locale="zh-CN"><ConfirmProvider>
      <Trigger onClick={() => { void confirm({ title: '慢操作', onConfirm: () => new Promise<void>((r) => { release = r }) }) }}>慢</Trigger>
    </ConfirmProvider></KernProvider>,
  )
  fireEvent.click(screen.getByRole('button', { name: '慢' }))
  fireEvent.click(await screen.findByRole('button', { name: '确定' }))
  expect(screen.getByRole('dialog')).toHaveTextContent('慢操作')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.getByRole('dialog')).toBeInTheDocument()
  await act(async () => { release() })
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
})
