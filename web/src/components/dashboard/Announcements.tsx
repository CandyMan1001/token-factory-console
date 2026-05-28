import { ANNOUNCEMENTS } from '../../data/mock'

export default function Announcements() {
  return (
    <div className="clay-card overflow-hidden">
      <div className="px-6 py-5">
        <h3 className="text-lg font-bold text-slate-800">系统公告</h3>
        <p className="mt-0.5 text-sm text-slate-500">最新平台通知与更新</p>
      </div>
      <ul className="space-y-3 px-4 pb-4">
        {ANNOUNCEMENTS.map((item, index) => (
          <li
            key={item.title}
            className={`rounded-3xl p-4 transition hover:opacity-95 ${
              index === 0 ? 'bg-sky-50' : 'bg-slate-50'
            }`}
          >
            <div className="flex items-start gap-2">
              <h4 className="flex-1 text-sm font-bold text-slate-800">{item.title}</h4>
              {'tag' in item && item.tag && (
                <span className="shrink-0 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-600">
                  {item.tag}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.body}</p>
            <p className="mt-2 text-xs font-medium text-slate-400">{item.date}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
