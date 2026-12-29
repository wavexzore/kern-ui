export const api = {
  props: [
    { name: 'groups', type: "MenuGroup[]", description: { zh: '分组', en: 'Groups' } },
    { name: 'selected', type: "string", description: { zh: '当前项', en: 'Selected id' } },
    { name: 'onSelect', type: "(id:string)=>void", description: { zh: '选择回调', en: 'Select callback' } },
    { name: 'label', type: "string", description: { zh: '菜单名', en: 'Label' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
