import { ComboBox } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <ComboBox options={[{value:"a",label:"选项 A"},{value:"b",label:"选项 B"}]} defaultValue="a" clearable aria-label="选择" />
  )
}
