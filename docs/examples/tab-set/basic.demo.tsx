import { TabSet } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <TabSet ariaLabel="详情" items={[{value:"a",label:"概览",content:<p>概览</p>},{value:"b",label:"审计",content:<p>审计</p>}]} />
  )
}
