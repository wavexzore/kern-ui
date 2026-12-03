export const api = {
  props: [
  { name: "rows", type: "T[]", description: { zh: "数据", en: "Rows" } },
  { name: "columns", type: "RecordColumn<T>[]", description: { zh: "列定义", en: "RecordColumns" } },
  { name: "rowKey", type: "(row:T)=>string", description: { zh: "行 key", en: "Row key" } },
  { name: "caption", type: "string", description: { zh: "必填，默认隐藏", en: "Caption" } },
  { name: "selectable", type: "boolean", description: { zh: "启用选择", en: "Enable selection" } },
  { name: "selected", type: "Set<string>", description: { zh: "选中集合", en: "Selected keys" } },
  { name: "onSelectedChange", type: "(s:Set<string>)=>void", description: { zh: "回调", en: "Selection change callback" } },
  { name: "sort", type: "Sort", description: { zh: "受控排序", en: "Controlled sort" } },
  { name: "onSortChange", type: "(s)=>void", description: { zh: "回调", en: "Sort change callback" } },
  { name: "rowHeaderKey", type: "string", description: { zh: "首列 th", en: "Row header key" } },
  { name: "loading", type: "boolean", description: { zh: "忙态", en: "Loading state" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
