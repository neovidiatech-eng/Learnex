import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';




const data = [
    { name: "Feb", value: 150 },
    { name: "Apr", value: 300 },
    { name: "Jun", value: 400 },
    { name: "Aug", value: 200 },
    { name: "Nov", value: 170 },
    { name: "Dec", value: 100 }

]
function BarCharts() {
    return (
        <div className='bg-white w-full h-full min-h-[350px] p-5 rounded-lg shadow-lg flex flex-col'>
            <h3 className='font-bold text-black ml-3 shrink-0'>Monthly Enrollments</h3>
            <h4 className='text-gray-500 text-sm ml-3 shrink-0'>New course enrollments per month</h4>

            <div className='flex-1 w-full min-h-0 mt-4 flex items-center justify-center overflow-visible'>
                <ResponsiveContainer width="99%" height="100%">
                    <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 16, fill: '#6b7280', fontWeight: '400', fontFamily: 'Times New Roman' }} />
                        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 16, fill: '#6b7280', fontWeight: '400', fontFamily: 'Times New Roman' }} />
                        <Tooltip />
                        <Bar dataKey="value" fill="#163f5f" radius={[10, 10, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default BarCharts