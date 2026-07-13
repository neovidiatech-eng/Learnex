import { createColumnHelper } from "@tanstack/react-table";
import { EditIcon, EyeIcon, Trash } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { useState, useMemo } from "react";
import AddButton from "../../../components/ui/AddButton";
import { Search } from "lucide-react";
import type { Teacher } from "./Teachers";
import AddSessionodal from "../../../components/models/Session/AddSessionodal";
import ViewSessionModal from "../../../components/models/Session/ViewSessionModal";
import { useNavigate } from "react-router-dom";
import DeleteModal from "../../../components/models/DeleteModal";

type Sessions = {
    id: string;
    title: string;
    date: string;
    time: string;
    category: string;
    status: 'Upcoming' | 'Completed' | 'Cancelled';
}
const mockData: Sessions[] = [
    { id: "1", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Upcoming" },
    { id: "2", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Completed" },
    { id: "3", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Upcoming" },
    { id: "4", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Cancelled" },
    { id: "5", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Completed" },
]

const tutorData: Teacher[] = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah@gmail.com', subject: 'Mathematics', country: 'United States', courses: 3, students: 23, status: 'Active', rating: 4.5, joined: 'Jan 15, 2024', progress: 78, avaliable: true, phone: '+1 (555) 000-0000' },
    { id: '2', name: 'James Wilson', email: 'james@gmail.com', subject: 'Physics', country: 'Canada', courses: 5, students: 32, status: 'Active', rating: 4.8, joined: 'Feb 3, 2024', progress: 92, avaliable: true, phone: '+1 (555) 000-0000' },
    { id: '3', name: 'Emma Rodriguez', email: 'emma@gmail.com', subject: 'Chemistry', country: 'Spain', courses: 1, students: 12, status: 'Inactive', rating: 4.2, joined: 'Dec 20, 2023', progress: 23, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '4', name: 'Liam Thompson', email: 'liam@gmail.com', subject: 'Biology', country: 'UK', courses: 4, students: 45, status: 'Active', rating: 4.9, joined: 'Mar 8, 2024', progress: 65, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '5', name: 'Olivia Martinez', email: 'olivia@gmail.com', subject: 'Computer Science', country: 'Mexico', courses: 2, students: 28, status: 'Active', rating: 4.7, joined: 'Jan 22, 2024', progress: 88, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '6', name: 'Noah Davis', email: 'noah@gmail.com', subject: 'English', country: 'Australia', courses: 0, students: 5, status: 'Pending', rating: 0, joined: 'Apr 1, 2024', progress: 0, avaliable: true, phone: '+1 (555) 000-0000' },
    { id: '7', name: 'Sarah Johnson', email: 'sarah@gmail.com', subject: 'Mathematics', country: 'United States', courses: 3, students: 23, status: 'Active', rating: 4.5, joined: 'Jan 15, 2024', progress: 78, avaliable: true, phone: '+1 (555) 000-0000' },
    { id: '8', name: 'James Wilson', email: 'james@gmail.com', subject: 'Physics', country: 'Canada', courses: 5, students: 32, status: 'Active', rating: 4.8, joined: 'Feb 3, 2024', progress: 92, avaliable: true, phone: '+1 (555) 000-0000' },
    { id: '9', name: 'Emma Rodriguez', email: 'emma@gmail.com', subject: 'Chemistry', country: 'Spain', courses: 1, students: 12, status: 'Inactive', rating: 4.2, joined: 'Dec 20, 2023', progress: 23, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '10', name: 'Liam Thompson', email: 'liam@gmail.com', subject: 'Biology', country: 'UK', courses: 4, students: 45, status: 'Active', rating: 4.9, joined: 'Mar 8, 2024', progress: 65, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '11', name: 'Olivia Martinez', email: 'olivia@gmail.com', subject: 'Computer Science', country: 'Mexico', courses: 2, students: 28, status: 'Active', rating: 4.7, joined: 'Jan 22, 2024', progress: 88, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '12', name: 'Noah Davis', email: 'noah@gmail.com', subject: 'English', country: 'Australia', courses: 0, students: 5, status: 'Pending', rating: 0, joined: 'Apr 1, 2024', progress: 0, avaliable: true, phone: '+1 (555) 000-0000' },
    { id: '1', name: 'Sarah Johnson', email: 'sarah@gmail.com', subject: 'Mathematics', country: 'United States', courses: 3, students: 23, status: 'Active', rating: 4.5, joined: 'Jan 15, 2024', progress: 78, avaliable: true, phone: '+1 (555) 000-0000' },
    { id: '2', name: 'James Wilson', email: 'james@gmail.com', subject: 'Physics', country: 'Canada', courses: 5, students: 32, status: 'Active', rating: 4.8, joined: 'Feb 3, 2024', progress: 92, avaliable: true, phone: '+1 (555) 000-0000' },
    { id: '3', name: 'Emma Rodriguez', email: 'emma@gmail.com', subject: 'Chemistry', country: 'Spain', courses: 1, students: 12, status: 'Inactive', rating: 4.2, joined: 'Dec 20, 2023', progress: 23, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '4', name: 'Liam Thompson', email: 'liam@gmail.com', subject: 'Biology', country: 'UK', courses: 4, students: 45, status: 'Active', rating: 4.9, joined: 'Mar 8, 2024', progress: 65, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '5', name: 'Olivia Martinez', email: 'olivia@gmail.com', subject: 'Computer Science', country: 'Mexico', courses: 2, students: 28, status: 'Active', rating: 4.7, joined: 'Jan 22, 2024', progress: 88, avaliable: false, phone: '+1 (555) 000-0000' },
    { id: '6', name: 'Noah Davis', email: 'noah@gmail.com', subject: 'English', country: 'Australia', courses: 0, students: 5, status: 'Pending', rating: 0, joined: 'Apr 1, 2024', progress: 0, avaliable: true, phone: '+1 (555) 000-0000' }
]


const columnHelper = createColumnHelper<Sessions>();

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
}



function Sessions() {
    const [data] = useState<Sessions[]>(mockData);
    const [currentTab, setCurrentTab] = useState("Today");
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedSession, setSelectedSession] = useState<Sessions | undefined>(undefined);
    const navigate = useNavigate()

    const columns: any[] = useMemo(() => [
        columnHelper.accessor('title',
            {
                header: 'SESSION',
                cell: (info) => (
                    <div className="flex items-center gap-3 min-w-32.5">
                        <div className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-semibold ">
                            {getInitials(info.getValue())}
                        </div>
                        <div className="flex flex-col leading-tight">
                            {info.getValue().split(' ').map((word, i) => (
                                <span key={i} className="font-semibold text-[#1a1a2e]">{word}</span>
                            ))}
                        </div>
                    </div>
                )
            }
        ),
        columnHelper.accessor('date', {
            header: 'DATE',
            cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>,
        }),
        columnHelper.accessor('time', {
            header: 'TIME',
            cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>
        }),
        columnHelper.accessor('category', {
            header: 'CATEGORY',
            cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>
        }), columnHelper.display({
            id: 'actions',
            header: 'ACTIONS',
            cell: (info) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button 
                    onClick={() => {
                        setSelectedSession(info.row.original);
                        setIsViewModalOpen(true);
                    }}
                    className="hover:text-[#163f5f] transition-colors hover:cursor-pointer" aria-label="View">
                        <EyeIcon className='w-4 h-4' />
                    </button>
                    <button 
                    onClick={() => {
                        setSelectedSession(info.row.original);
                        setIsAddModalOpen(true);
                    }}
                    className="hover:text-[#163f5f] transition-colors hover:cursor-pointer" aria-label="Edit">
                        <EditIcon className='w-4 h-4' />
                    </button>
                    <button
                    onClick={() => {
                        setSelectedSession(info.row.original);
                        setIsDeleteModalOpen(true);
                    }}
                    className="hover:text-[#163f5f] transition-colors hover:cursor-pointer" aria-label="Delete">
                        <Trash className='w-4 h-4' />
                    </button>
                </div>
            ),
        }),
    ], []);

    return (
        <div className="flex flex-col  gap-6 w-full pt-4 ">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
                <div>
                    <h1 className="text-[24px] font-bold text-[#163f5f]">Sessions</h1>
                    <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{data.length} sessions found</p>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex bg-slate-100/80 p-1.5 rounded-xl w-full md:w-auto overflow-x-auto no-scrollbar items-center justify-center">
                        <div onClick={() => { setSelectedSession(undefined); setIsAddModalOpen(true); }}>
                            <AddButton>Add Session</AddButton>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-xl">
                <div className="flex flex-col justify-end items-end bg-transparent p-1.5 rounded-xl w-full md:w-auto overflow-x-auto no-scrollbar">
                    <div className="flex flex-col sm:flex-row w-full justify-between gap-4 bg-transparent p-1.5">
                        <div className="relative w-full sm:max-w-100">
                            <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3.5 top-1/2 -translate-y-1/1 ' />
                            <input
                                type="text"
                                placeholder="Search sessions..."
                                className="w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-[#163f5f]/20 focus:bg-white transition-colors"
                            />
                        </div>
                        <div className="flex w-full sm:w-auto overflow-x-auto no-scrollbar h-full bg-slate-100/80 p-1.5 rounded-lg">
                            {["History", "Today", "Upcoming"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setCurrentTab(tab)}
                                    className={`flex-1 md:min-w-30 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap ${currentTab === tab ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"} hover:cursor-pointer`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <Table data={data} columns={columns} pagination={true} pageSize={8} />
            </div>
            <div className="flex flex-col bg-white p-3 rounded-xl w-full lg:w-[40%] h-95 shadow-sm border border-[#163f5f]/10 mt-6 lg:mt-0">
                <div className="flex flex-row justify-between p-3 shrink-0">
                    <div className="text-sm font-semibold text-[#163f5f] pb-3">Instructor Availability</div>
                    <button
                    onClick={()=>(navigate('/calender'))}
                    className="text-xs font-bold text-[#163f5f] hover:text-[#163f5f] hover:cursor-pointer transition-colors">View Calendar</button>
                </div>

                <div className="flex flex-col overflow-y-auto flex-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                    {tutorData?.filter((item) => item.avaliable)?.map((item, index) => (
                        <div className="p-4 flex flex-row gap-3" key={index}>
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-row gap-3">
                                    <div className="rounded-full w-8 h-8 bg-[#163f5f] text-white flex items-center justify-center text-xs font-semibold shrink-0">{getInitials(item.name)}</div>
                                    <div className="flex flex-col">
                                        <h2 className="text-md font-semibold text-sm text-black">{item.name}</h2>
                                        <div className="flex flex-row justify-between items-center gap-2">
                                            <p className="text-xs text-lime-600 font-bold">Avalible</p>
                                            <div className="w-1 h-1 rounded-full bg-[#163f5f]"></div>
                                            <p className="text-xs text-[#163f5f] font-bold">112$/HR</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <AddSessionodal 
                isOpen={isAddModalOpen} 
                onClose={() => { setIsAddModalOpen(false); setSelectedSession(undefined); }} 
                sessionToEdit={selectedSession}
            />

            <ViewSessionModal
                isOpen={isViewModalOpen}
                onClose={() => { setIsViewModalOpen(false); setSelectedSession(undefined); }}
                sessionData={selectedSession}
            />

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => { setIsDeleteModalOpen(false); setSelectedSession(undefined); }}
                name={selectedSession?.title || ''}
            />
        </div>
    )
}

export default Sessions