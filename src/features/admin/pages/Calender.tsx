import { useState, useMemo } from "react";
import dayjs from "dayjs";
import { Calendar, Clock, Video, XCircle, Loader2 } from "lucide-react";
import StatCard from "../../../components/ui/Card";
import { ScheduleFilled } from "@ant-design/icons";
import CalendarTable from "../components/CalendarTable";
import { useCalendar, useSessionInDay } from "../hooks/useCalendar";
import ViewSessionModal from "../../../components/models/Session/ViewSessionModal";
import type { Session } from "../../../types/sessions";
import { useTranslation } from "react-i18next";

export default function Calender() {
  const { t } = useTranslation();
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const month = String(currentMonth.month() + 1);
  const year = String(currentMonth.year());

  const { data: calendarData, isLoading: isCalendarLoading } = useCalendar(month, year);
  const { data: sessionData, isLoading: isSessionLoading } = useSessionInDay(
    selectedSessionId || undefined
  );

  const stats = calendarData?.data?.stats;
  const sessionsByDay = calendarData?.data?.calendar?.sessionsByDay || {};

  const selectedDateKey = selectedDate.format("YYYY-MM-DD");
  const currentDaySessions =
    sessionsByDay[selectedDateKey] ||
    sessionsByDay[selectedDate.format("YYYY-M-D")] ||
    [];

  const isToday = selectedDate.isSame(dayjs(), "day");

  const normalizedSession: Session | undefined = useMemo(() => {
    const raw = (sessionData as any)?.data || sessionData;
    if (!raw) return undefined;
    return {
      id: raw.id || "",
      title: raw.title || "",
      status: raw.status || "",
      startAt: raw.startAt || "",
      endAt: raw.endAt || "",
      createdAt: raw.createdAt || "",
      actualStartAt: raw.actualStartAt,
      actualEndAt: raw.actualEndAt,
      teacher: {
        id: raw.teacher?.id || "",
        fullName: raw.teacher?.fullName || raw.teacher?.user?.fullName || "N/A",
        profilePhoto: raw.teacher?.profilePhoto || raw.teacher?.user?.profilePhoto || "",
        email: raw.teacher?.email || raw.teacher?.user?.email,
        phone: raw.teacher?.phone || raw.teacher?.user?.phone,
      },
      student: {
        id: raw.student?.id || "",
        fullName: raw.student?.fullName || raw.student?.user?.fullName || "N/A",
        profilePhoto: raw.student?.profilePhoto || raw.student?.user?.profilePhoto || "",
        email: raw.student?.email || raw.student?.user?.email,
        phone: raw.student?.phone || raw.student?.user?.phone,
      },
    };
  }, [sessionData]);

  return (
    <>
      <div className="flex justify-between items-center bg-primary p-6 text-white rounded-xl">
        <div>
          <h1 className="text-xl font-bold">{t("calendar.title")}</h1>
          <p className="text-gray-300 text-sm">{t("calendar.subtitle")}</p>
        </div>
        <Calendar size={35} />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 my-5">
        <StatCard
          label={t("calendar.totalSessions")}
          value={stats?.totalSessions !== undefined ? String(stats.totalSessions) : "0"}
          icon={<Video />}
        />
        <StatCard
          label={t("calendar.scheduled")}
          value={stats?.scheduled !== undefined ? String(stats.scheduled) : "0"}
          icon={<Calendar />}
        />
        <StatCard
          label={t("calendar.completed")}
          value={stats?.completed !== undefined ? String(stats.completed) : "0"}
          icon={<ScheduleFilled />}
        />
        <StatCard
          label={t("calendar.cancelled")}
          value={stats?.cancelled !== undefined ? String(stats.cancelled) : "0"}
          icon={<XCircle />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="col-span-2">
          <CalendarTable
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
            selectedDate={selectedDate}
            onSelectDate={(date) => {
              setSelectedDate(date);
              setSelectedSessionId(null);
            }}
            sessionsByDay={sessionsByDay}
          />
        </div>

        <div className="col-span-1 bg-white rounded-xl p-4 shadow-sm flex flex-col">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <h4 className="text-lg text-gray-900 font-bold">
                {isToday
                  ? t("calendar.todaySessions")
                  : t("calendar.sessionsOnDate", { date: selectedDate.format("DD MMM") })}
              </h4>
              <Clock size={20} className="text-gray-500" />
            </div>
            <span className="text-xs bg-gray-100 text-gray-600 font-semibold px-2 py-1 rounded-full">
              {currentDaySessions.length}
            </span>
          </div>

          {isCalendarLoading ? (
            <div className="flex items-center justify-center p-8 text-gray-400">
              <Loader2 className="animate-spin me-2" size={20} />
              <span className="text-sm">{t("calendar.loadingSessions")}</span>
            </div>
          ) : currentDaySessions.length === 0 ? (
            <div className="bg-[#fef9f5] p-4 rounded-xl my-4">
              <p className="text-[#f37c25] text-sm">
                {isToday
                  ? t("calendar.noSessions")
                  : t("calendar.noSessionsDate", { date: selectedDate.format("DD MMMM YYYY") })}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3 my-4 max-h-115 overflow-y-auto pr-1">
              {currentDaySessions.map((session) => {
                const isSelected = selectedSessionId === session.id;
                return (
                  <div
                    key={session.id}
                    onClick={() => {
                      setSelectedSessionId(session.id);
                      setIsModalOpen(true);
                    }}
                    className={`p-3 rounded-xl border transition cursor-pointer ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-gray-100 bg-gray-50 hover:border-gray-200"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="font-semibold text-gray-900 text-sm truncate">
                        {session.title || "Session"}
                      </h5>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                          session.status === "COMPLETED"
                            ? "bg-green-100 text-green-700"
                            : session.status === "CANCELLED"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {session.status}
                      </span>
                    </div>

                    <div className="mt-2 text-xs text-gray-600 flex flex-col gap-1">
                      {session.teacher?.user?.fullName && (
                        <div>
                          <span className="font-medium text-gray-700">{t("calendar.teacher")}: </span>
                          {session.teacher.user.fullName}
                        </div>
                      )}
                      {session.student?.user?.fullName && (
                        <div>
                          <span className="font-medium text-gray-700">{t("calendar.student")}: </span>
                          {session.student.user.fullName}
                        </div>
                      )}
                      {session.startAt && (
                        <div className="text-gray-400 mt-1 flex items-center gap-1">
                          <Clock size={12} />
                          <span>
                            {dayjs(session.startAt).format("hh:mm A")}
                            {session.endAt ? ` - ${dayjs(session.endAt).format("hh:mm A")}` : ""}
                          </span>
                        </div>
                      )}
                    </div>

                    {isSelected && isSessionLoading && (
                      <div className="mt-2 pt-2 border-t border-gray-200 flex items-center gap-2 text-xs text-gray-500">
                        <Loader2 className="animate-spin" size={14} />
                        <span>{t("calendar.loadingDetails")}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <ViewSessionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedSessionId(null);
        }}
        sessionData={normalizedSession}
      />
    </>
  );
}
