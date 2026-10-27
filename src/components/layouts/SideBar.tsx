import { NavLink, useNavigate } from 'react-router-dom';
import {
  Users, LayoutDashboard, GraduationCap, BookOpen, Tag, BookMarked, Award,
  Star, FileText, Ticket, Percent, MessageSquare, ReceiptText, Activity, Bell, BarChart3, DollarSign, Shield, Settings,
  LogOut, ChevronRight,
  Calendar, Package,SquareSplitVertical
} from 'lucide-react';

import { logOut } from '../../services/AuthService';

export interface NavItem {
  label: string
  path: string
  icon: React.ElementType
}

interface NavGroup {
  title: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard }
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
      { label: 'Plans', path: '/plans', icon: Package },
      { label: 'Sessions', path: '/sessions', icon: BookMarked },
      {label:'Calender',path:'/calender',icon:Calendar},
      // { label: 'Enrollments', path: '/enrollments', icon: Layers },
      { label: 'Certificates', path: '/certificates', icon: Award }
    ]
  },
  {
    title: 'Operations',
    items: [
      { label: 'Reviews & Ratings', path: '/reviews', icon: Star },
      { label: 'Requests', path: '/requests', icon: FileText },
      { label: 'Coupons', path: '/coupons', icon: Ticket },
      { label: 'Offers & Notifications', path: '/offers', icon: Percent },
      {label:"Banners",path:"/banners" , icon : SquareSplitVertical}
    ]
  },
  {
    title: 'Platform',
    items: [
      { label: 'Support Tickets', path: '/support', icon: MessageSquare },
      { label: 'Transactions', path: '/transactions', icon: ReceiptText },
      { label: 'Activity Logs', path: '/activity', icon: Activity },
      { label: 'Notifications', path: '/notifications', icon: Bell },
      { label: 'Reports', path: '/reports', icon: BarChart3 },
      { label: 'Finance', path: '/finance', icon: DollarSign },
      { label: 'Roles & Permissions', path: '/roles', icon: Shield },
      { label: 'Staff', path: '/users', icon: Users },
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
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOut();
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      sessionStorage.removeItem("access_token");
      sessionStorage.removeItem("refresh_token");
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
      // Logout locally even if the API call fails
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      sessionStorage.removeItem("access_token");
      sessionStorage.removeItem("refresh_token");
      navigate("/");
    }
  };

  return (
    <aside
      className={`fixed top-0 bottom-0 bg-linear-to-b from-primary from-75% to-primary/80 text-white border-r border-primary flex flex-col  transition-[transform,width] duration-280 ease-in-out z-40 
        w-70 ${collapsed ? 'lg:w-17' : 'lg:w-62.5'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 left-0`}
    >
      {/* Brand Section */}
      <div className={`h-16 flex items-center shrink-0 border-b border-white/10 ${collapsed ? 'justify-center' : 'px-5'}`}>
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor:"white", boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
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
                          ? 'text-white bg-active opacity-80 ]'
                          : 'text-[#a5b4cb] hover:text-white hover:bg-white/10'
                        }`
                      }
                      title={collapsed ? item.label : undefined}
                      onClick={onMobileClose}
                    >
                      <Icon size={18} className="shrink-0" />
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
      <div className={`mx-2 mb-2 p-1 hover:cursor-pointer rounded-xl border border-primary/12 bg-primary/6 flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'}`}>
        <div className="w-8.5 h-8.5 rounded-[9px] flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ background: 'linear-gradient(135deg,#163f5f 0%,#2a6b9e 100%)' }}>
          AD
        </div>
        {!collapsed && (
          <>
            <div className="flex-1 flex flex-col ">
              <span className="text-[12.5px] text-white font-semibold truncate">Admin User</span>
              <span className="text-[11px] text-white/60 truncate">admin@learnix.com</span>
            </div>
            <button 
            onClick={handleLogout}
            className="w-7.5 h-7.5 flex items-center justify-center rounded-[7px] border-none bg-transparent text-[#8b9ab0] hover:text-white hover:bg-white/10 cursor-pointer transition-all shrink-0">
            <LogOut size={18} />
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
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
