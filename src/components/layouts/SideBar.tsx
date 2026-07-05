import { NavLink } from 'react-router-dom';
import { Users, LayoutDashboard, GraduationCap, BookOpen, Tag, BookMarked, Layers, Award, Bell, ChartNoAxesColumnDecreasing, DollarSign, Shield, Settings } from 'lucide-react';

interface NavItem {
  label: string
  path: string
  icon: React.ElementType
}

interface NavGroup {
  title: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard }
    ]
  },
  {
    title: 'People',
    items: [
      { label: 'Students', path: '/students', icon: Users },
      { label: 'Teachers', path: '/teachers', icon: GraduationCap }
    ]
  },
  {
    title: 'Content',
    items: [
      { label: 'Courses', path: '/courses', icon: BookOpen },
      { label: 'Categories', path: '/categories', icon: Tag },
      { label: 'Sessions', path: '/sessions', icon: BookMarked },
      { label: 'Enrollments', path: '/enrollments', icon: Layers },
      { label: 'Certificates', path: '/certificates', icon: Award }
    ]
  },
  {
    title: 'Operations',
    items: [
      { label: 'Reviews & Ratings', path: '/reviews', icon: BookOpen },
      { label: 'Requests', path: '/requests', icon: Tag },
      { label: 'Coupons', path: '/coupons', icon: Tag },
      { label: 'Offers & Promotions', path: '/offers', icon: Tag },


    ]
  },
  {
    title: 'Platform',
    items: [
      { label: 'Notifications', path: '/notifications', icon: Bell },
      { label: 'Reports', path: '/reports', icon: ChartNoAxesColumnDecreasing },
      { label: 'Finance', path: '/finance', icon: DollarSign },
      { label: 'Roles & Permissions', path: '/roles', icon: Shield },
      { label: 'Settings', path: '/settings', icon: Settings }
    ]
  }
];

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
          <div className="w-10 h-10 rounded-[8px] flex items-center justify-center text-white flex-shrink-0"
            style={{ backgroundColor: "white", boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
            <img src="/LEARNEX Visual identity.png" alt="logo" className="w-full h-full object-cover" />
          </div>
          {!collapsed && <span className="text-[17px] font-bold tracking-tight text-white">Learnex</span>}
        </div>

        {/* Desktop Collapse Button */}
        {!collapsed && (
          <button
            onClick={onMenuToggle}
            aria-label="Collapse sidebar"
            className="hidden lg:flex ml-auto w-7 h-7 items-center justify-center rounded-lg text-white/40 hover:cursor-pointer hover:text-white hover:bg-white/10 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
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
            <path d="M18 6 6 18" /><path d="m6 6 12 12" />
          </svg>
        </button>
      </div>

      {/* Nav */}
      <nav className={`flex-1 overflow-y-auto scrollbar-hide text-white p-3 pt-5 ${collapsed ? 'space-y-2' : 'space-y-6'}`}>
        {navGroups.map((group) => (
          <div key={group.title}>
            {!collapsed && <h3 className='text-white/40 text-[11px] uppercase tracking-[0.15em] font-bold mb-2 px-3'>{group.title}</h3>}
            <ul className={collapsed ? 'space-y-2' : 'space-y-0.5'}>
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `flex items-center py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'
                        } ${isActive
                          ? 'text-white bg-white/10 shadow-[0_1px_3px_rgba(0,0,0,0.1)]'
                          : 'text-[#a5b4cb] hover:text-white hover:bg-white/10'
                        }`
                      }
                      title={collapsed ? item.label : undefined}
                      onClick={onMobileClose}
                    >
                      <Icon size={18} className="flex-shrink-0" />
                      {!collapsed && <span>{item.label}</span>}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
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
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded-[7px] border-none bg-transparent text-[#8b9ab0] hover:text-white hover:bg-white/10 cursor-pointer transition-all flex-shrink-0">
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
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
