import { DateField } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <DateField mode="range" presets={[{label:"近 7 天",from:"2026-11-25",to:"2026-12-02"}]} aria-label="日期范围" />
  )
}
