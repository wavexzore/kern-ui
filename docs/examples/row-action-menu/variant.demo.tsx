import { RowActionMenu } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <RowActionMenu label={() => '张三 的更多操作'} items={[{label:"查看",onSelect:()=>{}},{label:"编辑",onSelect:()=>{}},{label:"删除",danger:true,onSelect:()=>{}}]} />
  )
}
