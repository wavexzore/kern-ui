import { Progress } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Progress value={80} max={100} tone="danger" label="失败重试" showValue />
}
