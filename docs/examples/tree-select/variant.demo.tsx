import { TreeSelect } from '@wavexzore/kern-ui'

export default function Demo() {
  return <TreeSelect label="归属" invalid placeholder="必选" nodes={[{id:"a",label:"生产"}]} />
}
