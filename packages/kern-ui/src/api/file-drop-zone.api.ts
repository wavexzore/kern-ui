export const api = {
  props: [
  { name: "label", type: "string", description: { zh: "可访问名", en: "Label or accessible name" } },
  { name: "accept", type: "string", description: { zh: "接受类型", en: "Accepted file types" } },
  { name: "maxSizeMb", type: "number", description: { zh: "上限 MB", en: "Max size in MB" } },
  { name: "multiple", type: "boolean", description: { zh: "允许多个", en: "Allow multiple files" } },
  { name: "onFiles", type: "(f:File[])=>void", description: { zh: "文件回调", en: "Files callback" } },
  { name: "error", type: "ReactNode", description: { zh: "错误", en: "Error message" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
