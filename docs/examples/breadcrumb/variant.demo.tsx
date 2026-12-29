import { Breadcrumb } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Breadcrumb items={[{label:"首页",href:"#"},{label:"设置"},{label:"密钥"}]} separator="›" />
}
