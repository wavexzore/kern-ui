import { useState } from 'react'
import { Trigger, Modal } from '@wavexzore/kern-ui'

function DemoInner(){ const [o,setO]=useState(false); return <><Trigger onClick={()=>setO(true)}>打开大弹窗</Trigger><Modal open={o} onOpenChange={setO} size="lg" title="批量分配" footer={<Trigger onClick={()=>setO(false)}>完成</Trigger>}><p>大尺寸弹窗内容。</p></Modal></> }
export default function Demo(){ return <DemoInner /> }
