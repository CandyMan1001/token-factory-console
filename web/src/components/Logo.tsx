import { Cpu } from 'lucide-react'

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-purple-400 shadow-md">
        <Cpu className="h-5 w-5 text-white" strokeWidth={2.2} />
      </div>
      {!compact && (
        <span className="text-xl font-bold tracking-tight text-slate-800">
          TokenFactory
        </span>
      )}
    </div>
  )
}
