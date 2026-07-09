import dayjs from "dayjs";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const sessions = [
  { date: "2026-07-05", count: 1 },
  { date: "2026-07-06", count: 3 },
  { date: "2026-07-09", count: 1 },
  { date: "2026-07-13", count: 1 },
  { date: "2026-07-16", count: 1 },
  { date: "2026-07-20", count: 1 },
  { date: "2026-07-23", count: 1 },
  { date: "2026-07-27", count: 1 },
  { date: "2026-07-30", count: 1 },
];

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(dayjs("2026-07-01"));
  const [selectedDate, setSelectedDate] = useState(dayjs());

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

      <div className="flex items-center justify-between border-b p-7 bg-[#163f5f] text-white rounded-t-2xl">

        <button
          onClick={() =>
            setCurrentMonth(currentMonth.subtract(1, "month"))
          }
          className="rounded-lg  p-2 bg-gray-400 cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <h2 className="text-xl font-bold">
          {currentMonth.format("MMMM YYYY")}
        </h2>

        <button
          onClick={() =>
            setCurrentMonth(currentMonth.add(1, "month"))
          }
          className="rounded-lg  p-2 bg-gray-400 cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

      </div>

      {/* Week Days */}

      <div className="grid grid-cols-7 border-b bg-gray-50">

        {weekDays.map(day => (
          <div
            key={day}
            className="py-4 text-center font-semibold"
          >
            {day}
          </div>
        ))}

      </div>

      {/* Calendar */}

      <div className="grid grid-cols-7">

        {days.map(day => {

          const session = sessions.find(
            s => s.date === day.format("YYYY-MM-DD")
          );

          const isCurrentMonth =
            day.month() === currentMonth.month();

          const isSelected =
            day.isSame(selectedDate, "day");

          return (
            <div
              key={day.toString()}
              onClick={() => setSelectedDate(day)}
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
                    ? "bg-[#163f5f]/10 ring-1 ring-[#163f5f]"
                    : ""
                }
              `}
            >
              <span className="text-sm">
                {day.date()}
              </span>

              {session && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#163f5f] text-sm font-semibold text-white">

                    {session.count}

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