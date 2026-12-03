import { useState } from 'react'
import { Trigger, SaveBar } from '@/kern'
function DemoInner(){ const [d,setD]=useState(true); return <div style={{paddingBottom:40}}><Trigger onClick={()=>setD(true)}>改动</Trigger><SaveBar visible dirty={d} label="保存设置" onSave={()=>setD(false)} onReset={()=>setD(false)} /></div> }
export default function Demo(){ return <DemoInner /> }
