import { FormField, TextField } from 'kern-ui'

export default function Demo() {
  return (
    <FormField label="名称" hint="用于展示">
      <TextField placeholder="请输入" />
    </FormField>
  )
}
