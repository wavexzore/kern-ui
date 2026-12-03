export const api = {
  props: [
  { name: "checked", type: "boolean", description: { zh: "受控值", en: "Checked value" } },
  { name: "onCheckedChange", type: "(v:boolean)=>void", description: { zh: "值回调", en: "Checked change callback" } },
  { name: "indeterminate", type: "boolean", description: { zh: "混合状态", en: "Indeterminate state" } },
  { name: "disabled", type: "boolean", description: { zh: "不可操作", en: "Disabled" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
