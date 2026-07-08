import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './SideBar'

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="h-[100dvh] bg-[#f0f4f8] flex flex-col overflow-hidden">
      <Header
        onMenuToggle={() => setCollapsed((prev) => !prev)}
        onMobileMenuToggle={() => setMobileOpen(true)}
        sidebarCollapsed={collapsed}
      />

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm z-55 lg:hidden transition-all duration-300"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <Sidebar
        collapsed={mobileOpen ? false : collapsed}
        mobileOpen={mobileOpen}
        onMenuToggle={() => setCollapsed((prev) => !prev)}
        onMobileClose={() => setMobileOpen(false)}
      />
      <main
        className={`mt-16 flex-1 overflow-y-auto flex flex-col px-4 sm:px-5 lg:px-6 xl:px-7 pb-4 sm:pb-5 lg:pb-6 xl:pb-7 pt-3 sm:pt-4 lg:pt-5 xl:pt-5 transition-left duration-280 ease-in-out ml-0 ${collapsed ? 'lg:ml-17' : 'lg:ml-62.5'}`}
      >
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
