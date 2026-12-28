## 未发布

自 `v1.2.1` 起。

### 文档

- 登记 Figma 库首发与权限收紧

## v1.2.1

### 修复

- 产物 ESM 相对导入补齐 `.js` 后缀，Node 直接 import 不再解析失败

## v1.2.0

首次发布到 GitHub Packages。自 `v1.1.0` 起。

### 文档

- 修正 Figma 数据页集合定位与版本号

### 其他

- [docs] Figma 补齐剩余结构件，契约全覆盖
- [docs] Figma 补多选与异步组合框
- [docs] Figma 补行操作与命令面板
- [docs] Figma 补骨架与提示条
- [docs] Figma 补指标与事实原语
- [docs] Figma 补页签与两种吸底条
- [docs] Figma 补组合框与日期字段
- [docs] Figma 补单选组与空态
- [docs] Figma 补反馈/布局/记录表与页面模板
- [test] 视觉基线拆为独立工作流
- [docs] Figma 补表单与浮层原语并登记版本
- [refactor] 包名改为 @wavexzore/kern-ui 以对接 GitHub Packages
- [test] 视觉 job 改为非阻塞观察项
- [test] 视觉容差放到 2% 并修正失败产物路径
- [test] 视觉基线容差放到 0.5% 并支持手动触发 CI
- [fix] 修复 text-field 清除键的 24px 触达并重生成视觉基线
- [docs] 补充仓库地址与公开包 scope
- [fix] 视觉 job 换用 macos-latest 运行器
- [fix] 锁定跨平台 rollup 原生包以修复 CI 安装
- [fix] 修复 workspace 包版本漂移导致的 npm ci 失败

## v0.9.0

更旧
