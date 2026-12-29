import { useState } from 'react'
import { Drawer, Trigger } from '@wavexzore/kern-ui'

function Inner() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Trigger onClick={() => setOpen(true)}>打开抽屉</Trigger>
      <Drawer open={open} onOpenChange={setOpen} title="筛选" footer={<Trigger onClick={() => setOpen(false)}>应用</Trigger>} busy size="lg">
        <p>抽屉内容</p>
      </Drawer>
    </>
  )
}
export default function Demo() { return <Inner /> }
