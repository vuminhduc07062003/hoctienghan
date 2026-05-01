import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './Navbar'

function AppShell() {
  // Quản lý trạng thái đóng mở Sidebar tại đây
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Truyền state xuống Navbar để xử lý click */}
      <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

      <div className="flex pt-16">
        {/* Phần Main Content sẽ tự co giãn margin theo Sidebar */}
        <main
          className={`flex-1 transition-all duration-300 ${
            isSidebarOpen ? 'md:ml-64' : 'md:ml-20'
          }`}
        >
          <div className="mx-auto w-full max-w-10xl px-4 py-6 md:px-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppShell