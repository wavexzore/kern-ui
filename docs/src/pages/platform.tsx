import { SamplePage } from './SamplePage'

export function AdminPage(){ return <SamplePage title="平台总览" kicker="ADMIN" kind="list" /> }
export function TenantsPage(){ return <SamplePage title="租户" kicker="TENANTS" kind="list" /> }
export function UsersPage(){ return <SamplePage title="用户" kicker="USERS" kind="list" /> }
export function AccountsPage(){ return <SamplePage title="上游账户" kicker="ACCOUNTS" kind="list" /> }
export function ProxiesPage(){ return <SamplePage title="代理" kicker="PROXIES" kind="list" /> }
export function McpPage(){ return <SamplePage title="MCP" kicker="MCP" kind="list" /> }
export function IntegrationsPage(){ return <SamplePage title="外部集成" kicker="INTEGRATIONS" kind="list" /> }
export function AdminModelsPage(){ return <SamplePage title="模型" kicker="MODELS" kind="list" /> }
export function CatalogPage(){ return <SamplePage title="资源目录" kicker="CATALOG" kind="list" /> }
export function PlansPage(){ return <SamplePage title="Coding 套餐" kicker="PLANS" kind="list" /> }
export function MultipliersPage(){ return <SamplePage title="计费倍率" kicker="BILLING" kind="list" /> }
export function CardsPage(){ return <SamplePage title="充值卡" kicker="CARDS" kind="list" /> }
export function RateLimitPage(){ return <SamplePage title="限流" kicker="RATE LIMIT" kind="list" /> }
export function QuotaPage(){ return <SamplePage title="配额" kicker="QUOTA" kind="list" /> }
export function SchedulesPage(){ return <SamplePage title="访问时间" kicker="SCHEDULES" kind="list" /> }
export function AnomalyPage(){ return <SamplePage title="异常策略" kicker="ANOMALY" kind="list" /> }
export function AuditPage(){ return <SamplePage title="审计日志" kicker="AUDIT" kind="list" /> }
export function OpsPage(){ return <SamplePage title="运营" kicker="OPS" kind="analytics" /> }
export function ConfigPage(){ return <SamplePage title="配置" kicker="CONFIG" kind="settings" /> }
export function UpdatePage(){ return <SamplePage title="系统更新" kicker="UPDATE" kind="list" /> }
