import { KeyRound, Play, Sparkles } from 'lucide-react'
import Sidebar from '../components/layout/Sidebar'
import TopBar from '../components/layout/TopBar'
import StatCards from '../components/dashboard/StatCards'
import ChartsSection from '../components/dashboard/ChartsSection'
import RecentCallsTable from '../components/dashboard/RecentCallsTable'
import Announcements from '../components/dashboard/Announcements'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-[#fefcf3] to-pink-50">
      <div className="flex min-h-screen gap-6 p-6 lg:gap-8 lg:p-8">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <TopBar />

          <main className="flex flex-1 flex-col gap-6">
            {/* 欢迎横幅 - 粘土渐变 */}
            <div className="clay-banner flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-blue-400 to-purple-400 px-8 py-6 text-white">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  全新上线 v2.0
                </span>
                <h2 className="text-2xl font-bold">欢迎回来，张三</h2>
                <p className="mt-2 text-sm text-blue-50/90">
                  今天是 2025 年 6 月 15 日，你的账户状态正常，所有服务运行良好
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-2xl bg-white/20 px-5 py-2.5 text-sm font-medium backdrop-blur transition hover:bg-white/30"
                >
                  <KeyRound className="h-4 w-4" />
                  创建 API 密钥
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-2xl bg-white px-5 py-2.5 text-sm font-semibold text-purple-600 shadow-sm transition hover:bg-purple-50"
                >
                  <Play className="h-4 w-4" />
                  进入 Playground
                </button>
              </div>
            </div>

            <StatCards />
            <ChartsSection />
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <RecentCallsTable />
              </div>
              <Announcements />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
