import { Slider } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Slider label="保留天数" defaultValue={7} min={1} max={30} />
}
