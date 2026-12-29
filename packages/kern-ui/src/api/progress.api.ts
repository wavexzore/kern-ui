export const api = {
  props: [
    { name: 'value', type: "number", description: { zh: '当前值', en: 'Current value' } },
    { name: 'max', type: "number", description: { zh: '上限', en: 'Max' } },
    { name: 'label', type: "string", description: { zh: '名称', en: 'Label' } },
    { name: 'tone', type: "'accent'|'success'|'danger'|'warning'", description: { zh: '语义色', en: 'Tone' } },
    { name: 'showValue', type: "boolean", description: { zh: '显示百分比', en: 'Show percent' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
