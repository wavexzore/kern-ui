export const api = {
  props: [
    { name: 'value', type: "number", description: { zh: '受控值', en: 'Controlled value' } },
    { name: 'defaultValue', type: "number", description: { zh: '初始值', en: 'Initial value' } },
    { name: 'onChange', type: "(v:number)=>void", description: { zh: '变更回调', en: 'Change callback' } },
    { name: 'min', type: "number", description: { zh: '下限', en: 'Min' } },
    { name: 'max', type: "number", description: { zh: '上限', en: 'Max' } },
    { name: 'step', type: "number", description: { zh: '步进', en: 'Step' } },
    { name: 'label', type: "string", description: { zh: '可访问名', en: 'Accessible name' } },
    { name: 'disabled', type: "boolean", description: { zh: '禁用', en: 'Disabled' } },
    { name: 'invalid', type: "boolean", description: { zh: '错误', en: 'Invalid' } },
    { name: 'size', type: "'sm'|'md'", description: { zh: '尺寸', en: 'Size' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
