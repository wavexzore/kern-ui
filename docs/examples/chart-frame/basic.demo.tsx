import { ChartFrame } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <ChartFrame title="消费趋势" caption="近 7 天消费" summary="自左至右缓慢上升"><svg viewBox="0 0 300 120" width="100%" height="100%"><polyline points="0,100 60,80 120,90 180,50 240,60 300,20" fill="none" stroke="currentColor" /></svg></ChartFrame>
  )
}
