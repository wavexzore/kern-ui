import { InlineAlert, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <InlineAlert tone="error" title="提交失败" action={<Trigger size="sm">重试</Trigger>} onClose={() => {}}>请检查网络。</InlineAlert>
  )
}
