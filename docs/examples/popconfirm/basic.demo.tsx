import { Popconfirm, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Popconfirm title="确认删除？" description="删除后不可恢复" trigger={<Trigger variant="danger">删除</Trigger>} />
}
