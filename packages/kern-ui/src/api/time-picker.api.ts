export const api = {
  props: [
    { name: 'value', type: "string", description: { zh: '受控值 HH:mm', en: 'Controlled HH:mm' } },
    { name: 'onChange', type: "(v:string)=>void", description: { zh: '变更回调', en: 'Change' } },
    { name: 'label', type: "string", description: { zh: '可访问名', en: 'Label' } },
    { name: 'minuteStep', type: "number", description: { zh: '分钟步进', en: 'Minute step' } },
    { name: 'disabled', type: "boolean", description: { zh: '禁用', en: 'Disabled' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
