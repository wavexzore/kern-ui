export const api = {
  props: [
  { name: "label", type: "ReactNode", description: { zh: "可见标签", en: "Label or accessible name" } },
  { name: "htmlFor", type: "string", description: { zh: "控件 id", en: "Control id" } },
  { name: "hint", type: "ReactNode", description: { zh: "辅助说明", en: "Hint" } },
  { name: "error", type: "ReactNode", description: { zh: "错误文案", en: "Error message" } },
  { name: "required", type: "boolean", description: { zh: "加必填标记", en: "Required marker" } },
  { name: "optional", type: "boolean", description: { zh: "加可选标记", en: "Optional marker" } },
  { name: "group", type: "boolean", description: { zh: "用于单选组", en: "Group label mode" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
