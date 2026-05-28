import { useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { MODEL_USAGE, TREND_DATA } from '../../data/mock'

const periods = ['7天', '30天', '90天'] as const

export default function ChartsSection() {
  const [period, setPeriod] = useState<(typeof periods)[number]>('30天')

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div className="clay-card p-6 xl:col-span-2">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800">API 调用量趋势</h3>
            <p className="mt-1 text-sm text-slate-500">近 30 天调用量变化情况</p>
          </div>
          <div className="flex rounded-2xl bg-slate-100 p-1">
            {periods.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`rounded-xl px-4 py-1.5 text-sm font-medium transition ${
                  period === p
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={TREND_DATA} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="clayCallsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#c084fc" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v / 1000}k`}
                domain={[0, 500000]}
                ticks={[0, 100000, 200000, 300000, 400000, 500000]}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 16,
                  border: 'none',
                  boxShadow: '8px 8px 24px rgba(0,0,0,0.08)',
                  fontSize: 13,
                }}
              />
              <Area
                type="monotone"
                dataKey="calls"
                stroke="#60a5fa"
                strokeWidth={3}
                fill="url(#clayCallsGradient)"
                dot={{ r: 4, fill: '#fff', stroke: '#60a5fa', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#60a5fa', stroke: '#fff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="clay-card p-6">
        <h3 className="text-lg font-bold text-slate-800">模型使用占比</h3>
        <p className="mt-1 text-sm text-slate-500">本月各模型调用量分布</p>
        <div className="relative mx-auto my-2 h-52">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={[...MODEL_USAGE]}
                dataKey="percent"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={56}
                outerRadius={80}
                paddingAngle={3}
                stroke="#fff"
                strokeWidth={3}
              >
                {MODEL_USAGE.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs text-slate-400">总 Token</span>
            <span className="text-lg font-bold text-slate-800">89.2M</span>
          </div>
        </div>
        <ul className="space-y-2.5">
          {MODEL_USAGE.map((m) => (
            <li key={m.name} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2.5 text-slate-600">
                <span
                  className="h-3 w-3 rounded-full shadow-sm"
                  style={{ backgroundColor: m.color }}
                />
                {m.name}
              </span>
              <span className="font-semibold text-slate-800">{m.percent}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
