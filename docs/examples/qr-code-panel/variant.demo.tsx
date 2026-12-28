import { QRCodePanel } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <QRCodePanel value="https://example.com/pay/2" title="支付宝" amount="¥ 199.00" status="paid" onRefresh={() => {}} />
  )
}
