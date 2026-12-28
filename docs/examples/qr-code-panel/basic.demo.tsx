import { QRCodePanel } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <QRCodePanel value="https://example.com/pay/1" title="微信支付" amount="¥ 99.00" />
  )
}
