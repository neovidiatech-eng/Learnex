import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from './Header'
import Sidebar from './SideBar'

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { i18n } = useTranslation()
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar')

  return (
    <div className="h-dvh bg-[#f0f4f8] flex flex-col">
      <Header
        onMenuToggle={() => setCollapsed((prev) => !prev)}
        onMobileMenuToggle={() => setMobileOpen(true)}
        sidebarCollapsed={collapsed}
      />

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm z-30 lg:hidden transition-all duration-300"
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
        className={`mt-16 flex-1 overflow-y-auto flex flex-col px-4 sm:px-5 lg:px-6 xl:px-7 pb-4 sm:pb-5 lg:pb-6 xl:pb-7 pt-3 sm:pt-4 lg:pt-5 xl:pt-5 transition-[margin] duration-280 ease-in-out ${
          isRtl
            ? collapsed ? 'lg:mr-17 lg:ml-0' : 'lg:mr-62.5 lg:ml-0'
            : collapsed ? 'lg:ml-17 lg:mr-0' : 'lg:ml-62.5 lg:mr-0'
        }`}
      >
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
