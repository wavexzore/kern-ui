export const api = {
  props: [
  { name: "value", type: "string", description: { zh: "二维码内容", en: "Controlled value" } },
  { name: "title", type: "string", description: { zh: "支付标题", en: "Title" } },
  { name: "amount", type: "string", description: { zh: "金额", en: "Amount" } },
  { name: "status", type: "'pending'|'paid'|'expired'", description: { zh: "状态", en: "Status" } },
  { name: "onRefresh", type: "()=>void", description: { zh: "刷新回调", en: "Refresh callback" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
