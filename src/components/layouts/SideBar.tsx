import { NavLink, useNavigate } from 'react-router-dom';
import {
  Users, LayoutDashboard, GraduationCap, BookOpen, Tag, BookMarked, Award,
  Star, FileText, Ticket, Percent, MessageSquare, ReceiptText, Activity, Bell, BarChart3, DollarSign, Shield, Settings,
  LogOut, ChevronRight,
  Calendar, Package,SquareSplitVertical,
  ChevronLeft
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { logOut } from '../../services/AuthService';

export interface NavItem {
  key: string
  label: string
  path: string
  icon: React.ElementType
}

export interface NavGroup {
  key: string
  title: string
  items: NavItem[]
}

export const getNavGroups = (t: (key: string) => string): NavGroup[] => [
  {
    key: 'overview',
    title: t('navigation.overview'),
    items: [
      { key: 'dashboard', label: t('navigation.dashboard'), path: '/dashboard', icon: LayoutDashboard }
    ]
  },
  {
    key: 'people',
    title: t('navigation.people'),
    items: [
      { key: 'students', label: t('navigation.students'), path: '/students', icon: Users },
      { key: 'teachers', label: t('navigation.teachers'), path: '/teachers', icon: GraduationCap }
    ]
  },
  {
    key: 'content',
    title: t('navigation.content'),
    items: [
      { key: 'courses', label: t('navigation.courses'), path: '/courses', icon: BookOpen },
      { key: 'categories', label: t('navigation.categories'), path: '/categories', icon: Tag },
      { key: 'plans', label: t('navigation.plans'), path: '/plans', icon: Package },
      { key: 'sessions', label: t('navigation.sessions'), path: '/sessions', icon: BookMarked },
      { key: 'calendar', label: t('navigation.calendar'), path: '/calender', icon: Calendar },
      { key: 'certificates', label: t('navigation.certificates'), path: '/certificates', icon: Award }
    ]
  },
  {
    key: 'operations',
    title: t('navigation.operations'),
    items: [
      { key: 'reviews', label: t('navigation.reviews'), path: '/reviews', icon: Star },
      { key: 'requests', label: t('navigation.requests'), path: '/requests', icon: FileText },
      { key: 'coupons', label: t('navigation.coupons'), path: '/coupons', icon: Ticket },
      { key: 'offers', label: t('navigation.offers'), path: '/offers', icon: Percent },
      { key: 'banners', label: t('navigation.banners'), path: '/banners', icon: SquareSplitVertical },
    ]
  },
  {
    key: 'platform',
    title: t('navigation.platform'),
    items: [
      { key: 'support', label: t('navigation.support'), path: '/support', icon: MessageSquare },
      { key: 'transactions', label: t('navigation.transactions'), path: '/transactions', icon: ReceiptText },
      { key: 'activity', label: t('navigation.activity'), path: '/activity', icon: Activity },
      { key: 'notifications', label: t('navigation.notifications'), path: '/notifications', icon: Bell },
      { key: 'reports', label: t('navigation.reports'), path: '/reports', icon: BarChart3 },
      { key: 'finance', label: t('navigation.finance'), path: '/finance', icon: DollarSign },
      { key: 'roles', label: t('navigation.roles'), path: '/roles', icon: Shield },
      { key: 'staff', label: t('navigation.staff'), path: '/users', icon: Users },
      { key: 'settings', label: t('navigation.settings'), path: '/settings', icon: Settings }
    ]
  }
];

// Fallback for static imports
export const navGroups = getNavGroups((k) => k);

interface SidebarProps {
  collapsed: boolean
  onMenuToggle?: () => void
  mobileOpen?: boolean
  onMobileClose?: () => void
}

const Sidebar = ({ collapsed, onMenuToggle, mobileOpen, onMobileClose }: SidebarProps) => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');
  const groups = getNavGroups(t);

  const handleLogout = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      sessionStorage.removeItem("access_token");
      sessionStorage.removeItem("refresh_token");
      navigate("/");
    }
  };

  return (
    <aside
      className={`fixed top-0 bottom-0 bg-linear-to-b from-primary from-75% to-primary/80 text-white flex flex-col transition-[transform,width] duration-280 ease-in-out z-40 
        w-70 ${collapsed ? 'lg:w-17' : 'lg:w-62.5'}
        ${isRtl ? 'right-0 border-l border-primary' : 'left-0 border-r border-primary'}
        ${mobileOpen 
          ? 'translate-x-0' 
          : isRtl 
            ? 'translate-x-full lg:translate-x-0' 
            : '-translate-x-full lg:translate-x-0'
        }`}
    >
      {/* Brand Section */}
      <div className={`h-16 flex items-center shrink-0 border-b border-white/10 ${collapsed ? 'justify-center' : 'px-5'}`}>
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0 overflow-hidden"
            style={{ backgroundColor: "white", boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
            <img src="/LEARNEX Visual identity.png" alt="logo" className="w-full h-full object-contain p-1" />
          </div>
          {!collapsed && <span className="text-[17px] font-bold tracking-tight text-white">Learnex</span>}
        </div>

        {/* Desktop Collapse Button */}
        {!collapsed && (
          <button
            onClick={onMenuToggle}
            aria-label="Collapse sidebar"
            className={`hidden lg:flex w-7 h-7 items-center justify-center rounded-lg text-white/40 hover:cursor-pointer hover:text-white hover:bg-white/10 transition-colors ${isRtl ? 'mr-auto' : 'ml-auto'}`}
          >
            {isRtl ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        )}

        {/* Mobile Close Button */}
        <button
          onClick={onMobileClose}
          aria-label="Close sidebar"
          className={`lg:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 text-white hover:cursor-pointer hover:bg-white/20 transition-colors ${isRtl ? 'mr-auto' : 'ml-auto'}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" /><path d="m6 6 12 12" />
          </svg>
        </button>
      </div>

      {/* Nav */}
      <nav className={`flex-1 overflow-y-auto scrollbar-hide text-white p-3 pt-5 ${collapsed ? 'space-y-2' : 'space-y-6'}`}>
        {groups.map((group) => (
          <div key={group.key}>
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
                        `flex items-center py-2 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-200 truncate ${collapsed ? 'justify-center px-0' : 'justify-start px-3 gap-3'
                        } ${isActive
                          ? 'text-white bg-active opacity-90'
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
      <div className={`mx-2 mb-2 p-1.5 hover:cursor-pointer rounded-xl border border-primary/12 bg-primary/6 flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'}`}>
        <div className="w-8.5 h-8.5 rounded-[9px] flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ background: 'linear-gradient(135deg,#163f5f 0%,#2a6b9e 100%)' }}>
          AD
        </div>
        {!collapsed && (
          <>
            <div className="flex-1 flex flex-col min-w-0">
              <span className="text-[12.5px] text-white font-semibold truncate">{t('navigation.adminUser')}</span>
              <span className="text-[11px] text-white/60 truncate" dir="ltr">{t('navigation.adminEmail')}</span>
            </div>
            <button 
              onClick={handleLogout}
              title={t('navigation.logout')}
              aria-label={t('navigation.logout')}
              className="w-7.5 h-7.5 flex items-center justify-center rounded-[7px] border-none bg-transparent text-[#8b9ab0] hover:text-white hover:bg-white/10 cursor-pointer transition-all shrink-0"
            >
              <LogOut size={18} className={isRtl ? 'rotate-180' : ''} />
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
            {isRtl ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      )}
    </aside>
  )
}

export default Sidebar;
