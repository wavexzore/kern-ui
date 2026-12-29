import { Tree } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Tree label="权限树" selected="b1" nodes={[{id:"b",label:"可读",children:[{id:"b1",label:"日志"},{id:"b2",label:"指标",disabled:true}]}]} />
}
