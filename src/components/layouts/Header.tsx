import { Bell, User } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { navGroups } from './SideBar'

interface HeaderProps {
  onMenuToggle?: () => void
  onMobileMenuToggle?: () => void
  sidebarCollapsed?: boolean
}

const Header = ({onMobileMenuToggle, sidebarCollapsed }: HeaderProps) => {
  const [searchFocused, setSearchFocused] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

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

  return (
    <header className={`fixed top-0 right-0 h-16 bg-white border-b border-[#163f5f]/10 flex items-center px-4 lg:px-6 gap-3 lg:gap-4 z-40 transition-[left] duration-280 ease-in-out left-0 ${sidebarCollapsed ? 'lg:left-17' : 'lg:left-62.5'}`}
      style={{ boxShadow: '0 1px 12px rgba(22,63,95,0.07)' }}>
      
      {/* Mobile Hamburger */}
      <button 
        className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1 rounded-lg text-[#163f5f] hover:bg-[#163f5f]/10 transition-colors"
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
          ? 'bg-white border-[#163f5f] shadow-[0_0_0_3px_rgba(22,63,95,0.12)]'
          : 'bg-[#f4f7fa] border-[#163f5f]/15'}`}>
        <svg className={`absolute left-3.5 w-4 h-4 transition-colors ${searchFocused ? 'text-[#163f5f]' : 'text-[#8b9ab0]'}`}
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
        {/* <kbd className="absolute right-3 text-[11px] text-[#8b9ab0] bg-[#e4ecf2] border border-[#ccd8e2] rounded px-[7px] py-[2px] font-[inherit]">
          ⌘K
        </kbd> */}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3 ml-auto shrink-0">

        {/* Notifications */}
        <button
          onClick={() => navigate('/notifications')}
          aria-label="Notifications"
          className="w-10 h-10 flex items-center justify-center rounded-[10px] text-[#163f5f]/70 relative hover:border-[#163f5f] hover:bg-[#163f5f]/6 hover:text-[#163f5f] transition-all"
        >
          <Bell /> 
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#ff4d4f]"></span>
        </button>

        {/* Divider */}
        <div className="w-px h-7 bg-[#163f5f]/15" />

        {/* User */}
        <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl cursor-pointer hover:bg-[#163f5f]/6 transition-colors">
          <div className="w-9 h-9 rounded-[10px] text-white text-xs font-bold flex items-center justify-center tracking-wide shrink-0"
            style={{ background: 'linear-gradient(135deg,#163f5f 0%,#2a6b9e 100%)' }}>
            AD
          </div>
          <button onClick={() => navigate('/profile')} className="flex items-center gap-2">
          {/* <span className="text-[13px] font-semibold text-[#1a1a2e] leading-none">Admin</span> */}
          <User className='text-[#163f5f]/70'/>
          {/* <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#8b9ab0] ml-1 hidden sm:block">
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg> */}
          </button>
        </div>
      </div>


    </header>
  )
}

export default Header
