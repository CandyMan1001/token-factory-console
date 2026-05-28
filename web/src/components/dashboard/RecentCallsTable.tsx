import { RECENT_CALLS } from '../../data/mock'

function StatusBadge({ status }: { status: 'success' | 'failed' }) {
  if (status === 'success') {
    return (
      <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">
        成功
      </span>
    )
  }
  return (
    <span className="inline-flex rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-600">
      失败
    </span>
  )
}

export default function RecentCallsTable() {
  return (
    <div className="clay-card overflow-hidden">
      <div className="flex items-center justify-between px-6 py-5">
        <div>
          <h3 className="text-lg font-bold text-slate-800">最近调用记录</h3>
          <p className="mt-0.5 text-sm text-slate-500">最新 10 条 API 调用记录</p>
        </div>
        <button
          type="button"
          className="clay-card-sm px-4 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-800"
        >
          查看全部
        </button>
      </div>
      <div className="overflow-x-auto px-2 pb-2">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="text-slate-500">
              <th className="px-4 py-3 font-medium">调用时间</th>
              <th className="px-4 py-3 font-medium">模型</th>
              <th className="px-4 py-3 font-medium">调用者</th>
              <th className="px-4 py-3 font-medium">Token 消耗</th>
              <th className="px-4 py-3 font-medium">状态</th>
              <th className="px-4 py-3 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_CALLS.map((row, i) => (
              <tr
                key={row.time}
                className={`transition hover:bg-slate-50/80 ${
                  i % 2 === 0 ? 'bg-slate-50/50' : ''
                }`}
              >
                <td className="rounded-l-2xl px-4 py-3.5 text-slate-600">{row.time}</td>
                <td className="px-4 py-3.5 font-semibold text-slate-800">{row.model}</td>
                <td className="px-4 py-3.5 text-slate-600">{row.caller}</td>
                <td className="px-4 py-3.5 text-slate-600">{row.tokens}</td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={row.status} />
                </td>
                <td className="rounded-r-2xl px-4 py-3.5">
                  <button
                    type="button"
                    className="text-sm font-semibold text-blue-500 hover:text-blue-600"
                  >
                    查看详情
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
