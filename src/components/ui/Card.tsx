import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown } from 'lucide-react'

export interface StatCardProps {
  label: string
  value: string | number
  description?: string
  icon: ReactNode
  iconBg?: string
  iconColor?: string
  trend?: string
  trendType?: 'up' | 'down' | 'neutral'
  to?: string
}

export default function StatCard({
  label,
  value,
  description,
  icon,
  iconBg = 'bg-[#163f5f]/10',
  iconColor = 'text-[#163f5f]',
  trend,
  trendType = 'up',
  to,
}: StatCardProps) {
  const cardClasses =
    'bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200'

  const content = (
    <>
      {/* Top row: label + icon */}
      <div className="flex items-start justify-between">
        <span className="text-[12px] font-semibold uppercase text-gray-500">
          {label}
        </span>
        <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${iconBg} ${iconColor}`}>
          {icon}
        </div>
      </div>

      {/* Value */}
      <div className="flex flex-col gap-0.5">
        <span className="text-[22px] font-bold text-[#163f5f] leading-none tracking-tight">
          {value}
        </span>
        {description && (
          <span className="text-xs text-gray-400 mt-1">{description}</span>
        )}
      </div>

      {/* Trend */}
      {trend && (
        <div className={`flex items-center gap-1 text-xs font-semibold mt-auto
          ${trendType === 'up' ? 'text-emerald-500' : trendType === 'down' ? 'text-rose-500' : 'text-gray-400'}`}>
          {trendType === 'up' && <TrendingUp size={13} />}
          {trendType === 'down' && <TrendingDown size={13} />}
          <span>{trend}</span>
        </div>
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={cardClasses}>
        {content}
      </Link>
    )
  }

  return <div className={cardClasses}>{content}</div>
}