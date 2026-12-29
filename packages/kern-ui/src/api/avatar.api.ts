export const api = {
  props: [
    { name: 'name', type: "string", description: { zh: '姓名，决定首字母与可访问名', en: 'Name for initials and label' } },
    { name: 'src', type: "string", description: { zh: '图片地址', en: 'Image URL' } },
    { name: 'size', type: "'sm'|'md'|'lg'", description: { zh: '尺寸', en: 'Size' } },
    { name: 'tone', type: "'neutral'|'accent'", description: { zh: '底色', en: 'Tone' } },
  ],
  events: [],
  slots: [],
  methods: [],
}
