import { Menu } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Menu label="主导航" selected="dash" groups={[{id:"g1",title:"总览",items:[{id:"dash",label:"仪表盘"},{id:"alerts",label:"告警",badge:3}]}]} />
}
