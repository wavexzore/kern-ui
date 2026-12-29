import { Timeline } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Timeline label="发布记录" items={[{id:'1',title:'创建变更单',time:'10:02'},{id:'2',title:'评审通过',time:'10:20',tone:'success'}]} />
}
