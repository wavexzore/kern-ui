import { Panel, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Panel title="基本信息" description="带操作与页脚" actions={<Trigger size="sm">编辑</Trigger>} foot="最后更新于 1 分钟前"><p>面板内容</p></Panel>
  )
}
