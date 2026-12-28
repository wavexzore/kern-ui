import { FormField, TextField } from 'kern-ui'

export default function Demo() {
  return (
    <FormField label="邮箱" error="邮箱格式不正确"><TextField defaultValue="bad@" invalid /></FormField>
  )
}
