import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"


export interface PieChart {
    name: string;
    value: number;
}

const data: PieChart[] = [
    { name: "Technology", value: 42 },
    { name: "Business", value: 23 },
    { name: "Design", value: 18 },
    { name: "Languages", value: 10 },
    { name: "Other", value: 7 }
]

const COLORS = ['#163F5F', '#2A6FA8', '#5A9BC4', '#8BBDD9', '#C2DCEA']

function Piechart() {
    return (
        <div className='bg-white w-full h-full min-h-[400px] p-5 rounded-lg shadow-lg flex flex-col'>
            <h3 className='font-bold text-black ml-3 shrink-0'>Course Categories</h3>
            <h4 className='text-gray-500 text-sm ml-3 shrink-0'>Total enrolled students over the year</h4>

            <div className='flex-1 min-h-0 w-full flex flex-col mt-2'>
                {/* Pie Chart section */}
                <div className="flex-1 w-full min-h-55 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                dataKey="value"
                                stroke="none"
                            >
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => `${value}%`} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Custom HTML Legend section below the pie */}
                <div className="w-full flex flex-col gap-2 pl-4 pr-4 mt-3 shrink-0">
                    {data.map((item, index) => (
                        <div key={item.name} className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                                <span className="text-[#163f5f] text-sm font-medium">{item.name}</span>
                            </div>
                            <span className="text-gray-500 text-sm font-semibold">{item.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Piechart