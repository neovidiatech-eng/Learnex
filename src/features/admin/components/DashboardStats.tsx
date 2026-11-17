import { GraduationCap, Users, BookOpen, DollarSign, Activity } from "lucide-react"
import { useTranslation } from "react-i18next"
import StatCard from "../../../components/ui/Card"
import type { DashboardCards } from "../../../types/dashboard"

interface DashboardStatsProps {
  cards?: DashboardCards
}

export default function DashboardStats({ cards }: DashboardStatsProps) {
  const { t } = useTranslation();

  const stats = [
    {
      label: t('dashboard.totalStudents'),
      value: cards?.totalStudents?.count?.toLocaleString() ?? '0',
      description: cards?.totalStudents?.subTitle ?? t('dashboard.acrossAllCourses'),
      icon: <GraduationCap size={20} />,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      trend: cards?.totalStudents
        ? `${cards.totalStudents.growthPercent >= 0 ? '+' : ''}${cards.totalStudents.growthPercent}%`
        : undefined,
      trendType: (cards?.totalStudents && cards.totalStudents.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
      to:"../students"
    },
    {
      label: t('dashboard.totalTeachers'),
      value: cards?.totalTeachers?.count?.toLocaleString() ?? '0',
      description: t('dashboard.pendingApproval', { count: cards?.totalTeachers?.pendingApprovalCount ?? 0 }),
      icon: <Users size={20} />,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-500',
      trend: cards?.totalTeachers ? t('dashboard.thisMonth', { count: cards.totalTeachers.thisMonthCount }) : undefined,
      trendType: 'up' as const,
      to:"../teachers"
    },
    {
      label: t('dashboard.activeCourses'),
      value: cards?.activeCourses?.count?.toLocaleString() ?? '0',
      description: t('dashboard.inDraft', { count: cards?.activeCourses?.draftCount ?? 0 }),
      icon: <BookOpen size={20} />,
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-500',
      trend: cards?.activeCourses ? t('dashboard.thisMonth', { count: cards.activeCourses.thisMonthCount }) : undefined,
      trendType: 'up' as const,
      to: '../courses?status=PUBLISHED',
    },
    {
      label: t('dashboard.monthlyRevenue'),
      value: cards?.monthlyRevenue
        ? `$${cards.monthlyRevenue.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        : '$0.00',
      description: cards?.monthlyRevenue?.monthName ?? '',
      icon: <DollarSign size={20} />,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-500',
      trend: cards?.monthlyRevenue
        ? t('dashboard.vsLast', { percent: `${cards.monthlyRevenue.growthPercent >= 0 ? '+' : ''}${cards.monthlyRevenue.growthPercent}` })
        : undefined,
      trendType: (cards?.monthlyRevenue && cards.monthlyRevenue.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
      to:"../finance"
    },
    {
      label: t('dashboard.activeSessions'),
      value: cards?.activeSessions?.count?.toLocaleString() ?? '0',
      description: cards?.activeSessions?.subTitle ?? t('dashboard.rightNow'),
      icon: <Activity size={20} />,
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-500',
      trend: cards?.activeSessions
        ? `${cards.activeSessions.growthPercent >= 0 ? '+' : ''}${cards.activeSessions.growthPercent}%`
        : undefined,
      trendType: (cards?.activeSessions && cards.activeSessions.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
      to:"../sessions"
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
