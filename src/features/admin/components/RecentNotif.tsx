import { Bell, CircleAlert, BookOpen, Info, type LucideIcon } from "lucide-react"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import type { DashboardNotification } from "../../../types/dashboard"

dayjs.extend(relativeTime)

interface RecentNotifProps {
  notifications?: DashboardNotification[]
}

const getNotificationStyle = (type: string, priority: string): { icon: LucideIcon; iconColor: string; bgColor: string } => {
  if (type === "SYSTEM" || priority === "HIGH") {
    return {
      icon: CircleAlert,
      iconColor: "text-amber-600",
      bgColor: "bg-amber-50",
    }
  }
  if (type === "COURSE_UPDATE") {
    return {
      icon: BookOpen,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
    }
  }
  if (type === "INFO") {
    return {
      icon: Info,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    }
  }
  return {
    icon: Bell,
    iconColor: "text-[#163f5f]",
    bgColor: "bg-sky-50",
  }
}

function RecentNotif({ notifications }: RecentNotifProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const hasNotifications = notifications && notifications.length > 0

  return (
    <div className='bg-white w-full flex-1 p-5 rounded-xl shadow-lg flex flex-col'>
      <div className="flex flex-row justify-between items-center mb-3">
        <h3 className='font-bold text-black px-1'>{t('dashboard.recentNotifications')}</h3>
        <span 
          onClick={() => navigate('/notifications')}
          className="text-primary text-sm font-medium cursor-pointer hover:underline"
        >
          {t('dashboard.viewAll')}
        </span>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto max-h-90 scrollbar-hide">
        {!hasNotifications ? (
          <div className="text-sm text-gray-400 py-6 text-center">{t('dashboard.noRecentNotifications')}</div>
        ) : (
          notifications.map((item) => {
            const style = getNotificationStyle(item.type, item.priority)
            const IconComponent = style.icon
            const timeAgo = item.createdAt ? dayjs(item.createdAt).fromNow() : ""

            return (
              <div
                key={item.id}
                className={`flex flex-row items-start gap-4 p-3 rounded-lg transition-colors border-b border-gray-100 last:border-0 ${
                  !item.isRead ? "bg-slate-50/60" : ""
                }`}
              >
                <div className={`p-2 rounded-lg shrink-0 flex items-center justify-center ${style.bgColor}`}>
                  <IconComponent size={20} className={style.iconColor} />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-gray-800 truncate">{item.title}</span>
                    {timeAgo && <span className="text-[11px] text-gray-400 shrink-0">{timeAgo}</span>}
                  </div>
                  <span className="text-xs text-gray-500 mt-1 line-clamp-2">{item.message}</span>
                </div>
                {!item.isRead && (
                  <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2 self-start" />
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default RecentNotif