import { InputNumber } from '@wavexzore/kern-ui'

export default function Demo() {
  return <InputNumber label="超时秒" defaultValue={30} step={5} invalid />
}
