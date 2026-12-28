import { Trigger } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <div className="kern-row"><Trigger>Primary</Trigger><Trigger variant="default">Default</Trigger><Trigger variant="text">Text</Trigger><Trigger variant="danger">删除</Trigger><Trigger variant="danger" emphasis="solid">确认删除</Trigger></div>
  )
}
