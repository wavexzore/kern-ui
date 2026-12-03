import { BulkActionBar, Trigger } from '@/kern'

export default function Demo() {
  return (
    <BulkActionBar count={12} actions={<><Trigger size="sm">导出</Trigger><Trigger size="sm">分配</Trigger></>} onClear={() => {}} />
  )
}
