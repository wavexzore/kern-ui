export const api = {
  props: [
  { name: "visible", type: "boolean", description: { zh: "是否显示", en: "Visibility" } },
  { name: "dirty", type: "boolean", description: { zh: "未保存", en: "Unsaved changes" } },
  { name: "busy", type: "boolean", description: { zh: "保存中", en: "Busy state" } },
  { name: "label", type: "string", description: { zh: "可访问名", en: "Label or accessible name" } },
  { name: "onSave", type: "()=>void", description: { zh: "保存", en: "Save callback" } },
  { name: "onReset", type: "()=>void", description: { zh: "重置", en: "Reset callback" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
