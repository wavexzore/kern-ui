export const api = {
  props: [
  { name: "kicker", type: "string", description: { zh: "小标题", en: "Kicker" } },
  { name: "title", type: "ReactNode", description: { zh: "主标题", en: "Title" } },
  { name: "description", type: "ReactNode", description: { zh: "说明", en: "Description" } },
  { name: "actions", type: "ReactNode", description: { zh: "右侧操作", en: "Actions" } },
  { name: "headingLevel", type: "'h1'|'h2'", description: { zh: "标题级别", en: "Heading level" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
