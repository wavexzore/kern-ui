export const api = {
  props: [
    { name: 'options', type: "CascaderOption[]", description: { zh: '选项', en: 'Options' } },
    { name: 'label', type: "string", description: { zh: '可访问名', en: 'Label' } },
    { name: 'placeholder', type: "string", description: { zh: '占位', en: 'Placeholder' } },
    { name: 'onChange', type: "(path:string[])=>void", description: { zh: '变更回调', en: 'Change' } },
    { name: 'disabled', type: "boolean", description: { zh: '禁用', en: 'Disabled' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
