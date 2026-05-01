import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/useAuth'
import { 
  Menu, X, BookOpen, Type, 
  GraduationCap, LayoutDashboard, LogOut, House
} from 'lucide-react'

function Navbar({ isSidebarOpen = true, setIsSidebarOpen = () => {} }) {
  const [showDropdown, setShowDropdown] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const handleSidebarLinkClick = () => {
    if (window.innerWidth < 768) setIsSidebarOpen(false)
  }

  // Hàm helper để kiểm tra trạng thái active chính xác cho từng URL
  const getNavClass = (targetPath) => {
    const currentFullRoot = location.pathname + location.search
    const isActive = currentFullRoot === targetPath
    const isLessonsRootActive =
      targetPath === '/lessons' &&
      location.pathname === '/lessons' &&
      !location.search.includes('topic=')

    return `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
      isActive || isLessonsRootActive
        ? 'bg-brand-50 text-brand-600 font-semibold'
        : 'text-slate-600 hover:bg-slate-50 hover:text-brand-600'
    }`
  }

  return (
    <>
      {/* --- THANH NAVBAR PHÍA TRÊN --- */}
      <header className="fixed top-0 z-30 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="rounded-lg p-1.5 transition hover:bg-slate-100"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link to="/" className="text-xl font-bold text-brand-600">
              HanViet Learn
            </Link>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 font-semibold text-brand-600 ring-1 ring-brand-100"
            >
              {user?.avatar ?? 'U'}
            </button>
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white p-2 shadow-xl ring-1 ring-black/5">
                <p className="px-3 py-2 text-sm font-medium text-slate-900 truncate">{user?.name}</p>
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-500 transition hover:bg-red-50"
                >
                  <LogOut size={16} />
                  <span>Đăng xuất</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* --- THANH SIDEBAR BÊN TRÁI --- */}
      <aside
        className={`fixed left-0 top-16 z-20 h-[calc(100vh-64px)] border-r border-slate-200 bg-white transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-0 -translate-x-full md:w-20 md:translate-x-0'
        }`}
      >
        <nav className="flex flex-col gap-2 p-4 overflow-hidden">
          <Link to="/" className={getNavClass('/')} onClick={handleSidebarLinkClick}>
            <House size={20} className="shrink-0" />
            {isSidebarOpen && <span className="whitespace-nowrap">Trang chủ</span>}
          </Link>

          {/* Dashboard dùng NavLink gốc vì path khác biệt hoàn toàn */}
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
              isActive ? 'bg-brand-50 text-brand-600 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-brand-600'
            }`}
            onClick={handleSidebarLinkClick}
          >
            <LayoutDashboard size={20} className="shrink-0" />
            {isSidebarOpen && <span className="whitespace-nowrap">Bảng điều khiển</span>}
          </NavLink>
          
          <div className="my-2 border-t border-slate-100" />

          {/* Các mục cùng root /lessons thì dùng hàm so sánh thủ công */}
          <Link
            to="/lessons"
            className={getNavClass('/lessons')}
            onClick={handleSidebarLinkClick}
          >
            <GraduationCap size={20} className="shrink-0" />
            {isSidebarOpen && <span className="whitespace-nowrap">Lộ trình học</span>}
          </Link>

          <Link
            to="/lessons?topic=Vocabulary"
            className={getNavClass('/lessons?topic=Vocabulary')}
            onClick={handleSidebarLinkClick}
          >
            <Type size={20} className="shrink-0" />
            {isSidebarOpen && <span className="whitespace-nowrap">Từ vựng</span>}
          </Link>

          <Link
            to="/lessons?topic=Grammar"
            className={getNavClass('/lessons?topic=Grammar')}
            onClick={handleSidebarLinkClick}
          >
            <BookOpen size={20} className="shrink-0" />
            {isSidebarOpen && <span className="whitespace-nowrap">Ngữ pháp</span>}
          </Link>
        </nav>
      </aside>
    </>
  )
}

export default Navbar