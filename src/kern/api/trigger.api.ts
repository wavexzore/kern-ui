export const api = {
  props: [
  { name: "variant", type: "'primary'|'default'|'text'|'danger'|'chip'", description: { zh: "视觉变体", en: "Visual variant" } },
  { name: "size", type: "'sm'|'md'|'lg'", description: { zh: "控制高度", en: "Size" } },
  { name: "icon", type: "ReactNode", description: { zh: "左侧图标", en: "Icon" } },
  { name: "loading", type: "boolean", description: { zh: "显示 spinner 并禁用", en: "Loading state" } },
  { name: "emphasis", type: "'outline'|'solid'", description: { zh: "仅 danger 生效", en: "Danger emphasis" } },
  { name: "asChild", type: "boolean", description: { zh: "用 Slot 渲染子元素", en: "Render as child element" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
