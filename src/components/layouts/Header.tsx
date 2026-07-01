import { useState } from 'react'
import { Search, Bell } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface HeaderProps {
  onMenuToggle?: () => void
  onMobileMenuToggle?: () => void
  sidebarCollapsed?: boolean
}

const Header = ({ onMenuToggle, onMobileMenuToggle, sidebarCollapsed }: HeaderProps) => {
  const [searchFocused, setSearchFocused] = useState(false)
  const navigate = useNavigate()

  return (
    <header className={`fixed top-0 right-0 h-16 bg-white border-b border-[#163f5f]/10 flex items-center px-4 lg:px-6 gap-3 lg:gap-4 z-40 transition-[left] duration-[280ms] ease-[cubic-bezier(0.4,0,0.2,1)] left-0 ${sidebarCollapsed ? 'lg:left-[68px]' : 'lg:left-[250px]'}`}
      style={{ boxShadow: '0 1px 12px rgba(22,63,95,0.07)' }}>
      
      {/* Mobile Hamburger */}
      <button 
        className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[4px] rounded-lg text-[#163f5f] hover:bg-[#163f5f]/10 transition-colors"
        onClick={onMobileMenuToggle}
        aria-label="Open mobile menu"
      >
        <span className="block w-[18px] h-[2px] bg-current rounded-sm" />
        <span className="block w-[18px] h-[2px] bg-current rounded-sm" />
        <span className="block w-[18px] h-[2px] bg-current rounded-sm" />
      </button>

      <h3 className='font-bold text-black tracking-wider pl-1 lg:pl-3 hidden sm:block'>Dashboard</h3>
      {/* Center: Search */}
      <div className={`flex-1 max-w-[440px] relative flex items-center rounded-xl border transition-all duration-200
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
      <div className="flex items-center gap-3 ml-auto flex-shrink-0">

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            aria-label="Notifications"
            className="w-10 h-10 flex items-center justify-center rounded-[10px] border border-[#163f5f]/15 bg-[#f4f7fa] text-[#163f5f]/70 relative hover:cursor-pointer hover:border-none hover:bg-[#163f5f]/6 hover:text-[#163f5f] transition-all"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-[#163f5f] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
              3
            </span>
          </button>

          {notifOpen && (
            <div className="absolute top-[calc(100%+10px)] right-0 w-[300px] bg-white border border-[#163f5f]/15 rounded-2xl overflow-hidden z-50"
              style={{ boxShadow: '0 12px 40px rgba(22,63,95,0.14)', animation: 'fadeSlideDown 0.18s ease' }}>
              <div className="px-4 py-3 text-[13px] font-bold text-[#163f5f] border-b border-[#163f5f]/10">
                Notifications
              </div>
              {[
                { icon: '📘', text: 'New course published', time: '2m ago' },
                { icon: '👤', text: 'New student enrolled', time: '1h ago' },
                { icon: '✅', text: 'Assignment submitted', time: '3h ago' },
              ].map((n, i) => (
                <div key={i} className="flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-[#f4f7fa] transition-colors">
                  <span className="text-xl flex-shrink-0 mt-0.5">{n.icon}</span>
                  <div>
                    <p className="text-[13px] font-medium text-[#1a1a2e] m-0 mb-0.5">{n.text}</p>
                    <span className="text-[11px] text-[#8b9ab0]">{n.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={() => navigate('/notifications')}
          aria-label="Notifications"
          className="w-10 h-10 flex items-center justify-center rounded-[10px] border border-[#163f5f]/15 bg-[#f4f7fa] text-[#163f5f]/70 relative hover:border-[#163f5f] hover:bg-[#163f5f]/6 hover:text-[#163f5f] transition-all"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-[#163f5f] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
            3
          </span>
        </button>

        {/* Divider */}
        <div className="w-px h-7 bg-[#163f5f]/15" />

        {/* User */}
        <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl cursor-pointer hover:bg-[#163f5f]/6 transition-colors">
          <div className="w-9 h-9 rounded-[10px] text-white text-xs font-bold flex items-center justify-center tracking-wide flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#163f5f 0%,#2a6b9e 100%)' }}>
            AD
          </div>
          <div className="hidden sm:flex flex-col gap-px">
            <span className="text-[13px] font-semibold text-[#1a1a2e] leading-none">Admin User</span>
            <span className="text-[11px] text-[#8b9ab0] leading-none">Administrator</span>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#8b9ab0] ml-1 hidden sm:block">
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>


    </header>
  )
}

export default Header
