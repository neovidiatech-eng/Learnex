
import { XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Area, AreaChart } from 'recharts';


export interface StudentGrowthData {
    name: string;
    students: number;
}
const defaultData: StudentGrowthData[] = [
    { name: "Jan", students: 300 },
    { name: "Feb", students: 600 },
    { name: "Mar", students: 500 },
    { name: "Apr", students: 700 },
    { name: "May", students: 600 },
    { name: "Jun", students: 500 },
    { name: "Jul", students: 600 },
    { name: "Aug", students: 550 },
    { name: "Sep", students: 470 },
    { name: "Oct", students: 400 },
    { name: "Nov", students: 200 },
    { name: "Dec", students: 400 },
]
const filter = [
    '2026',
    '2025',
    '2024',
    '2023',
    '2022',
    '2021',
    '2020',
]
function Chart({ title = "", data = defaultData, dataKey = "students" }: { title?: string, data?: any[], dataKey?: string }) {

    return (

        <div className='w-full h-full min-h-[400px] p-5 bg-white flex flex-col gap-5 rounded-lg shadow-lg'>
            <div className='flex flex-row justify-between items-start ml-3 mr-3 shrink-0'>
                <div className='flex flex-col gap-1'>
                    <h3 className='font-bold text-black ml-3'>{title}</h3>
                    <h4 className='text-gray-500 text-sm ml-3'>Total enrolled students over the year</h4>
                </div>
                <div>
                    <select className='w-full text-black hover:cursor-pointer hover:bg-gray-100 focus:outline-none h-10 flex items-center justify-center border border-gray-200 rounded-md px-2'>
                        {filter.map((item, index) => (
                            <option key={index} value={item}>{item}</option>
                        ))}
                    </select>
                </div>
            </div>


            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 5, right: 30, left: 10, bottom: 15 }}>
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
                            color: 'gray-500',
                            fontFamily: 'Times New Roman'
                        }}
                        tickLine={false}
                        axisLine={false} />
                    <YAxis
                        tick={{
                            fontSize: 16,
                            color: 'gray-500',
                            fontWeight: '400',
                            fontFamily: 'Times New Roman'
                        }}
                        tickLine={false}
                        axisLine={false} />
                    <Tooltip />
                    <Area type="monotone" strokeWidth={4} dataKey={dataKey} stroke="#163f5f" fillOpacity={0.5} fill="url(#colorPv)" />
                </AreaChart>
            </ResponsiveContainer>
            </div>
        </div>

    )
}

export default Chart