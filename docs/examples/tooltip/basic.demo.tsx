import { Tooltip, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Tooltip trigger={<Trigger variant="default">悬停查看</Trigger>} content="导出为 CSV，包含当前筛选结果" />
}
