import { Trigger, ComboBox, Toolbar } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Toolbar filters={<ComboBox options={[{value:"a",label:"全部"}]} placeholder="状态" aria-label="状态" />} refresh={<Trigger variant="default" size="sm">刷新</Trigger>} />
  )
}
