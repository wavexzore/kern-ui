import { useState } from 'react'
import { Trigger, CommandPalette } from 'kern-ui'
function DemoInner(){ const [o,setO]=useState(false); return <><Trigger onClick={()=>setO(true)}>加载态</Trigger><CommandPalette open={o} onOpenChange={setO} label="命令" loading items={[]} /></> }
export default function Demo(){ return <DemoInner /> }
