export const api = {
  props: [
  { name: "kind", type: "'empty'|'no-match'|'out-of-range'|'result'|'403'|'404'", description: { zh: "空态类型", en: "Kind" } },
  { name: "title", type: "ReactNode", description: { zh: "主文案", en: "Title" } },
  { name: "description", type: "ReactNode", description: { zh: "说明", en: "Description" } },
  { name: "action", type: "ReactNode", description: { zh: "一个动作", en: "Action" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
