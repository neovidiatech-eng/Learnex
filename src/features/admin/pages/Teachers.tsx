import { createColumnHelper } from '@tanstack/react-table'
import { Table } from '../../../components/ui/Table'
import { Download, Edit, EyeIcon, Search, Star, Trash, MoreHorizontal, BookOpen, Upload } from 'lucide-react'
import { useState } from 'react'
import AddButton from '../../../components/ui/AddButton'
import TeacherModel from '../../../components/models/Teacher/AddModel'
import ViewModel from '../../../components/models/Teacher/ViewModel'
import EditModel from '../../../components/models/Teacher/EditModel'
import DeleteModal from '../../../components/models/DeleteModal'
import { useExcel } from '../../../hooks/useExcel'

export type Teacher = {
  id: string
  name: string
  email: string
  subject: string
  phone: string
  country: string
  courses: number
  students: number
  status: 'Active' | 'Inactive' | 'Pending'
  rating: number
  joined: string
  progress: number
  avaliable?: boolean
  bio?:string
}

const mockData: Teacher[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah@gmail.com', phone: '01012312312', subject: 'Mathematics', country: 'United States', courses: 3, students: 23, status: 'Active', rating: 4.5, joined: 'Jan 15, 2024', progress: 78 },
  { id: '2', name: 'James Wilson', email: 'james@gmail.com', phone: '01012312312', subject: 'Physics', country: 'Canada', courses: 5, students: 32, status: 'Active', rating: 4.8, joined: 'Feb 3, 2024', progress: 92 },
  { id: '3', name: 'Emma Rodriguez', email: 'emma@gmail.com', phone: '01012312312', subject: 'Chemistry', country: 'Spain', courses: 1, students: 12, status: 'Inactive', rating: 4.2, joined: 'Dec 20, 2023', progress: 23 },
  { id: '4', name: 'Liam Thompson', email: 'liam@gmail.com', phone: '01012312312', subject: 'Biology', country: 'UK', courses: 4, students: 45, status: 'Active', rating: 4.9, joined: 'Mar 8, 2024', progress: 65 },
  { id: '5', name: 'Olivia Martinez', email: 'olivia@gmail.com', phone: '01012312312', subject: 'Computer Science', country: 'Mexico', courses: 2, students: 28, status: 'Active', rating: 4.7, joined: 'Jan 22, 2024', progress: 88 },
  { id: '6', name: 'Noah Davis', email: 'noah@gmail.com', phone: '01012312312', subject: 'English', country: 'Australia', courses: 0, students: 5, status: 'Pending', rating: 0, joined: 'Apr 1, 2024', progress: 0 }
];


const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]'
    case 'Inactive': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
    case 'Pending': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]'
    default: return 'bg-gray-100 text-gray-800 border border-gray-200'
  }
}



const columnHelper = createColumnHelper<Teacher>()

const ActionMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        className="hover:text-primary transition-colors p-1"
        aria-label="More actions"
      >
        <MoreHorizontal className='w-4 h-4' />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-[0_4px_20px_rgba(22,63,95,0.08)] border border-primary/5 py-1.5 z-10 animate-in fade-in zoom-in-95 duration-100">
          <button className="w-full px-4 py-2 text-left text-[13px] font-medium text-[#4a6680] hover:bg-[#f4f7fa] hover:text-primary flex items-center gap-2 transition-colors">
            <BookOpen className="w-3.5 h-3.5" />
            Assign Courses
          </button>
          <button className="w-full px-4 py-2 text-left text-[13px] font-medium text-[#4a6680] hover:bg-[#f4f7fa] hover:text-primary flex items-center gap-2 transition-colors">
            <Upload className="w-3.5 h-3.5" />
            Upload CV
          </button>
        </div>
      )}
    </div>
  )
}

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
}



export default function Teachers() {
  const { exportToExcel } = useExcel()
  const [data] = useState(mockData)
  const [isModelOpen, setIsModelOpen] = useState(false)
  const [isViewModelOpen, setIsViewModelOpen] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
  const [isEditModelOpen, setIsEditModelOpen] = useState(false)
  const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false)


  const columns: any = [
    columnHelper.accessor('name', {
      header: 'STUDENT',
      cell: (info) => (
        <div className="flex items-center gap-3 min-w-32.5">
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold ">
            {getInitials(info.getValue())}
          </div>
          <div className="flex flex-col leading-tight">
            {info.getValue().split(' ').map((word, i) => (
              <span key={i} className="font-semibold text-[#1a1a2e]">{word}</span>
            ))}
          </div>
        </div>
      ),
    }),
    columnHelper.accessor('email', {
      header: 'EMAIL',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>,
    }),
    columnHelper.accessor('students', {
      header: 'STUDENTS',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>,
    }),

    columnHelper.accessor('courses', {
      header: 'COURSES',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>,
    }),

    columnHelper.accessor('rating', {
      header: 'RATING',
      cell: (info) => <div className='flex items-center gap-1'>
        <span className="text-[#4a6680]">{info.getValue()}</span>
        <Star className='w-4 h-4 text-[#f2a71b]  fill-[#f2a71b] ' />
      </div>
      ,
    }),
    columnHelper.accessor('status', {
      header: 'STATUS',
      cell: (info) => (
        <div className="flex items-center">
          <span className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(info.getValue())}`}>
            {info.getValue()}
          </span>
        </div>
      ),
    }),


    columnHelper.display({
      id: 'actions',
      header: 'ACTIONS',
      cell: (info) => (
        <div className="flex items-center gap-3 text-[#b0c0d0] relative">
          <button className="hover:text-primary transition-colors" aria-label="View"
            onClick={() => {
              setIsViewModelOpen(true)
              setSelectedTeacher(info.row.original)
            }}
          >
            <EyeIcon className='w-4 h-4 hover:cursor-pointer' />
          </button>
          <button className="hover:text-primary transition-colors" aria-label="Edit"
            onClick={() => {
              setIsEditModelOpen(true)
              setSelectedTeacher(info.row.original)
            }}
          >
            <Edit className='w-4 h-4 hover:cursor-pointer' />
          </button>
          <button className="hover:text-red-500 transition-colors" aria-label="Delete"
            onClick={() => {
              setIsDeleteModelOpen(true)
              setSelectedTeacher(info.row.original)
            }}
          >
            <Trash className='w-4 h-4 hover:cursor-pointer' />
          </button>
          <ActionMenu />
        </div>
      ),
    }),
  ]

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">Teachers</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{data.length} teachers found</p>
        </div>
        <AddButton onClick={() => setIsModelOpen(true)}>Add Teacher</AddButton>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ">

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 border-b border-primary/5 gap-4">
          <div className="relative w-full sm:max-w-100">
            <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3.5 top-1/2 -translate-y-1/2 ' />
            <input
              type="text"
              placeholder="Search teachers..."
              className="w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-primary/20 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative">
              <select className="h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-primary/30 appearance-none cursor-pointer hover:bg-[#f4f7fa]/50 transition-colors">
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>Pending</option>
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>

            <button 
              onClick={() => exportToExcel(data, "TeachersList", "Teachers")}
              className="h-9.5 px-4 bg-white hover:bg-[#f4f7fa] border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Download className='w-4 h-4' />
              Export
            </button>
          </div>
        </div>

        {/* Table */}
        <Table data={data} columns={columns} pagination={true} pageSize={8} className="border-none shadow-none rounded-none" />
      </div>
      <TeacherModel isOpen={isModelOpen} onClose={() => { setIsModelOpen(false) }} />
      <DeleteModal isOpen={isDeleteModelOpen} onClose={() => { setIsDeleteModelOpen(false) }} name={selectedTeacher?.name || ''} />
      <ViewModel isOpen={isViewModelOpen} onClose={() => setIsViewModelOpen(false)} teacher={selectedTeacher} />
      <EditModel isOpen={isEditModelOpen} onClose={() => { setIsEditModelOpen(false) }} teacher={selectedTeacher} />
    </div>
  )
}
