 import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import type { CourseCategoryOverview } from "../../../types/dashboard"

interface PiechartProps {
  categories?: CourseCategoryOverview[]
}

const defaultData = [
  { name: "Technology", value: 42 },
  { name: "Business", value: 23 },
  { name: "Design", value: 18 },
  { name: "Languages", value: 10 },
  { name: "Other", value: 7 }
]

const COLORS = ['#163F5F', '#2A6FA8', '#5A9BC4', '#8BBDD9', '#C2DCEA', '#93c5fd', '#3b82f6']

import { useTranslation } from "react-i18next"

function Piechart({ categories }: PiechartProps) {
  const { t } = useTranslation();
  const chartData = categories && categories.length > 0
    ? categories.map((item) => ({
        name: item.name,
        value: item.percentage,
        enrollmentsCount: item.enrollmentsCount,
      }))
    : defaultData;

  return (
    <div className='bg-white w-full h-full min-h-100 p-5 rounded-lg shadow-lg flex flex-col'>
      <h3 className='font-bold text-black px-1 shrink-0'>{t('dashboard.courseCategories')}</h3>
      <h4 className='text-gray-500 text-sm px-1 shrink-0'>{t('dashboard.totalEnrolledStudentsYear', 'إجمالي الطلاب المسجلين خلال العام')}</h4>

      <div className='flex-1 min-h-0 w-full flex flex-col mt-2'>
        {/* Pie Chart section */}
        <div className="flex-1 w-full min-h-55 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Custom Legend section below the pie */}
        <div className="w-full flex flex-col gap-2 pl-4 pr-4 mt-3 shrink-0 max-h-40 overflow-y-auto scrollbar-hide">
          {chartData.map((item, index) => (
            <div key={item.name} className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 truncate">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span className="text-primary text-sm font-medium truncate">{item.name}</span>
              </div>
              <span className="text-gray-500 text-sm font-semibold shrink-0 ml-2">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Piechart