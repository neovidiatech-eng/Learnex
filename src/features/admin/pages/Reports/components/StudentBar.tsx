import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useTranslation } from "react-i18next";
import type { StudentGrowthItem } from "../../../../../types/report";

const defaultData: StudentGrowthItem[] = [
  { month: "Jan", total: 0 },
  { month: "Feb", total: 0 },
  { month: "Mar", total: 0 },
  { month: "Apr", total: 0 },
  { month: "May", total: 0 },
  { month: "Jun", total: 0 },
  { month: "Jul", total: 0 },
  { month: "Aug", total: 0 },
  { month: "Sep", total: 0 },
  { month: "Oct", total: 0 },
  { month: "Nov", total: 0 },
  { month: "Dec", total: 0 },
];

interface StudentBarProps {
  studentsGrowth?: StudentGrowthItem[];
}

export default function StudentBar({ studentsGrowth }: StudentBarProps) {
  const { t } = useTranslation();
  const chartData = studentsGrowth && studentsGrowth.length > 0 ? studentsGrowth : defaultData;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow duration-200">
      <h3 className="text-md font-semibold text-black">{t("reports.studentsGrowth")}</h3>
      <p className="text-xs text-gray-500 pb-3">{t("reports.studentsGrowthSub")}</p>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 15 }}>
          <defs>
            <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#163f5f" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#163f5f" stopOpacity={0.01} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#f3f4f6"
          />
          <XAxis
            dataKey="month"
            tick={{
              fontSize: 14,
              fontWeight: '400',
              fill: '#6b7280',
            }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{
              fontSize: 14,
              fill: '#6b7280',
              fontWeight: '400',
            }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value.toLocaleString()}`}
          />
          <Tooltip
            formatter={(value) => [`${Number(value).toLocaleString()}`, 'Students']}
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
          />
          <Area
            type="monotone"
            strokeWidth={3}
            dataKey="total"
            stroke="#163f5f"
            fillOpacity={1}
            fill="url(#colorStudents)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
