import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  MessageCircle,
  Building2,
  Shield,
} from 'lucide-react'
import Logo from '../components/Logo'
import { LOGIN_HERO_IMAGE } from '../data/mock'

export default function LoginPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-[#fefcf3] to-pink-50">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] gap-6 p-6 lg:gap-8 lg:p-8">
        {/* 左侧表单区 */}
        <div className="flex w-full flex-col justify-between lg:w-1/2">
          <Logo />

          <div className="clay-card mx-auto w-full max-w-md p-8 lg:p-10">
            <div className="mb-8">
              <h1 className="text-4xl font-bold tracking-tight text-slate-800">
                欢迎回来
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-500">
                登录你的 TokenFactory 控制台，管理你的大模型 API 服务
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  邮箱地址
                </label>
                <div className="clay-input flex h-12 items-center gap-3 px-4 transition">
                  <Mail className="h-[18px] w-[18px] shrink-0 text-blue-400" />
                  <input
                    type="email"
                    placeholder="请输入邮箱地址"
                    className="w-full border-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">密码</label>
                  <button
                    type="button"
                    className="text-sm font-semibold text-blue-500 transition hover:text-purple-500"
                  >
                    忘记密码？
                  </button>
                </div>
                <div className="clay-input flex h-12 items-center gap-3 px-4 transition">
                  <Lock className="h-[18px] w-[18px] shrink-0 text-purple-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="请输入密码"
                    className="w-full border-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-slate-400 transition hover:text-slate-600"
                    aria-label={showPassword ? '隐藏密码' : '显示密码'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-[18px] w-[18px]" />
                    ) : (
                      <Eye className="h-[18px] w-[18px]" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-5 w-5 rounded-md border-slate-300 text-blue-500 focus:ring-blue-300"
                />
                <span className="text-sm text-slate-500">记住我 30 天</span>
              </label>

              <button
                type="submit"
                className="clay-btn-primary flex h-12 w-full items-center justify-center gap-2 text-base font-bold text-white"
              >
                <Shield className="h-4 w-4" />
                登录控制台
              </button>

              <div className="flex items-center gap-4 py-1">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                <span className="text-sm text-slate-400">或使用其他方式登录</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="clay-card-sm flex h-12 items-center justify-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-slate-900"
                >
                  <MessageCircle className="h-5 w-5 text-emerald-500" />
                  微信
                </button>
                <button
                  type="button"
                  className="clay-card-sm flex h-12 items-center justify-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-slate-900"
                >
                  <Building2 className="h-5 w-5 text-blue-500" />
                  企业微信
                </button>
              </div>

              <p className="pt-1 text-center text-sm text-slate-500">
                还没有账号？{' '}
                <button
                  type="button"
                  className="font-bold text-blue-500 transition hover:text-purple-500"
                >
                  立即注册
                </button>
              </p>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-slate-400 lg:text-left">
            © 2025 TokenFactory Inc. 保留所有权利
          </p>
        </div>

        {/* 右侧图片区 */}
        <div className="hidden min-h-0 flex-1 lg:flex">
          <div className="clay-hero relative h-full w-full overflow-hidden">
            <img
              src={LOGIN_HERO_IMAGE}
              alt="数据中心算力"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(240,249,255,0.88) 0%, rgba(254,252,243,0.45) 22%, rgba(255,246,251,0.08) 40%, transparent 52%, rgba(15,23,42,0.08) 75%, rgba(0,0,0,0.32) 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
