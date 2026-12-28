import { Trigger, ToastProvider, toast } from '@wavexzore/kern-ui'
function DemoInner(){ return <Trigger variant="danger" onClick={()=>toast.error('保存失败')}>显示错误</Trigger> }
export default function Demo(){ return <ToastProvider><DemoInner /></ToastProvider> }
