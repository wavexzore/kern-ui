import { Steps } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Steps label="失败流程" current={1} tone="danger" items={[{id:"1",title:"升级"},{id:"2",title:"验证"},{id:"3",title:"回滚"}]} />
}
