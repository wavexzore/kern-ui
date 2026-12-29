import { TreeSelect } from '@wavexzore/kern-ui'

export default function Demo() {
  return <TreeSelect label="归属" placeholder="选择节点" nodes={[{id:"a",label:"生产",children:[{id:"a1",label:"vm-01"}]}]} />
}
