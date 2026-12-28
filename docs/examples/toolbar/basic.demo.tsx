import { Trigger, TextField, Toolbar } from 'kern-ui'

export default function Demo() {
  return (
    <Toolbar search={<TextField placeholder="搜索" aria-label="搜索" />} actions={<Trigger size="sm">查询</Trigger>} />
  )
}
