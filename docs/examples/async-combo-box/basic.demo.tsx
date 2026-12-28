import { AsyncComboBox } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <AsyncComboBox loadOptions={async (q) => [{ value: q, label: q || "结果" }]} placeholder="输入搜索" aria-label="异步选择" />
  )
}
