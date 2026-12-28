import { useState } from 'react'
import { Trigger, RecordTable, Modal, EmptyState, FormField, TextField, Metric, PageHeader, Pagination, Panel, ComboBox, StatusTag, Toolbar, confirm, toast, type RecordColumn } from '@wavexzore/kern-ui'

export type SampleKind = 'list' | 'detail' | 'settings' | 'analytics' | 'form'
type Row = { id: string; name: string; status: string; amount: string; time: string }
const rows: Row[] = Array.from({ length: 6 }).map((_, i) => ({ id: String(i + 1), name: `记录 ${i + 1}`, status: i % 3 === 0 ? '正常' : i % 3 === 1 ? '待处理' : '停用', amount: `¥ ${(i + 1) * 18}.20`, time: `2026-12-0${i + 1} 10:2${i}` }))

export function SamplePage({ title, kicker, kind = 'list' }: { title: string; kicker: string; kind?: SampleKind }) {
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(1)
  const cols: RecordColumn<Row>[] = [
    { key: 'name', header: '名称', render: (r) => r.name, sortable: true },
    { key: 'status', header: '状态', render: (r) => <StatusTag tone={r.status === '正常' ? 'ok' : r.status === '停用' ? 'outline' : 'warn'}>{r.status}</StatusTag> },
    { key: 'amount', header: '金额', align: 'right', render: (r) => r.amount },
    { key: 'time', header: '时间', render: (r) => <span style={{ fontFamily: 'var(--mono)' }}>{r.time}</span> },
  ]
  return (
    <div className="kern-content">
      <PageHeader kicker={kicker} title={title} description="页面由 Kern UI 组件组合，无裸控件。" actions={<><Trigger variant="default" onClick={() => setOpen(true)}>筛选</Trigger><Trigger onClick={async () => { if (await confirm({ title: '确认创建？', onConfirm: async () => { await new Promise((r) => setTimeout(r, 200)) } })) toast.success('已创建') }}>新建</Trigger></>} />
      <div className="kern-grid" data-cols="5">{[['总记录', '1,280'], ['今日新增', '32'], ['待处理', '8'], ['成功率', '99.2%'], ['平均耗时', '128ms']].map(([l, v]) => <Metric key={l} label={l} value={v} />)}</div>
      {kind === 'settings' ? <Panel title="配置项" description="保存后立即生效"><div className="kern-grid" data-cols="2"><FormField label="名称"><TextField defaultValue={title} /></FormField><FormField label="策略"><ComboBox options={[{ value: 'a', label: '严格' }, { value: 'b', label: '宽松' }]} defaultValue="a" aria-label="策略" /></FormField></div></Panel>
        : kind === 'detail' ? <Panel title="基本信息"><div className="kern-grid" data-cols="2"><FormField label="名称"><TextField defaultValue={title} /></FormField><FormField label="状态"><ComboBox options={[{ value: 'a', label: '正常' }, { value: 'b', label: '停用' }]} defaultValue="a" aria-label="状态" /></FormField></div></Panel>
          : kind === 'analytics' ? <Panel title="趋势" description="近 7 天"><div className="kern-grid" data-cols="3">{[1, 2, 3].map((n) => <Metric key={n} label={`分项 ${n}`} value={`${n * 12}%`} />)}</div></Panel>
            : kind === 'form' ? <Panel title="填写信息"><div className="kern-stack"><FormField label="名称" required><TextField /></FormField><FormField label="说明"><TextField /></FormField><Trigger onClick={() => toast.success('已提交')}>提交</Trigger></div></Panel>
              : <Panel title="列表" foot="数据为演示 fixtures"><Toolbar search={<TextField placeholder="搜索" aria-label="搜索" clearable />} filters={<ComboBox options={[{ value: 'a', label: '全部' }]} placeholder="状态" aria-label="状态" />} actions={<Trigger size="sm">查询</Trigger>} /><RecordTable caption={title} rows={rows} columns={cols} rowKey={(r) => r.id} empty={<EmptyState kind="empty" title="暂无数据" />} /><Pagination page={page} pageSize={20} total={120} onPageChange={setPage} aria-label="分页" /></Panel>}
      <Modal open={open} onOpenChange={setOpen} title="筛选" footer={<><Trigger variant="default" onClick={() => setOpen(false)}>取消</Trigger><Trigger onClick={() => setOpen(false)}>应用</Trigger></>}><FormField label="关键词"><TextField /></FormField></Modal>
    </div>
  )
}
