import { useState } from 'react'
import { DateField, Modal, RowActionMenu, Trigger } from '@wavexzore/kern-ui'

function DemoInner() {
  const [o, setO] = useState(false)
  return (
    <>
      <Trigger onClick={() => setO(true)}>嵌套浮层</Trigger>
      <Modal open={o} onOpenChange={setO} title="嵌套浮层" footer={<Trigger onClick={() => setO(false)}>关闭</Trigger>}>
        <DateField value="2026-12-02" onChange={() => {}} aria-label="日期" />
        <RowActionMenu label={() => '更多'} items={[{ label: '编辑', onSelect: () => {} }, { label: '复制', onSelect: () => {} }, { label: '删除', danger: true, onSelect: () => {} }]} />
      </Modal>
    </>
  )
}
export default function Demo() { return <DemoInner /> }
