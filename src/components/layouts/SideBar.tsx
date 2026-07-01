import { NavLink } from 'react-router-dom'
import type { ReactNode } from 'react';
import { Users, LayoutDashboard, GraduationCap, BookOpen, Tag, BookMarked, Layers, Award, Bell, ChartNoAxesColumnDecreasing, DollarSign, Shield, Settings } from 'lucide-react';


interface NavItem {
  label: string
  path: string
  icon: ReactNode
}

interface NavGroup {
  title: string
  items: NavItem[]
}


interface SidebarProps {
  collapsed: boolean
  onMenuToggle?: () => void
  mobileOpen?: boolean
  onMobileClose?: () => void
}

const Sidebar = ({ collapsed, onMenuToggle, mobileOpen, onMobileClose }: SidebarProps) => {
  return (
    <aside
      className={`fixed top-0 bottom-0 bg-gradient-to-b from-[#163f5f] from-75% to-[#163f5f]/80 text-white border-r border-[#163f5f] flex flex-col overflow-hidden transition-[transform,width] duration-[280ms] ease-[cubic-bezier(0.4,0,0.2,1)] z-[60] 
        w-[280px] ${collapsed ? 'lg:w-[68px]' : 'lg:w-[250px]'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 left-0`}
    >
      {/* Brand Section */}
      <div className={`h-16 flex items-center flex-shrink-0 border-b border-white/10 ${collapsed ? 'justify-center' : 'px-5'}`}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-[8px] flex items-center justify-center text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#2a6b9e 0%,#163f5f 100%)', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor" />
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
      {/* Nav */}
      <nav className="flex-1 overflow-y-auto  overflow-x-hidden py-4 scrollbar-thin">
        {navGroups.map((group) => (
          <div key={group.title} className="mb-1.5">
            {!collapsed && (
              <span className="block text-[10px] font-bold tracking-[0.9px] uppercase text-[#8b9ab0] px-5 pt-2 pb-1 whitespace-nowrap">
                {group.title}
              </span>
            )}
            <ul className="list-none m-0 p-0">
              {group.items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      [
                        'flex items-center gap-[11px] mx-2 my-0.5 h-10 rounded-[10px] text-[13.5px] font-medium no-underline whitespace-nowrap overflow-hidden relative transition-all duration-150',
                        collapsed ? 'justify-center px-0' : 'px-3',
                        isActive
                          ? 'bg-[#163f5f]/10 text-[#163f5f] font-semibold'
                          : 'text-[#4a6680] hover:bg-[#163f5f]/6 hover:text-[#163f5f]',
                      ].join(' ')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {/* Active left accent bar */}
                        {isActive && (
                          <span className="absolute left-0 top-2 bottom-2 w-[3px] bg-[#163f5f] rounded-r-sm -ml-2" />
                        )}
                        <span className="flex items-center justify-center w-5 h-5 flex-shrink-0">
                          {item.icon}
                        </span>
                        {!collapsed && (
                          <>
                            <span className="flex-1 overflow-hidden text-ellipsis">{item.label}</span>
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#163f5f] ml-auto flex-shrink-0" />
                            )}
                          </>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          {!collapsed && <span className="text-[17px] font-bold tracking-tight text-white">Learnix</span>}
        </div>

        {/* Desktop Collapse Button */}
        {!collapsed && (
          <button
            onClick={onMenuToggle}
            aria-label="Collapse sidebar"
            className="hidden lg:flex ml-auto w-7 h-7 items-center justify-center rounded-lg text-white/40 hover:cursor-pointer hover:text-white hover:bg-white/10 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
        )}

        {/* Mobile Close Button */}
        <button
          onClick={onMobileClose}
          aria-label="Close sidebar"
          className="lg:hidden ml-auto w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 text-white hover:cursor-pointer hover:bg-white/20 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
          </svg>
        </button>
      </div>

      {/* Nav */}
      <nav className={`flex-1 overflow-y-auto scrollbar-hide text-white p-3 pt-5 ${collapsed ? 'space-y-2' : 'space-y-6'}`}>
        {/* Overview */}
        <div>
          {!collapsed && <h3 className='text-white/40 text-[11px] uppercase tracking-[0.15em] font-bold mb-2 px-3'>Overview</h3>}
          <ul className={collapsed ? 'space-y-2' : 'space-y-0.5'}>
            <li className={`text-white bg-white/10 hover:bg-white/15 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <LayoutDashboard size={18} className="flex-shrink-0" />
              {!collapsed && <span>Dashboard</span>}
            </li>
          </ul>
        </div>

        {/* People */}
        <div>
          {!collapsed && <h3 className='text-white/40 text-[11px] uppercase tracking-[0.15em] font-bold mb-2 px-3'>People</h3>}
          <ul className={collapsed ? 'space-y-2' : 'space-y-0.5'}>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <Users size={18} className="flex-shrink-0" />
              {!collapsed && <span>Students</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <GraduationCap size={18} className="flex-shrink-0" />
              {!collapsed && <span>Teachers</span>}
            </li>
          </ul>
        </div>

        {/* Content */}
        <div>
          {!collapsed && <h3 className='text-white/40 text-[11px] uppercase tracking-[0.15em] font-bold mb-2 px-3'>Content</h3>}
          <ul className={collapsed ? 'space-y-2' : 'space-y-0.5'}>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <BookOpen size={18} className="flex-shrink-0" />
              {!collapsed && <span>Courses</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <Tag size={18} className="flex-shrink-0" />
              {!collapsed && <span>Categories</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <BookMarked size={18} className="flex-shrink-0" />
              {!collapsed && <span>Lessons</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <Layers size={18} className="flex-shrink-0" />
              {!collapsed && <span>Enrollments</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <Award size={18} className="flex-shrink-0" />
              {!collapsed && <span>Certificates</span>}
            </li>
          </ul>
        </div>

        {/* Platform */}
        <div>
          {!collapsed && <h3 className='text-white/40 text-[11px] uppercase tracking-[0.15em] font-bold mb-2 px-3'>Platform</h3>}
          <ul className={collapsed ? 'space-y-2' : 'space-y-0.5'}>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <Bell size={18} className="flex-shrink-0" />
              {!collapsed && <span>Notifications</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <ChartNoAxesColumnDecreasing size={18} className="flex-shrink-0" />
              {!collapsed && <span>Reports</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <DollarSign size={18} className="flex-shrink-0" />
              {!collapsed && <span>Finance</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <Shield size={18} className="flex-shrink-0" />
              {!collapsed && <span>Roles & Permissions</span>}
            </li>
            <li className={`text-[#a5b4cb] hover:text-white hover:bg-white/10 flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'}`}>
              <Settings size={18} className="flex-shrink-0" />
              {!collapsed && <span>Settings</span>}
            </li>
          </ul>
        </div>
      </nav>

      <hr className="border-t border-white/10 mx-4 mb-2 mt-2" />

      {/* Footer user card */}
      <div className={`mx-2 mb-2 p-1 hover:cursor-pointer rounded-xl border border-[#163f5f]/12 bg-[#163f5f]/6 flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'}`}>
        <div className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,#163f5f 0%,#2a6b9e 100%)' }}>
          AD
        </div>
        {!collapsed && (
          <>
            <div className="flex-1 flex flex-col overflow-hidden">
              <span className="text-[12.5px] text-white font-semibold truncate">Admin User</span>
              <span className="text-[11px] text-white/60 truncate">admin@learnix.com</span>
            </div>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded-[7px] border-none bg-transparent text-[#8b9ab0] hover:text-[#163f5f] hover:bg-[#163f5f]/10 cursor-pointer transition-all flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <polyline points="16 17 21 12 16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Expand Button when collapsed */}
      {collapsed && (
        <div className="px-2 pb-4 flex justify-center">
          <button
            onClick={onMenuToggle}
            aria-label="Expand sidebar"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-white/60 hover:cursor-pointer hover:text-white hover:bg-white/10 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
