import { Menu } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Menu label="设置" groups={[{id:"g1",title:"账号",items:[{id:"profile",label:"资料"},{id:"keys",label:"密钥"}]}]} />
}
