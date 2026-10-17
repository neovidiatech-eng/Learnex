import { GraduationCap, Users, BookOpen, DollarSign, Activity } from "lucide-react"
import StatCard from "../../../components/ui/Card"
import type { DashboardCards } from "../../../types/dashboard"

interface DashboardStatsProps {
  cards?: DashboardCards
}

export default function DashboardStats({ cards }: DashboardStatsProps) {
  const stats = [
    {
      label: 'Total Students',
      value: cards?.totalStudents?.count?.toLocaleString() ?? '0',
      description: cards?.totalStudents?.subTitle ?? 'Across all courses',
      icon: <GraduationCap size={20} />,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      trend: cards?.totalStudents
        ? `${cards.totalStudents.growthPercent >= 0 ? '+' : ''}${cards.totalStudents.growthPercent}% this month`
        : undefined,
      trendType: (cards?.totalStudents && cards.totalStudents.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
    },
    {
      label: 'Total Teachers',
      value: cards?.totalTeachers?.count?.toLocaleString() ?? '0',
      description: `${cards?.totalTeachers?.pendingApprovalCount ?? 0} pending approval`,
      icon: <Users size={20} />,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-500',
      trend: cards?.totalTeachers ? `+${cards.totalTeachers.thisMonthCount} this month` : undefined,
      trendType: 'up' as const,
    },
    {
      label: 'Active Courses',
      value: cards?.activeCourses?.count?.toLocaleString() ?? '0',
      description: `${cards?.activeCourses?.draftCount ?? 0} in draft`,
      icon: <BookOpen size={20} />,
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-500',
      trend: cards?.activeCourses ? `+${cards.activeCourses.thisMonthCount} this month` : undefined,
      trendType: 'up' as const,
    },
    {
      label: 'Monthly Revenue',
      value: cards?.monthlyRevenue
        ? `$${cards.monthlyRevenue.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        : '$0.00',
      description: cards?.monthlyRevenue?.monthName ?? '',
      icon: <DollarSign size={20} />,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-500',
      trend: cards?.monthlyRevenue
        ? `${cards.monthlyRevenue.growthPercent >= 0 ? '+' : ''}${cards.monthlyRevenue.growthPercent}% vs last`
        : undefined,
      trendType: (cards?.monthlyRevenue && cards.monthlyRevenue.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
    },
    {
      label: 'Active Sessions',
      value: cards?.activeSessions?.count?.toLocaleString() ?? '0',
      description: cards?.activeSessions?.subTitle ?? 'Right now',
      icon: <Activity size={20} />,
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-500',
      trend: cards?.activeSessions
        ? `${cards.activeSessions.growthPercent >= 0 ? '+' : ''}${cards.activeSessions.growthPercent}%`
        : undefined,
      trendType: (cards?.activeSessions && cards.activeSessions.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
    },
  ]

  return (
    <div>
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>
    </div>
  )
}
