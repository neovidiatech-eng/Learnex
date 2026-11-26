import { XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Area, AreaChart } from 'recharts';
import type { YearlyOverviewItem } from '../../../types/dashboard';
import { useTranslation } from 'react-i18next';

export interface StudentGrowthData {
  name: string;
  students?: number;
  revenue?: number;
  [key: string]: any;
}

const defaultData: StudentGrowthData[] = [
  { name: "Jan", students: 0 },
  { name: "Feb", students: 0 },
  { name: "Mar", students: 0 },
  { name: "Apr", students: 0 },
  { name: "May", students: 0 },
  { name: "Jun", students: 0 },
  { name: "Jul", students: 0 },
  { name: "Aug", students: 0 },
  { name: "Sep", students: 0 },
  { name: "Oct", students: 0 },
  { name: "Nov", students: 0 },
  { name: "Dec", students: 0 },
];

const filter = [
  '2026',
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
];

interface ChartProps {
  title?: string;
  subtitle?: string;
  yearlyOverview?: YearlyOverviewItem[];
  data?: any[];
  dataKey?: string;
  selectedYear?: number;
  onYearChange?: (year: number) => void;
}

function Chart({
  title,
  subtitle,
  yearlyOverview,
  data,
  dataKey = "students",
  selectedYear = 2026,
  onYearChange,
}: ChartProps) {
  const { t } = useTranslation();

  const chartTitle = title || t('dashboard.studentsEnrollment', 'Student Growth');
  const chartSubtitle = subtitle || (dataKey === "revenue"
    ? t('dashboard.yearlyOverview', 'Yearly Overview')
    : t('dashboard.totalEnrolledStudentsYear', 'Total enrolled students over the year'));

  const chartData = yearlyOverview && yearlyOverview.length > 0
    ? yearlyOverview.map((item) => ({
        name: item.month,
        students: item.enrolledStudents,
      }))
    : data ?? defaultData;

  return (
    <div className='w-full h-full min-h-100 p-5 bg-white flex flex-col gap-5 rounded-lg shadow-lg'>
      <div className='flex flex-row justify-between items-start px-2 shrink-0'>
        <div className='flex flex-col gap-1'>
          <h3 className='font-bold text-black'>{chartTitle}</h3>
          <h4 className='text-gray-500 text-sm'>{chartSubtitle}</h4>
        </div>
        <div>
          <select
            value={selectedYear.toString()}
            onChange={(e) => onYearChange?.(Number(e.target.value))}
            className='w-full text-black hover:cursor-pointer hover:bg-gray-100 focus:outline-none h-10 flex items-center justify-center border border-gray-200 rounded-md px-2'
          >
            {filter.map((item, index) => (
              <option key={index} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 15 }}>
            <defs>
              <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#163f5f" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#163f5f" stopOpacity={0.05} />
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
            />
            <Tooltip />
            <Area
              type="monotone"
              strokeWidth={3}
              dataKey={dataKey}
              stroke="#163f5f"
              fillOpacity={1}
              fill="url(#colorPv)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Chart;
