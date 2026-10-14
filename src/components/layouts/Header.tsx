import { Bell, User, ArrowRight, AlertTriangle, Megaphone, Info, BellOff, Check } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { navGroups } from './SideBar'
import { 
  useNotifications, 
  useMarkAllNotificationsAsRead, 
  useMarkNotificationAsRead 
} from '../../features/admin/hooks/useNotifications'

interface HeaderProps {
  onMenuToggle?: () => void
  onMobileMenuToggle?: () => void
  sidebarCollapsed?: boolean
}

const formatRelativeTime = (dateStr?: string) => {
  if (!dateStr) return ''
  try {
    const date = new Date(dateStr)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
    if (diffInSeconds < 60) return 'Just now'
    const diffInMinutes = Math.floor(diffInSeconds / 60)
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  } catch {
    return dateStr
  }
}

const Header = ({ onMobileMenuToggle, sidebarCollapsed }: HeaderProps) => {
  const [searchFocused, setSearchFocused] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const location = useLocation()

  // Fetch recent 4 notifications
  const { data, isLoading } = useNotifications(1, 4)
  const { mutate: markAllAsRead, isPending: isMarkingAll } = useMarkAllNotificationsAsRead()
  const { mutate: markAsRead } = useMarkNotificationAsRead()

  const notifications = (data?.data?.notifications || []).slice(0, 4)
  const unreadCount = data?.data?.unreadCount ?? notifications.filter((n) => !n.isRead).length

  // Close dropdown on click outside or Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDropdownOpen(false)
      }
    }

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isDropdownOpen])

  let pageTitle = 'Dashboard'
  for (const group of navGroups) {
    for (const item of group.items) {
      if (item.path === '/' && location.pathname === '/') {
        pageTitle = item.label
      } else if (item.path !== '/' && location.pathname.startsWith(item.path)) {
        pageTitle = item.label
      }
    }
  }

  const getNotificationIcon = (type?: string) => {
    switch (type) {
      case 'SYSTEM_ALERT':
        return <AlertTriangle className="w-4 h-4 text-rose-500" />
      case 'PROMOTION':
        return <Megaphone className="w-4 h-4 text-amber-500" />
      case 'SYSTEM':
      default:
        return <Info className="w-4 h-4 text-primary" />
    }
  }

  return (
    <header className={`fixed top-0 right-0 h-16 bg-white border-b border-primary/10 flex items-center px-4 lg:px-6 gap-3 lg:gap-4 z-20 transition-[left] duration-280 ease-in-out left-0 ${sidebarCollapsed ? 'lg:left-17' : 'lg:left-62.5'}`}
      style={{ boxShadow: '0 1px 12px rgba(22,63,95,0.07)' }}>
      
      {/* Mobile Hamburger */}
      <button 
        className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1 rounded-lg text-primary hover:bg-primary/10 transition-colors"
        onClick={onMobileMenuToggle}
        aria-label="Open mobile menu"
      >
        <span className="block w-4.5 h-0.5 bg-current rounded-sm" />
        <span className="block w-4.5 h-0.5 bg-current rounded-sm" />
        <span className="block w-4.5 h-0.5 bg-current rounded-sm" />
      </button>

      <h3 className='font-bold text-black tracking-wider pl-1 lg:pl-3 hidden sm:block'>{pageTitle}</h3>
      
      {/* Center: Search */}
      <div className={`flex-1 max-w-110 relative flex items-center rounded-xl border transition-all duration-200
        ${searchFocused
          ? 'bg-white border-primary shadow-[0_0_0_3px_rgba(22,63,95,0.12)]'
          : 'bg-[#f4f7fa] border-primary/15'}`}>
        <svg className={`absolute left-3.5 w-4 h-4 transition-colors ${searchFocused ? 'text-primary' : 'text-[#8b9ab0]'}`}
          viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
          <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          placeholder="Search anything…"
          className="w-full h-10 bg-transparent border-none outline-none text-sm text-[#1a1a2e] pl-10 pr-20 font-[inherit]"
          style={{ color: '#1a1a2e' }}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3 ml-auto shrink-0">

        {/* Notifications Popover Container */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            aria-label="Notifications"
            className={`w-10 h-10 flex items-center justify-center rounded-[10px] text-primary/70 relative transition-all ${
              isDropdownOpen 
                ? 'bg-primary/10 text-primary shadow-inner' 
                : 'hover:border-primary hover:bg-primary/6 hover:text-primary'
            }`}
          >
            <Bell className="w-5 h-5" /> 
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
            )}
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden transform transition-all duration-200 origin-top-right">
              {/* Dropdown Header */}
              <div className="px-4 py-3 bg-linear-to-r from-slate-50 to-white border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-800 text-sm">Notifications</h4>
                  {unreadCount > 0 ? (
                    <span className="px-2 py-0.5 text-[11px] font-semibold bg-rose-50 text-rose-600 rounded-full border border-rose-100">
                      {unreadCount} new
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
                      All read
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    disabled={isMarkingAll}
                    onClick={() => markAllAsRead()}
                    className="text-[11px] font-medium text-primary hover:underline flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    <Check className="w-3 h-3" />
                    <span>Mark all read</span>
                  </button>
                )}
              </div>

              {/* Notification List (4 items) */}
              <div className="max-h-85 overflow-y-auto divide-y divide-slate-50">
                {isLoading ? (
                  <div className="p-4 space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-3 animate-pulse">
                        <div className="w-8 h-8 rounded-full bg-slate-100 shrink-0" />
                        <div className="flex-1 space-y-1.5 py-1">
                          <div className="h-3 bg-slate-100 rounded w-3/4" />
                          <div className="h-2.5 bg-slate-100 rounded w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="py-8 px-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-2">
                      <BellOff className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-semibold text-slate-600">No notifications yet</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">We'll alert you when something arrives.</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        if (!notif.isRead) {
                          markAsRead(notif.id)
                        }
                        if (notif.link) {
                          if (notif.link.startsWith('http')) {
                            window.open(notif.link, '_blank')
                          } else {
                            navigate(notif.link)
                          }
                          setIsDropdownOpen(false)
                        }
                      }}
                      className={`p-3.5 flex items-start gap-3 hover:bg-slate-50/80 transition-colors cursor-pointer relative group ${
                        !notif.isRead ? 'bg-sky-50/20' : ''
                      }`}
                    >
                      {/* Icon */}
                      <div className="w-8 h-8 rounded-xl bg-slate-100/90 flex items-center justify-center shrink-0 mt-0.5 border border-slate-200/50 group-hover:bg-white group-hover:shadow-sm transition-all">
                        {getNotificationIcon(notif.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <p className={`text-xs truncate ${!notif.isRead ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                            {notif.title}
                          </p>
                          <span className="text-[10px] text-slate-400 shrink-0 font-medium">
                            {formatRelativeTime(notif.createdAt)}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 leading-snug">
                          {notif.message}
                        </p>
                      </div>

                      {/* Unread Indicator */}
                      {!notif.isRead && (
                        <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Dropdown Footer: Button to go to Notifications Page */}
              <button
                onClick={() => {
                  setIsDropdownOpen(false)
                  navigate('/notifications')
                }}
                className="w-full py-3 px-4 text-center text-xs font-semibold text-primary bg-slate-50/90 hover:bg-primary/10 transition-colors flex items-center justify-center gap-1.5 border-t border-slate-100 cursor-pointer"
              >
                <span>View all notifications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-px h-7 bg-primary/15" />

        {/* User */}
        <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl cursor-pointer hover:bg-primary/6 transition-colors">
          <div className="w-9 h-9 rounded-[10px] text-white text-xs font-bold flex items-center justify-center tracking-wide shrink-0"
            style={{ background: 'linear-gradient(135deg,#163f5f 0%,#2a6b9e 100%)' }}>
            AD
          </div>
          <button onClick={() => navigate('/profile')} className="flex items-center gap-2">
            <User className='text-primary/70'/>
          </button>
        </div>
      </div>

    </header>
  )
}

export default Header
