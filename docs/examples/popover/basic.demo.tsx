import { Popover, Trigger, TextField } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Popover label="筛选" trigger={<Trigger variant="default">筛选</Trigger>}>
      <TextField placeholder="按名称过滤" aria-label="按名称过滤" />
    </Popover>
  )
}
