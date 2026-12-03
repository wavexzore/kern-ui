export const api = {
  props: [
  { name: "tone", type: "'info'|'success'|'warn'|'error'", description: { zh: "语义", en: "Tone" } },
  { name: "title", type: "ReactNode", description: { zh: "标题", en: "Title" } },
  { name: "action", type: "ReactNode", description: { zh: "操作", en: "Action" } },
  { name: "onClose", type: "()=>void", description: { zh: "显示关闭键", en: "Close callback" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
