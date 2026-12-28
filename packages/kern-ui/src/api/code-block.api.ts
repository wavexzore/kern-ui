export const api = {
  props: [
  { name: "code", type: "string", description: { zh: "内容", en: "Code content" } },
  { name: "language", type: "'text'|'json'|'bash'", description: { zh: "语言", en: "Language" } },
  { name: "title", type: "string", description: { zh: "标题", en: "Title" } },
  { name: "collapsible", type: "boolean", description: { zh: "可折叠", en: "Collapsible" } },
  { name: "maxHeight", type: "number", description: { zh: "最大高度", en: "Max height" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
