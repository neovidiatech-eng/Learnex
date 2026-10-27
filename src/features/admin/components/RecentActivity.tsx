import { BookOpen, UserCheck, Activity, type LucideIcon } from "lucide-react"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import type { DashboardActivity } from "../../../types/dashboard"

dayjs.extend(relativeTime)

interface RecentActivityProps {
  activities?: DashboardActivity[]
}

const getActivityStyle = (type: string): { icon: LucideIcon; iconColor: string; bgColor: string } => {
  if (type === "SESSION") {
    return {
      icon: UserCheck,
      iconColor: "text-emerald-700",
      bgColor: "bg-emerald-50",
    }
  }
  if (type === "COURSE_PUBLISHED") {
    return {
      icon: BookOpen,
      iconColor: "text-purple-700",
      bgColor: "bg-purple-50",
    }
  }
  return {
    icon: Activity,
    iconColor: "text-[#163f5f]",
    bgColor: "bg-blue-50",
  }
}

function RecentActivity({ activities }: RecentActivityProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const hasActivities = activities && activities.length > 0

  return (
    <div className='bg-white w-full flex-1 p-5 rounded-xl shadow-lg flex flex-col'>
      <div className="flex flex-row justify-between items-center mb-3">
        <h3 className='font-bold text-black px-1'>{t('dashboard.recentActivity')}</h3>
        <span 
          onClick={() => navigate('/activity')}
          className="text-primary text-sm font-medium cursor-pointer hover:underline"
        >
          {t('dashboard.viewAll')}
        </span>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto max-h-90 scrollbar-hide">
        {!hasActivities ? (
          <div className="text-sm text-gray-400 py-6 text-center">{t('dashboard.noRecentActivity')}</div>
        ) : (
          activities.map((item) => {
            const style = getActivityStyle(item.type)
            const IconComponent = style.icon
            const timeAgo = item.createdAt ? dayjs(item.createdAt).fromNow() : ""

            return (
              <div key={item.id} className="flex flex-row items-center gap-3 p-2.5 rounded-lg border-b border-gray-100 last:border-0 hover:bg-gray-50/60 transition-colors">
                <div className={`p-2 rounded-lg flex items-center justify-center shrink-0 ${style.bgColor}`}>
                  <IconComponent size={20} className={style.iconColor} />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="font-medium text-sm text-gray-800 line-clamp-1">{item.title}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    {item.actor?.name && (
                      <span className="text-[11px] text-gray-500 font-medium">{item.actor.name}</span>
                    )}
                    {timeAgo && <span className="text-[11px] text-gray-400">{timeAgo}</span>}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default RecentActivity