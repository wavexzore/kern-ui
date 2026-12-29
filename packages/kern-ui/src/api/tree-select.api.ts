export const api = {
  props: [
    { name: 'nodes', type: "TreeNode[]", description: { zh: '树数据', en: 'Nodes' } },
    { name: 'label', type: "string", description: { zh: '可访问名', en: 'Label' } },
    { name: 'placeholder', type: "string", description: { zh: '占位', en: 'Placeholder' } },
    { name: 'value', type: "string", description: { zh: '选中值', en: 'Value' } },
    { name: 'onValueChange', type: "(id:string)=>void", description: { zh: '变更回调', en: 'Change' } },
    { name: 'disabled', type: "boolean", description: { zh: '禁用', en: 'Disabled' } },
    { name: 'invalid', type: "boolean", description: { zh: '错误', en: 'Invalid' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
