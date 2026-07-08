import { XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart, CartesianGrid } from 'recharts';



export interface RevenueChart {
    name: string;
    revenue: number;
}
const data: RevenueChart[] = [
    { name: "Feb", revenue: 30 },
    { name: "Apr", revenue: 90 },
    { name: "Jun", revenue: 60 },
    { name: "Aug", revenue: 70 },
    { name: "Oct", revenue: 120 },
    { name: "Dec", revenue: 100 },
]

function RevenueChart() {

    return (

        <div className='w-full h-full min-h-[350px] p-5 bg-white flex flex-col gap-5 rounded-lg shadow-lg'>
            <div className='flex flex-row justify-between items-start ml-3 mr-3 shrink-0'>
                <div className='flex flex-col gap-1'>
                    <h3 className='font-bold text-black ml-3'>Revenue Growth</h3>
                    <h4 className='text-gray-500 text-sm ml-3'>Total revenue over the year</h4>
                </div>
            </div>
            <div className='flex-1 w-full min-h-0'>
                <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 5, right: 30, left: 10, bottom: 15 }}>

                    <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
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
                        dataKey="name"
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
                    <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                    <Area type="monotone" strokeWidth={4} dataKey="revenue" stroke="#163f5f" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
            </ResponsiveContainer>
            </div>
        </div>

    )
}

export default RevenueChart