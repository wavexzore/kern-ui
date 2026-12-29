import { Steps } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Steps label="发布流程" current={1} items={[{id:"1",title:"填单"},{id:"2",title:"评审"},{id:"3",title:"发布"}]} />
}
