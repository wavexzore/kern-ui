import { Trigger, Panel } from '@/kern'

export default function Demo() {
  return (
    <Panel title="带操作" actions={<Trigger size="sm">编辑</Trigger>} foot="最后更新 1 分钟前"><p>内容</p></Panel>
  )
}
