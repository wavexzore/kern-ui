export const api = {
  props: [
    { name: 'slides', type: "Array<{id,content,label}>", description: { zh: '幻灯片', en: 'Slides' } },
    { name: 'label', type: "string", description: { zh: '轮播名', en: 'Label' } },
    { name: 'loop', type: "boolean", description: { zh: '循环', en: 'Loop' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
