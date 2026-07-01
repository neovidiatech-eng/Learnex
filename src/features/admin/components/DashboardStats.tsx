import { GraduationCap, Users, BookOpen, DollarSign, UserPlus , Activity } from "lucide-react"
import StatCard from "../../../components/ui/cards/Card"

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
  {
    label: 'New Registrations',
    value: '312',
    description: 'This month',
    icon: <UserPlus size={18} />,
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-500',
    trend: '+22.3% vs last',
    trendType: 'up' as const,
  },
  {
    label: 'Active Sessions',
    value: '1,248',
    description: 'Right now',
    icon: <Activity size={20} />,
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-500',
    trend: '-3.1% vs yesterday',
    trendType: 'down' as const,
  },
]

export default function DashboardStats() {
  return (
    <div>
  <div className="flex flex-col gap-6">
      {/* <div>
        <h1 className="text-2xl font-bold text-[#163f5f] m-0">Dashboard</h1>
        <p className="text-sm text-gray-400 m-0 mt-1">Welcome back, Admin 👋</p>
      </div> */}

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>
    </div>
    </div>
  )
}
