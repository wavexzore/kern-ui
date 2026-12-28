import { SamplePage } from './SamplePage'

export function OverviewPage(){ return <SamplePage title="总览" kicker="OVERVIEW" kind="list" /> }
export function OperationsPage(){ return <SamplePage title="运营分析" kicker="OPERATIONS" kind="analytics" /> }
export function MembersPage(){ return <SamplePage title="成员" kicker="MEMBER" kind="list" /> }
export function MemberDetailPage(){ return <SamplePage title="成员详情" kicker="MEMBER" kind="detail" /> }
export function DepartmentsPage(){ return <SamplePage title="部门" kicker="DEPARTMENT" kind="list" /> }
export function BranchesPage(){ return <SamplePage title="分支" kicker="BRANCH" kind="list" /> }
export function GovernancePage(){ return <SamplePage title="治理中心" kicker="GOVERNANCE" kind="list" /> }
export function ApiKeysPage(){ return <SamplePage title="API Key" kicker="API KEYS" kind="list" /> }
export function AssetsPage(){ return <SamplePage title="租户资产" kicker="ASSETS" kind="list" /> }
export function ModelsPolicyPage(){ return <SamplePage title="模型策略" kicker="MODELS" kind="list" /> }
export function WalletPage(){ return <SamplePage title="钱包" kicker="WALLET" kind="list" /> }
export function CostPage(){ return <SamplePage title="成本" kicker="COST" kind="list" /> }
export function OrdersPage(){ return <SamplePage title="订单" kicker="ORDERS" kind="list" /> }
export function RechargePage(){ return <SamplePage title="充值" kicker="RECHARGE" kind="list" /> }
export function StorePage(){ return <SamplePage title="资源商店" kicker="STORE" kind="list" /> }
export function SettingsPage(){ return <SamplePage title="设置" kicker="SETTINGS" kind="settings" /> }
export function InvitationsPage(){ return <SamplePage title="我的邀请" kicker="INVITES" kind="list" /> }
export function RewardsPage(){ return <SamplePage title="邀请奖励" kicker="REWARDS" kind="list" /> }
