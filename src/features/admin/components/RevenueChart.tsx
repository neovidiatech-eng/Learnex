import { XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart, CartesianGrid } from 'recharts';
import type { YearlyOverviewItem } from '../../../types/dashboard';

interface RevenueChartProps {
  yearlyOverview?: YearlyOverviewItem[];
}

const defaultData = [
  { name: "Jan", revenue: 0 },
  { name: "Feb", revenue: 0 },
  { name: "Mar", revenue: 0 },
  { name: "Apr", revenue: 0 },
  { name: "May", revenue: 0 },
  { name: "Jun", revenue: 0 },
  { name: "Jul", revenue: 0 },
  { name: "Aug", revenue: 0 },
  { name: "Sep", revenue: 0 },
  { name: "Oct", revenue: 0 },
  { name: "Nov", revenue: 0 },
  { name: "Dec", revenue: 0 },
];

import { useTranslation } from 'react-i18next';

function RevenueChart({ yearlyOverview }: RevenueChartProps) {
  const { t } = useTranslation();
  const chartData = yearlyOverview && yearlyOverview.length > 0
    ? yearlyOverview.map((item) => ({
        name: item.month,
        revenue: item.revenue,
      }))
    : defaultData;

  return (
    <div className='w-full h-full min-h-87.5 p-5 bg-white flex flex-col gap-5 rounded-lg shadow-lg'>
      <div className='flex flex-row justify-between items-start ml-3 mr-3 shrink-0'>
        <div className='flex flex-col gap-1'>
          <h3 className='font-bold text-black px-1'>{t('dashboard.revenue')}</h3>
          <h4 className='text-gray-500 text-sm px-1'>{t('dashboard.yearlyOverview')}</h4>
        </div>
      </div>
      <div className='flex-1 w-full min-h-0'>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 15 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f3f4f6"
            />
            <XAxis
              dataKey="name"
              tick={{
                fontSize: 13,
                fontWeight: '400',
                fill: '#6b7280',
              }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{
                fontSize: 13,
                fill: '#6b7280',
                fontWeight: '400',
              }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Revenue']} />
            <Area
              type="monotone"
              strokeWidth={3}
              dataKey="revenue"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueChart;