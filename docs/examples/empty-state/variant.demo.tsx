import { Trigger, EmptyState } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <EmptyState kind="no-match" title="无匹配结果" action={<Trigger size="sm">清除筛选</Trigger>} />
  )
}
