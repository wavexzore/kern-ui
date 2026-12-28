export const api = {
  props: [
  { name: "label", type: "string", description: { zh: "指标名", en: "Label or accessible name" } },
  { name: "value", type: "ReactNode", description: { zh: "指标值", en: "Controlled value" } },
  { name: "note", type: "ReactNode", description: { zh: "补充说明", en: "Note" } },
  { name: "delta", type: "Delta", description: { zh: "涨跌", en: "Delta" } },
  { name: "tone", type: "'neutral'|'warn'|'danger'", description: { zh: "状态色", en: "Tone" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
