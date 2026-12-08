import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

import { CHART_COLORS } from '../../lib/theme'

const tooltipStyle = { borderRadius: 12, border: '1px solid rgba(0,0,0,0.06)', fontSize: 12 }

/**
 * One wrapper for all chart types so pages stay declarative.
 * type: 'bar' | 'line' | 'area' | 'pie'
 * xKey: category key; series: [{ key, label, color? }]   (pie uses series[0].key as value and xKey as name)
 */
export default function ChartImpl({ type = 'bar', data, xKey, series, height = 260, stacked = false, legend = series?.length > 1 }) {
  const axes = (
    <>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
      <XAxis dataKey={xKey} tickLine={false} axisLine={false} fontSize={12} stroke="#888" />
      <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#888" width={36} />
      <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(212,175,55,0.08)' }} />
      {legend && <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />}
    </>
  )
  const color = (s, i) => s.color || CHART_COLORS[i % CHART_COLORS.length]

  let chart
  if (type === 'pie') {
    const s = series[0]
    chart = (
      <PieChart>
        <Pie data={data} dataKey={s.key} nameKey={xKey} innerRadius="55%" outerRadius="85%" paddingAngle={3}>
          {data.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    )
  } else if (type === 'line') {
    chart = <LineChart data={data}>{axes}{series.map((s, i) => <Line key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={color(s, i)} strokeWidth={2.5} dot={false} />)}</LineChart>
  } else if (type === 'area') {
    chart = (
      <AreaChart data={data}>
        <defs>
          {series.map((s, i) => (
            <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color(s, i)} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color(s, i)} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        {axes}
        {series.map((s, i) => <Area key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={color(s, i)} strokeWidth={2.5} fill={`url(#grad-${s.key})`} />)}
      </AreaChart>
    )
  } else {
    chart = <BarChart data={data}>{axes}{series.map((s, i) => <Bar key={s.key} dataKey={s.key} name={s.label} fill={color(s, i)} radius={[6, 6, 0, 0]} stackId={stacked ? 'a' : undefined} maxBarSize={36} />)}</BarChart>
  }

  return <div style={{ height }}><ResponsiveContainer width="100%" height="100%">{chart}</ResponsiveContainer></div>
}
