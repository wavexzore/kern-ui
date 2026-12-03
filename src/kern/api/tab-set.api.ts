export const api = {
  props: [
  { name: "items", type: "TabItem[]", description: { zh: "标签与内容", en: "Items" } },
  { name: "value", type: "string", description: { zh: "受控", en: "Controlled value" } },
  { name: "onValueChange", type: "(v:string)=>void", description: { zh: "回调", en: "Value change callback" } },
  { name: "variant", type: "'underline'|'segmented'", description: { zh: "下划线/分段", en: "Visual variant" } },
  { name: "keepMounted", type: "boolean", description: { zh: "保草稿", en: "Keep panels mounted" } },
  { name: "ariaLabel", type: "string", description: { zh: "必填", en: "Accessible name" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
