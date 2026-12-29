import { Popover, Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Popover label="说明" align="end" width="anchor" trigger={<Trigger variant="text">对齐说明</Trigger>}>
      <p>面板与触发器同宽，便于就地编辑。</p>
    </Popover>
  )
}
