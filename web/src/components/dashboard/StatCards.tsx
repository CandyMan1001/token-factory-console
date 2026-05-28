import { Activity, Coins, Cpu, TrendingDown, TrendingUp, Zap } from 'lucide-react'
import { STAT_CARDS } from '../../data/mock'

const icons = {
  blue: Activity,
  violet: Zap,
  emerald: Coins,
  amber: Cpu,
} as const

const iconBg = {
  blue: 'bg-blue-100 text-blue-500',
  violet: 'bg-purple-100 text-purple-500',
  emerald: 'bg-emerald-100 text-emerald-500',
  amber: 'bg-amber-100 text-amber-600',
} as const

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {STAT_CARDS.map((card) => {
        const Icon = icons[card.color]
        const TrendIcon = card.positive ? TrendingUp : TrendingDown
        const trendColor = card.positive ? 'text-emerald-500' : 'text-red-500'
        const trendBg = card.positive ? 'bg-emerald-100' : 'bg-red-100'

        return (
          <div key={card.title} className="clay-card p-6">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium text-slate-600">{card.title}</span>
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconBg[card.color]}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-800">
              {card.value}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${trendBg} ${trendColor}`}
              >
                <TrendIcon className="h-3.5 w-3.5" />
                {card.change}
              </span>
              <span className="text-sm text-slate-400">{card.changeLabel}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
