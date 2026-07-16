import { useState, useMemo } from 'react'
import { createColumnHelper } from '@tanstack/react-table'
import { Table } from '../../../components/ui/Table'
import { Download, Edit, EyeIcon, Search, Trash, } from 'lucide-react'
import AddButton from '../../../components/ui/AddButton'
import StudentModel from '../../../components/models/Student/AddModel'
import ViewModel from '../../../components/models/Student/ViewModel'
import EditModel from '../../../components/models/Student/EditModel'
import DeleteModal from '../../../components/models/DeleteModal'
import { useExcel } from '../../../hooks/useExcel'

export type Student = {
  id: string
  name: string
  email: string
  phone: string
  country: string
  status: 'Active' | 'Inactive' | 'Pending'
  joined: string
  courses: number
  progress: number
  notes:string
}

const mockData: Student[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah.j@gmail.com', country: 'United States', status: 'Active', joined: 'Jan 15, 2024', courses: 3, progress: 78 , notes:'good student', phone:"0115469852"},
  { id: '2', name: 'James Wilson', email: 'james.w@email.com', country: 'Canada', status: 'Active', joined: 'Feb 3, 2024', courses: 5, progress: 92 , notes:'good student', phone:"0115469852"},
  { id: '3', name: 'Emma Rodriguez', email: 'emma.r@mail.com', country: 'Spain', status: 'Inactive', joined: 'Dec 20, 2023', courses: 1, progress: 23 , notes:'good student', phone:"0115469852"},
  { id: '4', name: 'Liam Thompson', email: 'liam.t@email.com', country: 'UK', status: 'Active', joined: 'Mar 8, 2024', courses: 4, progress: 65 , notes:'good student', phone:"0115469852"},
  { id: '5', name: 'Olivia Martinez', email: 'olivia.m@email.com', country: 'Mexico', status: 'Active', joined: 'Jan 22, 2024', courses: 2, progress: 88 , notes:'good student', phone:"0115469852"},
  { id: '6', name: 'Noah Davis', email: 'noah.d@email.com', country: 'Australia', status: 'Pending', joined: 'Apr 1, 2024', courses: 0, progress: 0 , notes:'good student', phone:"0115469852"},
]

const columnHelper = createColumnHelper<Student>()

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]'
    case 'Inactive': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
    case 'Pending': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]'
    default: return 'bg-gray-100 text-gray-800 border border-gray-200'
  }
}

const getProgressColor = (progress: number, status: string) => {
  if (status === 'Inactive') return 'bg-[#ff4d4f]'
  if (status === 'Pending') return 'bg-[#e2e8f0]'
  if (progress < 70) return 'bg-[#f2a71b]'
  return 'bg-[#1aa06d]'
}


export default function Students() {
  const { exportToExcel } = useExcel()
  const [data] = useState(mockData)
  const [isAddModelOpen, setIsAddModelOpen] = useState(false)
  const [isViewModelOpen, setIsViewModelOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [isEditModelOpen, setIsEditModelOpen] = useState(false)
  const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false) 

  const columns: any = useMemo(() => [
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
    columnHelper.accessor('country', {
      header: 'COUNTRY',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>,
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
    columnHelper.accessor('joined', {
      header: 'JOINED',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>,
    }),
    columnHelper.accessor('courses', {
      header: 'COURSES',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>,
    }),
    columnHelper.accessor('progress', {
      header: 'PROGRESS',
      cell: (info) => {
        const progress = info.getValue();
        const status = info.row.original.status;
        return (
          <div className="flex items-center gap-2">
            <div className="w-12 h-1.5 bg-[#f4f7fa] rounded-full ">
              <div
                className={`h-full ${getProgressColor(progress, status)} rounded-full`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs text-[#4a6680] font-medium w-8">{progress}%</span>
          </div>
        )
      },
    }),
    columnHelper.display({
      id: 'actions',
      header: 'ACTIONS',
      cell: (info) => (
        <div className="flex items-center gap-3 text-[#b0c0d0]">
          <button className="hover:text-primary transition-colors cursor-pointer" aria-label="View"
            onClick={() => {
              setIsViewModelOpen(true);
              setSelectedStudent(info.row.original);
            }}
          >
            <EyeIcon className='w-4 h-4 hover:cursor-pointer' />
          </button>
          <button className="hover:text-primary transition-colors" aria-label="Edit"
            onClick={() => {
              setIsEditModelOpen(true);
              setSelectedStudent(info.row.original);
            }}
          >
            <Edit className='w-4 h-4 hover:cursor-pointer' />
          </button>
          <button className="hover:text-red-500 transition-colors" aria-label="Delete">
            <Trash className='w-4 h-4 hover:cursor-pointer'
            onClick={() => {
              setIsDeleteModelOpen(true);
              setSelectedStudent(info.row.original);
            }}
            />
          </button>
        </div>
      ),
    })
  ], []);

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{data.length} students found</p>
        </div>
        <AddButton onClick={() => setIsAddModelOpen(true)}>Add Student</AddButton>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ">

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 border-b border-primary/5 gap-4">
          <div className="relative w-full sm:max-w-100">
            <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3.5 top-1/2 -translate-y-1/2 ' />
            <input
              type="text"
              placeholder="Search students..."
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
              onClick={() => exportToExcel(data, "StudentsList", "Students")}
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

      <StudentModel isOpen={isAddModelOpen} onClose={() => setIsAddModelOpen(false)} />
      <DeleteModal isOpen={isDeleteModelOpen} onClose={() => setIsDeleteModelOpen(false)} name={selectedStudent?.name || ''} />
      <ViewModel isOpen={isViewModelOpen} onClose={() => setIsViewModelOpen(false)} student={selectedStudent} />
      <EditModel isOpen={isEditModelOpen} onClose={() => setIsEditModelOpen(false)} student={selectedStudent} />
    </div>
  )
}
