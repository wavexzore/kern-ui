export const api = {
  props: [
  { name: "loadOptions", type: "(q,signal)=>Promise<ComboBoxOption[]>", description: { zh: "远程加载", en: "Async option loader" } },
  { name: "value", type: "string", description: { zh: "受控值", en: "Controlled value" } },
  { name: "onValueChange", type: "(v:string)=>void", description: { zh: "值回调", en: "Value change callback" } },
  { name: "debounceMs", type: "number", description: { zh: "默认 300", en: "Debounce in ms" } },
  { name: "minChars", type: "number", description: { zh: "默认 1", en: "Minimum characters" } },
  { name: "defaultOptions", type: "ComboBoxOption[]", description: { zh: "初始选项", en: "Initial options" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
