import { Dropdown, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Dropdown
      align="end"
      trigger={<Trigger variant="text">批量</Trigger>}
      items={[
        { id: 'export', label: '导出所选' },
        { id: 'archive', label: '归档', disabled: true, disabledReason: '已归档的记录不能再归档' },
      ]}
    />
  )
}
