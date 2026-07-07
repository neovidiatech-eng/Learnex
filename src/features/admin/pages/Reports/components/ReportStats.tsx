import { GraduationCap, Users, BookOpen, DollarSign } from "lucide-react"
import StatCard from "../../../../../components/ui/Card"

const stats = [
  {
    label: 'Total Students',
    value: '2,580',
    description: 'Across all courses',
    icon: <GraduationCap size={20} />,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
    trend: '+12.4% this month',
    trendType: 'up' as const,
  },
  {
    label: 'Total Teachers',
    value: '48',
    description: '8 pending approval',
    icon: <Users size={20} />,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-500',
    trend: '+4 this month',
    trendType: 'up' as const,
  },
  {
    label: 'Active Courses',
    value: '34',
    description: '9 in draft',
    icon: <BookOpen size={20} />,
    iconBg: 'bg-sky-50',
    iconColor: 'text-sky-500',
    trend: '+6 this month',
    trendType: 'up' as const,
  },
  {
    label: 'Monthly Revenue',
    value: '$98,700',
    description: 'Nov 2024',
    icon: <DollarSign size={20} />,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    trend: '+14.8% vs last',
    trendType: 'up' as const,
  },
]
export default function ReportStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-4">
        {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
        ))}
    </div>
  )
}
