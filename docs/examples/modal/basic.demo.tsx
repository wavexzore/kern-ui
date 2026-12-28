import { useState } from 'react'
import { Trigger, Modal, FormField, TextField } from '@wavexzore/kern-ui'

function DemoInner(){ const [o,setO]=useState(false); return <><Trigger onClick={()=>setO(true)}>打开</Trigger><Modal open={o} onOpenChange={setO} title="编辑成员" description="修改后会立即生效" footer={<><Trigger variant="default" onClick={()=>setO(false)}>取消</Trigger><Trigger onClick={()=>setO(false)}>保存</Trigger></>}><FormField label="姓名"><TextField defaultValue="张三" /></FormField></Modal></> }
export default function Demo(){ return <DemoInner /> }
