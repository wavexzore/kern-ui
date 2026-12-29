import { Popconfirm, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Popconfirm
      tone="danger"
      title="停用该密钥？"
      confirmText="停用"
      align="end"
      trigger={<Trigger variant="text">停用</Trigger>}
    />
  )
}
