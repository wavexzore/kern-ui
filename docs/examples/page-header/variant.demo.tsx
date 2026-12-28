import { Trigger, PageHeader } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <PageHeader kicker="MEMBER" title="成员" actions={<Trigger size="sm">邀请</Trigger>} />
  )
}
