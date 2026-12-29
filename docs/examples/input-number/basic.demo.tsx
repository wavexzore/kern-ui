import { InputNumber } from '@wavexzore/kern-ui'

export default function Demo() {
  return <InputNumber label="副本数" defaultValue={3} min={1} max={9} />
}
