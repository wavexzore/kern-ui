export const api = {
  props: [
  { name: "value", type: "string[]", description: { zh: "行", en: "Controlled value" } },
  { name: "onChange", type: "(v:string[])=>void", description: { zh: "回调", en: "Change callback" } },
  { name: "max", type: "number", description: { zh: "最大条数", en: "Maximum" } },
  { name: "label", type: "string", description: { zh: "可访问名", en: "Label or accessible name" } },
  { name: "error", type: "ReactNode", description: { zh: "错误", en: "Error message" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
