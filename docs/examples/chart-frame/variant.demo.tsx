import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { ChartFrame } from '@wavexzore/kern-ui'

const data = [
  { hour: '00', value: 42 }, { hour: '04', value: 55 }, { hour: '08', value: 68 },
  { hour: '12', value: 92 }, { hour: '16', value: 74 }, { hour: '20', value: 61 }, { hour: '24', value: 48 },
]

export default function Demo() {
  return (
    <ChartFrame title="请求量" caption="24 小时请求量，14 点达到峰值" summary="峰值出现在 14 点，超过告警线" threshold={{ value: 80, label: '告警线' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -24 }}>
          <CartesianGrid stroke="var(--line)" vertical={false} />
          <XAxis dataKey="hour" tick={{ fontSize: 11, fill: 'var(--ink-3)' }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'var(--ink-3)' }} tickLine={false} axisLine={false} />
          <ReferenceLine y={80} stroke="var(--threshold)" strokeDasharray="4 3" />
          <Line type="monotone" dataKey="value" stroke="var(--ink)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}
