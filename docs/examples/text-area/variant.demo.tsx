import { TextArea } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <TextArea aria-label="较长说明" defaultValue="较长说明" maxLength={200} rows={4} />
  )
}
