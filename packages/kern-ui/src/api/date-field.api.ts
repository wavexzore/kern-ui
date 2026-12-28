export const api = {
  props: [
  { name: "value", type: "string", description: { zh: "日期字符串", en: "Controlled value" } },
  { name: "onChange", type: "(v:string)=>void", description: { zh: "日期回调", en: "Change callback" } },
  { name: "min", type: "string", description: { zh: "最小日期", en: "Minimum" } },
  { name: "max", type: "string", description: { zh: "最大日期", en: "Maximum" } },
  { name: "presets", type: "Preset[]", description: { zh: "快捷范围", en: "Preset ranges" } },
  { name: "locale", type: "string", description: { zh: "日历语言（默认跟随 KernProvider）", en: "Calendar locale (defaults to KernProvider)" } },
  { name: "timeZone", type: "string", description: { zh: "显示时区", en: "Time zone label" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
