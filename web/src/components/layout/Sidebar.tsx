import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Boxes,
  Wrench,
  Key,
  BarChart3,
  Wallet,
  Users,
  Shield,
  BookOpen,
} from 'lucide-react'
import Logo from '../Logo'
import { NAV_ITEMS } from '../../data/mock'

const iconMap = {
  'layout-dashboard': LayoutDashboard,
  boxes: Boxes,
  wrench: Wrench,
  key: Key,
  'bar-chart-3': BarChart3,
  wallet: Wallet,
  users: Users,
  shield: Shield,
  'book-open': BookOpen,
} as const

export default function Sidebar() {
  const { pathname } = useLocation()

  return (
    <aside className="clay-sidebar flex w-[260px] shrink-0 flex-col self-stretch bg-white">
      <div className="p-5">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto px-4">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon]
          const isActive = item.key === 'overview' && pathname === '/dashboard'

          const className = `flex w-full items-center gap-3 rounded-[20px] px-4 py-2.5 text-sm font-medium transition ${
            isActive
              ? 'bg-blue-100 text-blue-700 shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.6),inset_2px_2px_4px_rgba(0,0,0,0.04)]'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`

          if (item.key === 'overview') {
            return (
              <Link key={item.key} to={item.path} className={className}>
                <Icon className="h-[18px] w-[18px] shrink-0" />
                {item.label}
              </Link>
            )
          }

          return (
            <button
              key={item.key}
              type="button"
              className={className}
              onClick={(e) => e.preventDefault()}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="p-5">
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-purple-400 text-sm font-semibold text-white shadow-md">
            张
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800">张三</p>
            <p className="text-xs text-slate-500">超级管理员</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
