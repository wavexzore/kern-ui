export const api = {
  props: [
  { name: "options", type: "ComboBoxOption[]", description: { zh: "选项列表", en: "Options" } },
  { name: "value", type: "string[]", description: { zh: "受控值", en: "Controlled value" } },
  { name: "onValueChange", type: "(v:string[])=>void", description: { zh: "值回调", en: "Value change callback" } },
  { name: "max", type: "number", description: { zh: "最多选择数", en: "Maximum" } },
  { name: "maxHint", type: "string", description: { zh: "达到上限文案", en: "Limit hint" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
