import { useState } from 'react'
import { IpListEditor } from '@/kern'
function DemoInner(){ const [v,setV]=useState(['10.0.0.1','bad-ip']); return <IpListEditor value={v} onChange={setV} label="黑名单" max={20} /> }
export default function Demo(){ return <DemoInner /> }
