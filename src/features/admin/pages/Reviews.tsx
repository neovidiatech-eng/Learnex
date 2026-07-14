import { createColumnHelper } from "@tanstack/react-table";
import { Search, Star, EyeIcon,Trash } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { useState, useMemo } from "react";
import ViewReviewModal from "../../../components/models/Reviews/ViewReviewModal";
import DeleteModal from "../../../components/models/DeleteModal";



type Review = {
    id: string;
    name: string;
    teacher: string;
    course: string;
    rating: string;
    feedback: string;
    date: string;
    status: 'Approved' | 'Rejected' | 'Pending';
}

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
}
const getStatusColor = (status: string) => {
    switch (status) {
        case 'Approved': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]'
        case 'Rejected': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
        case 'Pending': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]'
        default: return 'bg-gray-100 text-gray-800 border border-gray-200'
    }
}
const mockData: Review[] = [
    { id: "1", name: "Sarah Johnson", teacher: "Dr. Emily Carter", course: "English", rating: '5.0', feedback: "This is a great course!", date: "10/4/2026", status: "Pending" },
    { id: "2", name: "James Wilson", teacher: "Prof. Marcus Lee", course: "French", rating: '4.3', feedback: "This is a great course!", date: "10/4/2026", status: "Approved" },
    { id: "3", name: "Emma Rodriguez", teacher: "Dr. Sophia Chen", course: "Germany", rating: '3.5', feedback: "This is a great course!", date: "10/4/2026", status: "Pending" },
    { id: "4", name: "Liam Thompson", teacher: "Mr. David Rodriguez", course: "Spanish", rating: '2.8', feedback: "This is a great course!", date: "10/4/2026", status: "Rejected" },
    { id: "5", name: "Olivia Martinez", teacher: "Ms. Ava Wilson", course: "Chineese", rating: '1.0', feedback: "This is a great course!", date: "10/4/2026", status: "Approved" },
]

const columnHelper = createColumnHelper<Review>();

export default function Reviews() {
    const [view, setView] = useState(false);
    const [selected , setSelected] = useState<Review | null>(null);
    const [deleteModal,setDeleteModal] = useState(false);

    const handleViewClick = () => {
        setView(true);
    };

    const handleDeleteClick = (review: Review) => {
        setSelected(review);
        setDeleteModal(true);
    };

    const columns: any[] = useMemo(() => [
        columnHelper.accessor('name', {
            header: 'STUDENT',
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
        }),
        columnHelper.accessor('teacher', {
            header: 'TEACHER',
            cell: (info) => (
                <div className="text-[#4a6680]" >{info.getValue()}</div>
            )
        }),
        columnHelper.accessor('course', {
            header: 'COURSE',
            cell: (info) =>
            (
                <span className="text-[#4a6680]" >{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('rating', {
            header: 'RATING',
            cell: (info) => (
                <span className="text-[#4a6680] flex flex-row gap-1 items-center font-medium">
                    <Star className="text-yellow-400 w-4 h-4" fill="currentColor" />
                    {info.getValue()}
                </span>
            )
        }),

        columnHelper.accessor('feedback', {
            header: 'FEEDBACK',
            cell: (info) => (
                <div
                    className="text-[#4a6680] max-w-50 sm:max-w-75 truncate"
                    title={info.getValue()}
                >
                    {info.getValue()}
                </div>
            )
        }),
        columnHelper.accessor('date', {
            header: "DATE",
            cell: (info) => (
                <span className="text-[#4a6680]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('status', {
            header: "STATUS",
            cell: (info) => (
                <span className={`px-1 py-1 rounded-lg ${getStatusColor(info.getValue())}`} >{info.getValue()}</span>
            )
        }),

        columnHelper.display({
            id: 'actions',
            header: 'ACTIONS',
            cell: (info) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button onClick={handleViewClick} className="hover:text-[#163f5f] transition-colors hover:cursor-pointer" aria-label="View">
                        <EyeIcon className='w-4 h-4' />
                    </button>
                    <button onClick={() => handleDeleteClick(info.row.original)} className="hover:text-red-500 transition-colors hover:cursor-pointer" aria-label="Delete">
                        <Trash className='w-4 h-4' />
                    </button>
                </div>
            )
        })
    ], []);
    return (
        <div className="flex flex-col gap-4 w-full pt-4">
            {/* Header */}
            <div className="flex flex-col sm:flex-row  sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-[24px] font-bold text-[#163f5f] ">Reviews & Ratings</h1>
                    <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{mockData.length} reviews found</p>
                </div>
            </div>
            {/*Toolbar*/}
            <div className=" flex flex-col bg-white sm:flex-col sm:items-start justify-between pt-3 rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ">
                <div className=" relative w-[65%] pb-4 sm:max-w-100 p-3">
                    <Search className='w-4 h-4 text-[#8b9ab0] absolute left-5 top-7.25 -translate-y-1/2 ' />
                    <input
                        type="text"
                        placeholder="Search reviews..."
                        className="w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-[#163f5f]/20 focus:bg-white transition-colors"
                    />
                </div>

                {/*Table*/}
                <Table data={mockData} columns={columns} pagination={true} pageSize={8} />


            </div>
            
            {view && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setView(false)}>
                    <div className="relative min-w-100" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setView(false)} className="absolute top-4 right-4 z-10 text-slate-500 hover:text-slate-800 transition-colors">
                           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                        </button>
                        <ViewReviewModal />
                    </div>
                </div>
            )}
            <DeleteModal isOpen={deleteModal} onClose={() => setDeleteModal(false)}  name={selected?.name || ''} />
        </div>
    )
}