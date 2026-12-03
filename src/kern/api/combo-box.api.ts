export const api = {
  props: [
  { name: "options", type: "ComboBoxOption[]", description: { zh: "选项列表", en: "Options" } },
  { name: "value", type: "string", description: { zh: "受控值", en: "Controlled value" } },
  { name: "onValueChange", type: "(v:string)=>void", description: { zh: "值回调", en: "Value change callback" } },
  { name: "placeholder", type: "string", description: { zh: "空值文案", en: "Placeholder" } },
  { name: "clearable", type: "boolean", description: { zh: "显示清除键", en: "Show clear button" } },
  { name: "invalid", type: "boolean", description: { zh: "错误边框", en: "Invalid state" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
