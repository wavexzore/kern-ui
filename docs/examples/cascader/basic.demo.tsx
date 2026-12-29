import { Cascader } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Cascader label="地域" placeholder="省 / 市" options={[{value:"zj",label:"浙江",children:[{value:"hz",label:"杭州"}]}]} />
}
