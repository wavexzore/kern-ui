export const api = {
  props: [
    { name: 'trigger', type: 'ReactElement', description: { zh: '触发器，需可接收 ref', en: 'Trigger element that forwards ref' } },
    { name: 'items', type: 'DropdownItem[]', description: { zh: '菜单项，visible:false 不渲染', en: 'Menu items, visible:false hides one' } },
    { name: 'label', type: 'string', description: { zh: '菜单可访问名', en: 'Accessible menu name' } },
    { name: 'onSelect', type: '(item:DropdownItem)=>void', description: { zh: '选择回调', en: 'Select callback' } },
    { name: 'align', type: "'start'|'center'|'end'", description: { zh: '对齐，默认 start', en: 'Alignment, start by default' } },
    { name: 'sideOffset', type: 'number', description: { zh: '间距', en: 'Offset' } },
    { name: 'collisionPadding', type: 'number', description: { zh: '碰撞留白', en: 'Collision padding' } },
    { name: 'disabled', type: 'boolean', description: { zh: '禁用后不弹', en: 'Suppress while disabled' } },
    { name: 'open', type: 'boolean', description: { zh: '受控开态', en: 'Controlled open' } },
    { name: 'defaultOpen', type: 'boolean', description: { zh: '非受控初始开态', en: 'Uncontrolled initial open' } },
    { name: 'onOpenChange', type: '(open:boolean)=>void', description: { zh: '开态回调', en: 'Open change callback' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
