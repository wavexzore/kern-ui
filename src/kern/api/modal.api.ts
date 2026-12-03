export const api = {
  props: [
  { name: "open", type: "boolean", description: { zh: "受控", en: "Open state" } },
  { name: "onOpenChange", type: "(v:boolean)=>void", description: { zh: "回调", en: "Open change callback" } },
  { name: "title", type: "string", description: { zh: "必填", en: "Title" } },
  { name: "description", type: "string", description: { zh: "说明", en: "Description" } },
  { name: "size", type: "'md'|'lg'", description: { zh: "宽度", en: "Size" } },
  { name: "busy", type: "boolean", description: { zh: "禁遮罩", en: "Busy state" } },
  { name: "footer", type: "ReactNode", description: { zh: "操作", en: "Footer" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
