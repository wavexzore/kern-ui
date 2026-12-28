import { RadioItem, RadioGroup } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <RadioGroup defaultValue="a" orientation="vertical" aria-label="渠道"><RadioItem value="a">微信</RadioItem><RadioItem value="b">支付宝</RadioItem></RadioGroup>
  )
}
