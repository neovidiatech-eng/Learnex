import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { YearlyOverviewItem } from '../../../types/dashboard';

interface BarChartsProps {
  yearlyOverview?: YearlyOverviewItem[];
}

const defaultData = [
  { name: "Jan", value: 0 },
  { name: "Feb", value: 0 },
  { name: "Mar", value: 0 },
  { name: "Apr", value: 0 },
  { name: "May", value: 0 },
  { name: "Jun", value: 0 },
  { name: "Jul", value: 0 },
  { name: "Aug", value: 0 },
  { name: "Sep", value: 0 },
  { name: "Oct", value: 0 },
  { name: "Nov", value: 0 },
  { name: "Dec", value: 0 },
];

import { useTranslation } from 'react-i18next';

function BarCharts({ yearlyOverview }: BarChartsProps) {
  const { t } = useTranslation();
  const chartData = yearlyOverview && yearlyOverview.length > 0
    ? yearlyOverview.map((item) => ({
        name: item.month,
        value: item.enrolledStudents,
      }))
    : defaultData;

  return (
    <div className='bg-white w-full h-full min-h-87.5 p-5 rounded-lg shadow-lg flex flex-col'>
      <h3 className='font-bold text-black px-1 shrink-0'>{t('dashboard.studentsEnrollment')}</h3>
      <h4 className='text-gray-500 text-sm px-1 shrink-0'>{t('dashboard.yearlyOverview')}</h4>

      <div className='flex-1 w-full min-h-0 mt-4 flex items-center justify-center overflow-visible'>
        <ResponsiveContainer width="99%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 13, fill: '#6b7280' }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 13, fill: '#6b7280' }}
            />
            <Tooltip />
            <Bar dataKey="value" fill="#163f5f" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BarCharts;