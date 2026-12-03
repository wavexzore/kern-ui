import { Metric } from '@/kern'

export default function Demo() {
  return (
    <Metric label="余额" value="¥ 2,100" delta={{value:12,dir:"up",label:"较昨日上升 12%"}} />
  )
}
