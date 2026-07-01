import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './SideBar'

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-[#f0f4f8]">
      <Header
        onMenuToggle={() => setCollapsed((prev) => !prev)}
        sidebarCollapsed={collapsed}
      />
      <Sidebar collapsed={collapsed} />
      <main
        className="mt-16 min-h-[calc(100vh-64px)] p-7 transition-[margin-left] duration-[280ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ marginLeft: collapsed ? '68px' : '230px' }}
      >
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
