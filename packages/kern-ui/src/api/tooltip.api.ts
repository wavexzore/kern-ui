export const api = {
  props: [
    { name: 'trigger', type: 'ReactElement', description: { zh: '触发器，需可接收 ref', en: 'Trigger element that forwards ref' } },
    { name: 'content', type: 'ReactNode', description: { zh: '提示内容，纯文本首选', en: 'Hint content, prefer plain text' } },
    { name: 'side', type: "'top'|'bottom'|'start'|'end'", description: { zh: '优先方位', en: 'Preferred side' } },
    { name: 'delay', type: 'number', description: { zh: '悬停延迟毫秒，默认 400', en: 'Hover delay in ms, 400 by default' } },
    { name: 'disabled', type: 'boolean', description: { zh: '禁用后不弹', en: 'Suppress while disabled' } },
    { name: 'open', type: 'boolean', description: { zh: '受控开态', en: 'Controlled open' } },
    { name: 'defaultOpen', type: 'boolean', description: { zh: '非受控初始开态', en: 'Uncontrolled initial open' } },
    { name: 'onOpenChange', type: '(open:boolean)=>void', description: { zh: '开态回调', en: 'Open change callback' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
