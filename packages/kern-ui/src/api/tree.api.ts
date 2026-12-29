export const api = {
  props: [
    { name: 'nodes', type: "TreeNode[]", description: { zh: '节点', en: 'Nodes' } },
    { name: 'label', type: "string", description: { zh: '树名', en: 'Label' } },
    { name: 'expanded', type: "string[]", description: { zh: '受控展开', en: 'Controlled expanded' } },
    { name: 'defaultExpanded', type: "string[]", description: { zh: '初始展开', en: 'Initially expanded' } },
    { name: 'onExpandChange', type: "(ids:string[])=>void", description: { zh: '展开回调', en: 'Expand callback' } },
    { name: 'selected', type: "string", description: { zh: '选中', en: 'Selected' } },
    { name: 'onSelect', type: "(id:string)=>void", description: { zh: '选择回调', en: 'Select callback' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
