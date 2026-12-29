export const api = {
  props: [
    { name: 'label', type: "string", description: { zh: '读屏文案', en: 'Screen-reader label' } },
    { name: 'size', type: "'sm'|'md'|'lg'", description: { zh: '尺寸', en: 'Size' } },
    { name: 'inline', type: "boolean", description: { zh: '只留读屏文案', en: 'Hide visible label' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
