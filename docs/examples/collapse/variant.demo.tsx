import { Collapse } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Collapse label="高级" multiple items={[{id:"a",title:"网络",content:<p>VPC</p>},{id:"b",title:"存储",content:<p>SSD</p>}]} />
}
