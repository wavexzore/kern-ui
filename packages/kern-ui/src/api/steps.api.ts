export const api = {
  props: [
    { name: 'items', type: "StepItem[]", description: { zh: '步骤', en: 'Steps' } },
    { name: 'current', type: "number", description: { zh: '当前序号', en: 'Current index' } },
    { name: 'label', type: "string", description: { zh: '流程名', en: 'Label' } },
    { name: 'tone', type: "'default'|'danger'", description: { zh: '语义色', en: 'Tone' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
