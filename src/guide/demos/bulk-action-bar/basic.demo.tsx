import { BulkActionBar, Trigger } from '@/kern'

export default function Demo() {
  return (
    <BulkActionBar count={3} actions={<Trigger size="sm">删除</Trigger>} onClear={() => {}} />
  )
}
