import dayjs from "dayjs";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import type { CalendarSession } from "../../../types/calender";

const weekDayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

interface CalendarTableProps {
  currentMonth?: dayjs.Dayjs;
  onMonthChange?: (date: dayjs.Dayjs) => void;
  selectedDate?: dayjs.Dayjs;
  onSelectDate?: (date: dayjs.Dayjs) => void;
  sessionsByDay?: Record<string, CalendarSession[]>;
}

export default function CalendarTable({
  currentMonth: controlledMonth,
  onMonthChange,
  selectedDate: controlledDate,
  onSelectDate,
  sessionsByDay = {},
}: CalendarTableProps = {}) {
  const { t } = useTranslation();
  const [internalMonth, setInternalMonth] = useState(dayjs());
  const [internalSelectedDate, setInternalSelectedDate] = useState(dayjs());

  const currentMonth = controlledMonth ?? internalMonth;
  const selectedDate = controlledDate ?? internalSelectedDate;

  const days = useMemo(() => {
    const start = currentMonth.startOf("month").startOf("week");
    const end = currentMonth.endOf("month").endOf("week");

    const arr = [];

    let day = start;

    while (day.isBefore(end) || day.isSame(end, "day")) {
      arr.push(day);
      day = day.add(1, "day");
    }

    return arr;
  }, [currentMonth]);

  return (
    <div className="rounded-2xl  bg-white shadow-sm">

      {/* Header */}

      <div className="flex items-center justify-between border-b p-7 bg-primary text-white rounded-t-2xl">

        <button
          onClick={() => {
            const prev = currentMonth.subtract(1, "month");
            if (onMonthChange) onMonthChange(prev);
            else setInternalMonth(prev);
          }}
          className="rounded-lg  p-2 bg-gray-400 cursor-pointer hover:bg-gray-500 transition"
          aria-label="Previous month"
        >
          <ChevronLeft size={18} className="rtl:rotate-180" />
        </button>

        <h2 className="text-xl font-bold">
          {currentMonth.format("MMMM YYYY")}
        </h2>

        <button
          onClick={() => {
            const next = currentMonth.add(1, "month");
            if (onMonthChange) onMonthChange(next);
            else setInternalMonth(next);
          }}
          className="rounded-lg  p-2 bg-gray-400 cursor-pointer hover:bg-gray-500 transition"
          aria-label="Next month"
        >
          <ChevronRight size={18} className="rtl:rotate-180" />
        </button>

      </div>

      {/* Week Days */}

      <div className="grid grid-cols-7 border-b bg-gray-50">

        {weekDayKeys.map((dayKey) => (
          <div
            key={dayKey}
            className="py-4 text-center font-semibold text-gray-700 text-sm"
          >
            {t(`calendar.${dayKey}`)}
          </div>
        ))}

      </div>

      {/* Calendar */}

      <div className="grid grid-cols-7">

        {days.map(day => {
          const dateKey = day.format("YYYY-MM-DD");
          const daySessions = sessionsByDay[dateKey] || sessionsByDay[day.format("YYYY-M-D")] || [];
          const sessionCount = daySessions.length;

          const isCurrentMonth =
            day.month() === currentMonth.month();

          const isSelected =
            day.isSame(selectedDate, "day");

          return (
            <div
              key={day.toString()}
              onClick={() => {
                if (onSelectDate) onSelectDate(day);
                else setInternalSelectedDate(day);
              }}
              className={`
                relative
                h-24
                cursor-pointer
                border-r
                border-b
                p-3
                transition
                hover:bg-gray-50
                ${
                  !isCurrentMonth
                    ? "bg-gray-50 text-gray-300"
                    : ""
                }
                ${
                  isSelected
                    ? "bg-primary/10 ring-1 ring-primary"
                    : ""
                }
              `}
            >
              <span className="text-sm">
                {day.date()}
              </span>

              {sessionCount > 0 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">

                    {sessionCount}

                  </div>

                </div>
              )}

            </div>
          );
        })}

      </div>
    </div>
  );
}