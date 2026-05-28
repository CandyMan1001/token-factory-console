import { Bell, ChevronRight, HelpCircle, Search } from 'lucide-react'

export default function TopBar() {
  return (
    <header className="clay-card flex h-20 shrink-0 items-center justify-between px-8">
      <nav className="flex items-center gap-2 text-sm">
        <span className="text-slate-500">首页</span>
        <ChevronRight className="h-4 w-4 text-slate-300" />
        <span className="font-semibold text-slate-800">控制台概览</span>
      </nav>

      <div className="flex items-center gap-3">
        <div className="flex h-11 w-72 items-center gap-2 rounded-2xl bg-slate-50 px-4">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder="搜索模型、文档、API..."
            className="w-full border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
        </div>
        <button
          type="button"
          className="clay-card-sm flex h-11 w-11 items-center justify-center text-slate-500 transition hover:text-slate-700"
          aria-label="通知"
        >
          <Bell className="h-[18px] w-[18px]" />
        </button>
        <button
          type="button"
          className="clay-card-sm flex h-11 w-11 items-center justify-center text-slate-500 transition hover:text-slate-700"
          aria-label="帮助"
        >
          <HelpCircle className="h-[18px] w-[18px]" />
        </button>
      </div>
    </header>
  )
}
