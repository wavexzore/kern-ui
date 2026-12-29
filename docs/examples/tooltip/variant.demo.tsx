import { Tooltip, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Tooltip side="end" trigger={<Trigger variant="text">右侧提示</Trigger>} content="按 Enter 直接保存草稿" />
}
