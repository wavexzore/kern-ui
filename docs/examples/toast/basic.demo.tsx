import { Trigger, ToastProvider, toast } from '@wavexzore/kern-ui'
function DemoInner(){ return <Trigger onClick={()=>toast.success('已保存')}>显示成功</Trigger> }
export default function Demo(){ return <ToastProvider><DemoInner /></ToastProvider> }
