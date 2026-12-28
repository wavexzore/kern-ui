export const api = {
  props: [
  { name: "value", type: "string", description: { zh: "受控值", en: "Controlled value" } },
  { name: "onValueChange", type: "(v:string)=>void", description: { zh: "值回调", en: "Value change callback" } },
  { name: "size", type: "'sm'|'md'", description: { zh: "控制高度", en: "Size" } },
  { name: "clearable", type: "boolean", description: { zh: "显示清除键", en: "Show clear button" } },
  { name: "invalid", type: "boolean", description: { zh: "错误边框", en: "Invalid state" } },
  { name: "type", type: "string", description: { zh: "原生类型", en: "TextField type" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
