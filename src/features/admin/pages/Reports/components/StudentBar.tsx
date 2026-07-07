import {Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data=[
    {
        month: "Jan",
        totalStudents: 650,
    },
    {
        month: "Feb",
        totalStudents: 800,
    },
    {
        month: "Mar",
        totalStudents: 1300,
    },
    {
        month: "Apr",
        totalStudents: 1500,
    },
    {
        month: "May",
        totalStudents: 2200,
    },
    {
        month: "Jun",
        totalStudents: 2500,
    },
    {
        month: "Jul",
        totalStudents: 3000,
    },
    {
        month: "Aug",
        totalStudents: 2800,
    },
    {
        month: "Sep",
        totalStudents: 3500,
    },
    {
        month: "Oct",
        totalStudents: 5000,
    },
    {
        month: "Nov",
        totalStudents: 5500,
    },
    {
        month: "Dec",
        totalStudents: 6000,
    },
]
export default function StudentBar() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow duration-200">
    <h3 className="text-md font-semibold text-black">  Students Growth </h3>
    <p className="text-xs text-gray-500 pb-3"> Total cumulative enrollment trend</p>
<ResponsiveContainer width="100%" height={300}>

                 <AreaChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 15 }}>
 
                         <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#163f5f" stopOpacity={0.15} />
                             <stop offset="95%" stopColor="#163f5f" stopOpacity={0.01} />
                         </linearGradient>
                     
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
                    <Area type="monotone" strokeWidth={4} dataKey="totalStudents" stroke="#163f5f" fillOpacity={1} fill="url(#colorRevenue)" />
                 </AreaChart>
</ResponsiveContainer>
    </div>
  )
}
