export const api = {
  props: [
    { name: 'open', type: "boolean", description: { zh: '受控开态', en: 'Controlled open' } },
    { name: 'onOpenChange', type: "(v:boolean)=>void", description: { zh: '开态回调', en: 'Open change' } },
    { name: 'title', type: "string", description: { zh: '标题', en: 'Title' } },
    { name: 'description', type: "string", description: { zh: '说明', en: 'Description' } },
    { name: 'side', type: "'end'|'start'", description: { zh: '方向', en: 'Side' } },
    { name: 'size', type: "'md'|'lg'", description: { zh: '宽度', en: 'Size' } },
    { name: 'busy', type: "boolean", description: { zh: '忙锁', en: 'Busy' } },
    { name: 'children', type: "ReactNode", description: { zh: '内容', en: 'Content' } },
    { name: 'footer', type: "ReactNode", description: { zh: '操作', en: 'Footer' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
