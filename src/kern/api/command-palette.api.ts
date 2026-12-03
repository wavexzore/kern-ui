export const api = {
  props: [
  { name: "open", type: "boolean", description: { zh: "受控", en: "Open state" } },
  { name: "onOpenChange", type: "(v:boolean)=>void", description: { zh: "回调", en: "Open change callback" } },
  { name: "items", type: "PaletteItem[]", description: { zh: "命令项", en: "Items" } },
  { name: "label", type: "string", description: { zh: "可访问名", en: "Label or accessible name" } },
  { name: "loading", type: "boolean", description: { zh: "加载态", en: "Loading state" } },
  { name: "placeholder", type: "string", description: { zh: "输入提示", en: "Placeholder" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
