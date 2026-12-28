import { StatusTag } from 'kern-ui'

export default function Demo() {
  return (
    <div className="kern-row"><StatusTag tone="danger">失败</StatusTag><StatusTag tone="warn">警告</StatusTag><StatusTag tone="outline">草稿</StatusTag><StatusTag tone="strong">管理员</StatusTag></div>
  )
}
