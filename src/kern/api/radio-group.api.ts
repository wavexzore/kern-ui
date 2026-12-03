export const api = {
  props: [
  { name: "value", type: "string", description: { zh: "受控值", en: "Controlled value" } },
  { name: "onValueChange", type: "(v:string)=>void", description: { zh: "值回调", en: "Value change callback" } },
  { name: "orientation", type: "'horizontal'|'vertical'", description: { zh: "排列方向", en: "Orientation" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
