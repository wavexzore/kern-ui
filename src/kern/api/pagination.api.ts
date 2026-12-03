export const api = {
  props: [
  { name: "page", type: "number", description: { zh: "当前页", en: "Current page" } },
  { name: "pageSize", type: "number", description: { zh: "每页条数", en: "Page size" } },
  { name: "total", type: "number", description: { zh: "总条数", en: "Total count" } },
  { name: "onPageChange", type: "(p:number)=>void", description: { zh: "回调", en: "Page change callback" } },
  { name: "onPageSizeChange", type: "(s:number)=>void", description: { zh: "回调", en: "Page size change callback" } },
  ],
  events: [],
  slots: [],
  methods: [],
}
