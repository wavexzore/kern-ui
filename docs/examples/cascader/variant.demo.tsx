import { Cascader } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Cascader label="地域" options={[{value:"js",label:"江苏",children:[{value:"nj",label:"南京"}]}]} />
}
