import { RecordTable } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <RecordTable caption="成员列表" rows={[{id:"1",name:"张三",role:"管理员"}]} columns={[{key:"name",header:"姓名",render:(r)=>r.name},{key:"role",header:"角色",render:(r)=>r.role}]} rowKey={(r)=>r.id} rowHeaderKey="name" />
  )
}
