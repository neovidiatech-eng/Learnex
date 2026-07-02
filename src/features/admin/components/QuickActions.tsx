import { BookPlus, UserPlus, FileText, Send } from "lucide-react";


const actions = [
    {
        icon: BookPlus,
        title: 'Add Courses'
    },
    {
        icon: UserPlus,
        title: 'Add Teachers'
    }, {
        icon: Send,
        title: 'Send Notice'
    }, {
        icon: FileText,
        title: 'Generate Report'
    },
]

function QuickActions() {
    return (
        <div className='bg-white w-full h-[330px] p-5 rounded-xl shadow-lg flex flex-col'>
            <div>
                <h3 className='font-bold text-black ml-3'>Quick Actions</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-1">
                {actions.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition h-[120px]"
                    >
                        <item.icon size={23} className="text-[#163f5f]" />
                        <span className="font-sm text-gray-500 text-center leading-tight">{item.title}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default QuickActions