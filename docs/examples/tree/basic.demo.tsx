import { Tree } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Tree label="资源树" defaultExpanded={["a"]} nodes={[{id:"a",label:"生产",children:[{id:"a1",label:"vm-01"}]}]} />
}
