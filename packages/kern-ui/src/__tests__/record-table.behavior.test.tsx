import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { expect, test } from 'vitest'
import { RecordTable, KernProvider, type RecordColumn } from '../index'

type Row = { id: string; name: string; role: string }
const rows: Row[] = [{ id: 'a', name: '张三', role: '管理员' }, { id: 'b', name: '李四', role: '成员' }]
const columns: RecordColumn<Row>[] = [
  { key: 'name', header: '姓名', render: (r) => r.name, sortable: true },
  { key: 'role', header: '角色', render: (r) => r.role },
]

function Harness({ nextRows = rows }: { nextRows?: Row[] }) {
  const [sort, setSort] = useState<{ key: string; dir: 'asc' | 'desc' }>()
  const [selected, setSelected] = useState(new Set<string>(['a']))
  return (
    <KernProvider locale="zh-CN"><RecordTable
      caption="成员列表"
      rows={nextRows}
      columns={columns}
      rowKey={(r) => r.id}
      rowHeaderKey="name"
      selectable
      selected={selected}
      onSelectedChange={setSelected}
      sort={sort}
      onSortChange={setSort}
    /></KernProvider>
  )
}

test('sort cycles ascending → descending → none', () => {
  render(<Harness />)
  const head = screen.getByRole('columnheader', { name: /姓名/ })
  fireEvent.click(screen.getByRole('button', { name: '按 姓名 升序' }))
  expect(head).toHaveAttribute('aria-sort', 'ascending')
  fireEvent.click(screen.getByRole('button', { name: '按 姓名 降序' }))
  expect(head).toHaveAttribute('aria-sort', 'descending')
  fireEvent.click(screen.getByRole('button', { name: '按 姓名 升序' }))
  expect(head).toHaveAttribute('aria-sort', 'none')
})

test('caption is required and screen-reader only by default', () => {
  render(<Harness />)
  const caption = screen.getByText('成员列表')
  expect(caption.tagName).toBe('CAPTION')
  expect(caption).toHaveClass('kern-sr-only')
})

test('selection survives a page change without dropping other keys', () => {
  const { rerender } = render(<Harness />)
  expect(screen.getByRole('checkbox', { name: '选择 张三' })).toBeInTheDocument()
  const boxes = screen.getAllByRole('checkbox')
  fireEvent.click(boxes[2])
  expect(boxes[2]).toBeChecked()
  rerender(<Harness nextRows={[{ id: 'c', name: '王五', role: '成员' }]} />)
  expect(screen.getByText('王五')).toBeInTheDocument()
  rerender(<Harness />)
  expect(screen.getAllByRole('checkbox')[2]).toBeChecked()
})
