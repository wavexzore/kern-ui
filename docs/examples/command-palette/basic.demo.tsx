import { useState } from 'react'
import { Trigger, CommandPalette } from '@wavexzore/kern-ui'
function DemoInner(){ const [o,setO]=useState(false); return <><Trigger onClick={()=>setO(true)}>打开命令面板</Trigger><CommandPalette open={o} onOpenChange={setO} label="命令" items={[{id:'home',label:'回到总览',group:'导航',onSelect:()=>{}},{id:'keys',label:'API Key',group:'导航',onSelect:()=>{}}]} /></> }
export default function Demo(){ return <DemoInner /> }
