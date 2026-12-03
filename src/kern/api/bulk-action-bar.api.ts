export const api = {
  props: [
  { name: "count", type: "number", description: { zh: "选中数量", en: "Selected count" } },
  { name: "actions", type: "ReactNode", description: { zh: "批量按钮", en: "Actions" } },
  { name: "onClear", type: "()=>void", description: { zh: "清空回调", en: "Clear callback" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
