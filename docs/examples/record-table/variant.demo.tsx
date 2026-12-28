import { RecordTable } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <RecordTable caption="可选择" rows={[{id:"1",name:"张三"}]} columns={[{key:"name",header:"姓名",render:(r)=>r.name}]} rowKey={(r)=>r.id} selectable selected={new Set()} onSelectedChange={() => {}} />
  )
}
