import { NavLink } from 'react-router-dom'
import type { ReactNode } from 'react'

interface NavItem {
  label: string
  path: string
  icon: ReactNode
}

interface NavGroup {
  title: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      {
        label: 'Dashboard',
        path: '/',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
            <rect x="14" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
            <rect x="3" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
            <rect x="14" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'People',
    items: [
      {
        label: 'Students',
        path: '/students',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        label: 'Teachers',
        path: '/teachers',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'Content',
    items: [
      {
        label: 'Courses',
        path: '/courses',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        label: 'Categories',
        path: '/categories',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        label: 'Lessons',
        path: '/lessons',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <polygon points="23 7 16 12 23 17 23 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="1" y="5" width="15" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
          </svg>
        ),
      },
      {
        label: 'Enrollments',
        path: '/enrollments',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        label: 'Certificates',
        path: '/certificates',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="6" stroke="currentColor" strokeWidth="2" />
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'Platform',
    items: [
      {
        label: 'Notifications',
        path: '/notifications',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        label: 'Reports',
        path: '/reports',
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <line x1="18" y1="20" x2="18" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="12" y1="20" x2="12" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="6" y1="20" x2="6" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
]

interface SidebarProps {
  collapsed: boolean
}

const Sidebar = ({ collapsed }: SidebarProps) => {
  const W = collapsed ? 'w-[68px]' : 'w-[230px]'

  return (
    <aside
      className={`fixed top-16 left-0 bottom-0 ${W} bg-white border-r border-[#163f5f]/10 flex flex-col overflow-hidden transition-[width] duration-[280ms] ease-[cubic-bezier(0.4,0,0.2,1)] z-40`}
    >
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
        ))}
      </nav>

      {/* Footer user card */}
      {!collapsed && (
        <div className="m-2 p-3 rounded-xl border border-[#163f5f]/12 bg-[#163f5f]/6 flex items-center gap-2.5">
          <div className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#163f5f 0%,#2a6b9e 100%)' }}>
            AD
          </div>
          <div className="flex-1 flex flex-col gap-0.5 overflow-hidden">
            <span className="text-[12.5px] font-semibold text-[#163f5f] truncate">Admin User</span>
            <span className="text-[11px] text-[#8b9ab0] truncate">admin@learnix.com</span>
          </div>
          <button className="w-[30px] h-[30px] flex items-center justify-center rounded-[7px] border-none bg-transparent text-[#8b9ab0] hover:text-[#163f5f] hover:bg-[#163f5f]/10 cursor-pointer transition-all flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <polyline points="16 17 21 12 16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
