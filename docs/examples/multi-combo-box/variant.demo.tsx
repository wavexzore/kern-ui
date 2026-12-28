import { MultiComboBox } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <MultiComboBox options={[{value:"a",label:"甲"},{value:"b",label:"乙"}]} defaultValue={["a","b"]} max={2} aria-label="多选" />
  )
}
