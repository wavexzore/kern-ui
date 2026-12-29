import { Timeline } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Timeline label="回滚记录" items={[{id:'1',title:'升级 1.4.2',time:'09:10'},{id:'2',title:'回滚',time:'09:40',tone:'danger',description:'p95 超阈值'}]} />
}
