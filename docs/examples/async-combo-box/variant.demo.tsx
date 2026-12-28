import { AsyncComboBox } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <AsyncComboBox defaultOptions={[{value:"a",label:"缓存项"}]} loadOptions={async () => []} placeholder="可清空" clearable aria-label="异步选择" />
  )
}
