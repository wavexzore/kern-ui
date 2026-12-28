import { useState } from 'react'
import { IpListEditor } from '@wavexzore/kern-ui'

function DemoInner() {
  const [v, setV] = useState(['10.0.0.1', 'bad-ip', '10.0.0.1'])
  return <IpListEditor value={v} onChange={setV} label="黑名单" max={20} />
}

export default function Demo() { return <DemoInner /> }
