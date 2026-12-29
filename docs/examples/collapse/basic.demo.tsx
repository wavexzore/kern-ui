import { Collapse } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Collapse label="详情" defaultOpen={["a"]} items={[{id:"a",title:"基本信息",content:<p>只读摘要</p>}]} />
}
