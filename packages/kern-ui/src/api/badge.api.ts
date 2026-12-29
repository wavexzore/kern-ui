export const api = {
  props: [
    { name: 'count', type: "number", description: { zh: '计数', en: 'Count' } },
    { name: 'max', type: "number", description: { zh: '封顶', en: 'Cap' } },
    { name: 'dot', type: "boolean", description: { zh: '小红点', en: 'Dot only' } },
    { name: 'tone', type: "'neutral'|'accent'|'danger'|'success'", description: { zh: '语义色', en: 'Tone' } },
    { name: 'label', type: "string", description: { zh: '读屏文案', en: 'Accessible label' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
