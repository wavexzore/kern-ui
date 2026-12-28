import { TabSet } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <TabSet variant="segmented" ariaLabel="粒度" items={[{value:"d",label:"日",content:<p>日</p>},{value:"w",label:"周",content:<p>周</p>}]} />
  )
}
