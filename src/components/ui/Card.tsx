import type { ReactNode } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string | number
  description?: string
  icon: ReactNode
  iconBg?: string
  iconColor?: string
  trend?: string
  trendType?: 'up' | 'down' | 'neutral'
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
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200">
      {/* Top row: label + icon */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-[14px] font-semibold tracking-widest uppercase text-gray-500">
          {label}
        </span>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg} ${iconColor}`}>
          {icon}
        </div>
      </div>

      {/* Value */}
      <div className="flex flex-col gap-0.5">
        <span className="text-[28px] font-bold text-[#163f5f] leading-none tracking-tight">
          {value}
        </span>
        {description && (
          <span className="text-sm text-gray-400 mt-1">{description}</span>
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
    </div>
  )
}
