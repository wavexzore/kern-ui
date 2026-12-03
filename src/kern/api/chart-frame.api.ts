export const api = {
  props: [
  { name: "title", type: "string", description: { zh: "图表标题", en: "Title" } },
  { name: "caption", type: "string", description: { zh: "说明", en: "Caption" } },
  { name: "summary", type: "string", description: { zh: "读屏摘要", en: "Screen-reader summary" } },
  { name: "children", type: "ReactElement", description: { zh: "图表", en: "Content" } },
  { name: "loading", type: "boolean", description: { zh: "忙态", en: "Loading state" } },
  { name: "empty", type: "boolean", description: { zh: "空态", en: "Empty state" } },
  { name: "threshold", type: "Threshold", description: { zh: "阈值线", en: "Threshold line" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
