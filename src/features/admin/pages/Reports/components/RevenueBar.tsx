import {Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data=[
    {
        month: "Jan",
        revenue: 3000,
        expenses: 2000
    },
    {
        month: "Feb",
        revenue: 4000,
        expenses: 5000
    },
    {
        month: "Mar",
        revenue: 5000,
        expenses: 3000
    },
    {
        month: "Apr",
        revenue: 6000,
        expenses: 3500
    },
    {
        month: "May",
        revenue: 7000,
        expenses: 4000
    },
    {
        month: "Jun",
        revenue: 8000,
        expenses: 4500
    },
    {
        month: "Jul",
        revenue: 5000,
        expenses: 9000
    },
    {
        month: "Aug",
        revenue: 10000,
        expenses: 5500
    },
    {
        month: "Sep",
        revenue: 11000,
        expenses: 6000
    },
    {
        month: "Oct",
        revenue: 12000,
        expenses: 6500
    },
    {
        month: "Nov",
        revenue: 13000,
        expenses: 7000
    },
    {
        month: "Dec",
        revenue: 14000,
        expenses: 7500
    },
]
interface RevenueBarProps {
  data?: Array<{ month: string; revenue: number; expenses?: number }>;
}

export default function RevenueBar({ data: customData }: RevenueBarProps = {}) {
  const chartData = customData && customData.length > 0 ? customData : data;
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow duration-200">
    <h3 className="text-md font-semibold text-black">Revenue vs Expenses</h3>
    <p className="text-xs text-gray-500 pb-3">Monthly financial overview</p>
<ResponsiveContainer width="100%" height={300}>

                 <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 15 }}>
 
                     <defs>
                         <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#163f5f" stopOpacity={0.15} />
                             <stop offset="95%" stopColor="#163f5f" stopOpacity={0.01} />
                         </linearGradient>
                         <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                             <stop offset="95%" stopColor="#ef4444" stopOpacity={0.01} />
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
                             fontSize: 16,
                             fontWeight: '400',
                             fill: '#6b7280',
                             fontFamily: 'Times New Roman'
                         }}
                         tickLine={false}
                         axisLine={false} />
                     <YAxis
                         tick={{
                             fontSize: 16,
                             fill: '#6b7280',
                             fontWeight: '400',
                             fontFamily: 'Times New Roman'
                         }}
                         tickLine={false}
                         axisLine={false}
                         tickFormatter={(value) => `$${value}`}
                     />
                     <Tooltip formatter={(value, name) => [`$${value}`, String(name).charAt(0).toUpperCase() + String(name).slice(1)]} />
                     <Area type="monotone" strokeWidth={4} dataKey="revenue" stroke="#163f5f" fillOpacity={1} fill="url(#colorRevenue)" />
                     <Area type="monotone" strokeWidth={4} dataKey="expenses" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpenses)" />
                 </AreaChart>
</ResponsiveContainer>
<div className="flex justify-center gap-1">
    <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-primary"></div>
        <span className="text-xs">Revenue</span>
    </div>
    <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#ef4444]"></div>
        <span className="text-xs">Expenses</span>
    </div>
</div>
    </div>
  )
}
