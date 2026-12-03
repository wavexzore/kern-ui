# 新组件 RFC 模板

> 复制本文件为 `docs/todo/kern-ui-组件库与组件指南/rfc/<slug>.md`，提交 Issue/PR 前填写。
> 规则：先改 `06` 范围与 `07` API，再实现；两名评审通过后进入 registry `draft`，文档/demo/测试齐全后升 `stable`。

## 1. 基本信息

- 组件名（zh/en）：
- slug：
- C-ID：
- 类别：action/form/layout/data/feedback/overlay/navigation
- 现有替代与不满足点：
- 是否必须进 P0：

## 2. 使用场景

- 页面/矩阵位置：
- 典型数据规模：
- 移动端行为：

## 3. API

```ts
type Props = {
  // 逐项列出 value/defaultValue/onValueChange、variant、size、tone 等
}
```

- 受控/非受控：
- 继承的原生属性：
- 禁止项：

## 4. 状态与键盘

| 状态 | 视觉 | 语义 |
|---|---|---|
| default/hover/focus/active/disabled/loading/error/readonly | | |

- 键盘：
- 焦点进入/返回：
- Esc/遮罩规则：

## 5. 可访问性

- role：
- 可访问名来源：
- 播报策略：
- axe 预期：0 serious/critical

## 6. Token 与结构

- 使用的 token：
- DOM 结构：
- 是否 portal/sticky/第三方依赖：
- 新增 `.kern-*` 类：

## 7. 文档与测试

- zh/en MDX 要点：
- ≥2 demo（basic/variant）：
- 单测 + 行为测试：
- 三档视觉基线：
- 覆盖矩阵更新：

## 8. 评审

- [ ] 不与现有组件重复
- [ ] API 已写入 `07`
- [ ] a11y 契约可测
- [ ] demo 不引业务 API
- [ ] 评审 A：
- [ ] 评审 B：
- [ ] registry 状态与 since 已更新
