import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { FileDropZone, IpListEditor, KernProvider } from '../index'

function IpHarness({ onChange }: { onChange: (v: string[]) => void }) {
  const [value, setValue] = useState(['10.0.0.1'])
  return <KernProvider locale="zh-CN"><IpListEditor label="白名单" value={value} onChange={(v) => { setValue(v); onChange(v) }} /></KernProvider>
}

test('pasting a list splits lines and commas', () => {
  const change = vi.fn()
  render(<IpHarness onChange={change} />)
  fireEvent.paste(screen.getByRole('textbox', { name: '白名单 1' }), { clipboardData: { getData: () => '10.0.0.2\n10.0.0.3,10.0.0.4' } })
  expect(change).toHaveBeenLastCalledWith(['10.0.0.2', '10.0.0.3', '10.0.0.4'])
})

test('flags an invalid address without dropping it', () => {
  render(<IpHarness onChange={() => undefined} />)
  const input = screen.getByRole('textbox', { name: '白名单 1' })
  fireEvent.change(input, { target: { value: 'bad-ip' } })
  expect(input).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByText(/格式不正确/)).toBeInTheDocument()
})

test('duplicates are flagged', () => {
  function Dup() {
    const [value, setValue] = useState(['10.0.0.1', '10.0.0.1'])
    return <KernProvider locale="zh-CN"><IpListEditor label="白名单" value={value} onChange={setValue} /></KernProvider>
  }
  render(<Dup />)
  expect(screen.getByRole('alert')).toHaveTextContent('第 1, 2 行重复')
})

test('flags invalid initial values without editing', () => {
  function InitialBad() {
    const [value, setValue] = useState(['bad-ip', '10.0.0.1'])
    return <KernProvider locale="zh-CN"><IpListEditor label="白名单" value={value} onChange={setValue} /></KernProvider>
  }
  render(<InitialBad />)
  expect(screen.getByRole('textbox', { name: '白名单 1' })).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByRole('alert')).toHaveTextContent('第 1 行格式不正确')
})

test('pasting multiple rows keeps rows after the pasted cell', () => {
  const change = vi.fn()
  function Tail() {
    const [value, setValue] = useState(['10.0.0.1', '10.0.0.9'])
    return <KernProvider locale="zh-CN"><IpListEditor label="白名单" value={value} onChange={(v) => { setValue(v); change(v) }} /></KernProvider>
  }
  render(<Tail />)
  fireEvent.paste(screen.getByRole('textbox', { name: '白名单 1' }), { clipboardData: { getData: () => '10.0.0.2\n10.0.0.3' } })
  expect(change).toHaveBeenLastCalledWith(['10.0.0.2', '10.0.0.3', '10.0.0.9'])
})

test('Enter inserts a row and focuses it', async () => {
  render(<IpHarness onChange={() => undefined} />)
  const input = screen.getByRole('textbox', { name: '白名单 1' })
  fireEvent.keyDown(input, { key: 'Enter' })
  const next = await screen.findByRole('textbox', { name: '白名单 2' })
  expect(document.activeElement).toBe(next)
})

test('ArrowUp and ArrowDown move focus between rows', () => {
  function TwoRows() {
    const [value, setValue] = useState(['10.0.0.1', '10.0.0.2'])
    return <KernProvider locale="zh-CN"><IpListEditor label="白名单" value={value} onChange={setValue} /></KernProvider>
  }
  render(<TwoRows />)
  const first = screen.getByRole('textbox', { name: '白名单 1' })
  const second = screen.getByRole('textbox', { name: '白名单 2' })
  fireEvent.keyDown(first, { key: 'ArrowDown' })
  expect(document.activeElement).toBe(second)
  fireEvent.keyDown(second, { key: 'ArrowUp' })
  expect(document.activeElement).toBe(first)
})

test('dropzone rejects unsupported types', () => {
  const onFiles = vi.fn()
  render(<KernProvider locale="zh-CN"><FileDropZone label="上传" accept=".pdf" onFiles={onFiles} /></KernProvider>)
  const file = new File(['x'], 'a.txt', { type: 'text/plain' })
  fireEvent.drop(screen.getByRole('button', { name: '上传' }), { dataTransfer: { files: [file] } })
  expect(screen.getByRole('alert')).toHaveTextContent('a.txt 类型不支持')
})

test('dropzone rejects files above the limit', () => {
  const onFiles = vi.fn()
  render(<KernProvider locale="zh-CN"><FileDropZone label="上传" maxSizeMb={1} onFiles={onFiles} /></KernProvider>)
  const file = new File(['x'], 'big.pdf', { type: 'application/pdf' })
  Object.defineProperty(file, 'size', { value: 2 * 1024 * 1024 })
  fireEvent.drop(screen.getByRole('button', { name: '上传' }), { dataTransfer: { files: [file] } })
  expect(onFiles).not.toHaveBeenCalled()
  expect(screen.getByRole('alert')).toHaveTextContent('big.pdf > 1MB')
})
