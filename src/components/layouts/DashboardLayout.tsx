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
          className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm z-[55] lg:hidden transition-all duration-300" 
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
        className={`mt-16 min-h-[calc(100vh-64px)] p-4 sm:p-7 transition-[margin-left] duration-[280ms] ease-[cubic-bezier(0.4,0,0.2,1)] ml-0 ${collapsed ? 'lg:ml-[68px]' : 'lg:ml-[250px]'}`}
      >
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
