import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './SideBar'

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#f0f4f8]">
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
        className={`mt-16 min-h-[calc(100vh-64px)] p-2 md:p-4 lg:p-6 xl:p-7 transition-left duration-280 ease-in-out ml-0 ${collapsed ? 'lg:ml-17' : 'lg:ml-62.5'}`}
      >
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
