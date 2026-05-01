import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { Sparkles } from 'lucide-react' // Thêm icon cho lung linh

function AuthPage() {
  const [isLoginMode, setIsLoginMode] = useState(true)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const { isAuthenticated, login, register } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated) return <Navigate to="/" replace />

  const onChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const ok = isLoginMode ? login(formData) : register(formData)
    if (!ok) {
      setError('Vui lòng nhập đầy đủ thông tin.')
      return
    }
    navigate('/')
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* --- PHẦN TRÁI: FORM ĐĂNG NHẬP --- */}
      <div className="flex w-full flex-col justify-center px-6 py-12 md:w-1/2 lg:px-20 xl:px-32">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-10 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Sparkles size={24} />
            </div>
            <span className="text-2xl font-bold text-brand-600">HanViet Learn</span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900">
            {isLoginMode ? 'Chào mừng trở lại' : 'Bắt đầu hành trình'}
          </h1>
          <p className="mt-2 text-slate-500">
            {isLoginMode 
              ? 'Đăng nhập để tiếp tục lộ trình học tiếng Hàn của bạn.' 
              : 'Tạo tài khoản miễn phí và học tiếng Hàn cùng cộng đồng.'}
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            {!isLoginMode && (
              <div>
                <label className="text-sm font-medium text-slate-700">Họ và tên</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={onChange}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
                  placeholder="Nguyễn Văn A"
                />
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={onChange}
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
                placeholder="duc.dev@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Mật khẩu</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={onChange}
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm font-medium text-red-500">{error}</p>}

            <button className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white shadow-lg shadow-brand-200 transition hover:bg-brand-700 active:scale-[0.98]">
              {isLoginMode ? 'Đăng nhập' : 'Tạo tài khoản ngay'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLoginMode((prev) => !prev)
                setError('')
              }}
              className="text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              {isLoginMode ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}
            </button>
          </div>
        </div>
      </div>

      {/* --- PHẦN PHẢI: HÌNH ẢNH TRANG TRÍ (Ẩn trên mobile) --- */}
      <div className="relative hidden w-1/2 md:block">
        <img
          src="https://images.unsplash.com/photo-1516534775068-ba3e7458af70?auto=format&fit=crop&w=1200&q=80"
          alt="Học tiếng Hàn"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 to-transparent" />
        
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <blockquote className="text-2xl font-medium italic">
            "Ngôn ngữ là chìa khóa mở ra cánh cửa văn hóa. Hãy để HanViet Learn cùng bạn chinh phục tiếng Hàn mỗi ngày."
          </blockquote>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-slate-200" />
              ))}
            </div>
            <p className="text-sm font-medium text-slate-200">Hơn 1,000+ học viên đang tham gia học tập</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage