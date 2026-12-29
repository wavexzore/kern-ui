import { Dropdown, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Dropdown
      trigger={<Trigger variant="default">更多操作</Trigger>}
      items={[
        { id: 'edit', label: '编辑' },
        { id: 'duplicate', label: '复制' },
        { id: 'delete', label: '删除', danger: true },
      ]}
    />
  )
}
