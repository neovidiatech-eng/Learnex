import { BookPlus, UserPlus, FileText, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function QuickActions() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const actions = [
        {
            icon: BookPlus,
            title: t('dashboard.addCourses'),
            onClick: () => navigate('/courses/addcourse'),
        },
        {
            icon: UserPlus,
            title: t('dashboard.addTeachers'),
            onClick: () => navigate('/teachers'),
        },
        {
            icon: Send,
            title: t('dashboard.sendNotice'),
            onClick: () => navigate('/offers'),
        },
        {
            icon: FileText,
            title: t('dashboard.generateReport'),
            onClick: () => navigate('/reports'),
        },
    ];

    return (
        <div className='bg-white w-full h-[330px] p-5 rounded-xl shadow-lg flex flex-col'>
            <div>
                <h3 className='font-bold text-black px-1'>{t('dashboard.quickActions')}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-2">
                {actions.map((item, index) => (
                    <div
                        key={index}
                        onClick={item.onClick}
                        className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition h-[120px]"
                    >
                        <item.icon size={23} className="text-[#163f5f]" />
                        <span className="text-xs sm:text-sm font-medium text-gray-600 text-center leading-tight">{item.title}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default QuickActions;