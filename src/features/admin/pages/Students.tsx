import { useState, useMemo, useEffect } from 'react'
import { createColumnHelper } from '@tanstack/react-table'
import { Table } from '../../../components/ui/Table'
import { Download, Edit, EyeIcon, Search, Trash, } from 'lucide-react'
import AddButton from '../../../components/ui/AddButton'
import StudentModel from '../../../components/models/Student/AddModel'
import ViewModel from '../../../components/models/Student/ViewModel'
import EditModel from '../../../components/models/Student/EditModel'
import DeleteModal from '../../../components/models/DeleteModal'

import { useDeleteStudent, useExportStudents, useStudentById, useStudents } from '../hooks/useStudents'
import type { Student } from '../../../types/student'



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


const TableSkeleton = () => (
  <div className="p-5 w-full">
    <div className="animate-pulse flex flex-col gap-6">
      {/* Header Skeleton */}
      <div className="flex gap-4 border-b border-slate-100 pb-4 mb-4">
        <div className="h-4 bg-slate-200 rounded w-1/4"></div>
        <div className="h-4 bg-slate-200 rounded w-1/5"></div>
        <div className="h-4 bg-slate-200 rounded w-1/6"></div>
        <div className="h-4 bg-slate-200 rounded w-1/6"></div>
      </div>
      {/* Row Skeletons */}
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3 w-1/4">
            <div className="w-8 h-8 rounded-full bg-slate-200 shrink-0"></div>
            <div className="h-4 bg-slate-200 rounded w-full"></div>
          </div>
          <div className="h-4 bg-slate-200 rounded w-1/5"></div>
          <div className="h-4 bg-slate-200 rounded w-1/6"></div>
          <div className="h-6 bg-slate-200 rounded-full w-16"></div>
        </div>
      ))}
    </div>
  </div>
)

export default function Students() {
  const [isAddModelOpen, setIsAddModelOpen] = useState(false)
  const [isViewModelOpen, setIsViewModelOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [isEditModelOpen, setIsEditModelOpen] = useState(false)
  const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false) 

  const [page, setPage] = useState<string>("1")
  const [limit] = useState<string>("10")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [debouncedSearch, setDebouncedSearch] = useState<string>("")
  const [status, setStatus] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 3000)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const {data:studentsData,isLoading , error ,isError}=useStudents(page,limit,debouncedSearch,status);

const {
   data: studentDetails,
  isLoading: isStudentLoading,
} = useStudentById(selectedStudent?.id || "" , isViewModelOpen)

const { mutate: exportStudents, isPending, isLoading: isExportingLoading } = useExportStudents() as any;
const isExporting = isPending || isExportingLoading;

const {mutate: deleteStudentMutation}=useDeleteStudent(selectedStudent?.id || "")

 const students = studentsData?.data.students ?? []

const columns = useMemo(
  () => [
    columnHelper.accessor('user.fullName', {
      header: 'STUDENT',
      cell: (info) => (
        <div className="flex items-center gap-3 min-w-32.5">
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold">
            {getInitials(info.getValue() || '')}
          </div>

          <div className="flex flex-col leading-tight">
            {info.getValue()}
          </div>
        </div>
      ),
    }),

    columnHelper.accessor('user.email', {
      header: 'EMAIL',
      cell: (info) => (
        <span className="text-[#4a6680]">
          {info.getValue()}
        </span>
      ),
    }),

    columnHelper.accessor('user.country', {
      header: 'COUNTRY',
      cell: (info) => (
        <span className="text-[#4a6680]">
          {info.getValue() || '-'}
        </span>
      ),
    }),

    columnHelper.accessor('user.status', {
      header: 'STATUS',
      cell: (info) => {
        const status = info.getValue()

        return (
          <div className="flex items-center">
            <span
              className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(status)}`}
            >
              {status}
            </span>
          </div>
        )
      },
    }),

    columnHelper.accessor('createdAt', {
      header: 'JOINED',
      cell: (info) => (
        <span className="text-[#4a6680]">
          {info.getValue()
            ? new Date(info.getValue()).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })
            : '-'}
        </span>
      ),
    }),

    columnHelper.accessor('user.courseEnrollments', {
      header: 'COURSES',
      cell: (info) => (
        <span className="text-[#4a6680]">
          {info.getValue()?.length ?? 0}
        </span>
      ),
    }),

    columnHelper.display({
      id: 'actions',
      header: 'ACTIONS',
      cell: (info) => (
        <div className="flex items-center gap-3 text-[#b0c0d0]">
          <button
            className="hover:text-primary transition-colors cursor-pointer"
            aria-label="View"
            onClick={() => {
              setSelectedStudent(info.row.original)
              setIsViewModelOpen(true)
            }}
          >
            <EyeIcon className="w-4 h-4" />
          </button>

          <button
            className="hover:text-primary transition-colors"
            aria-label="Edit"
            onClick={() => {
              setSelectedStudent(info.row.original)
              setIsEditModelOpen(true)
            }}
          >
            <Edit className="w-4 h-4" />
          </button>

          <button
            className="hover:text-red-500 transition-colors"
            aria-label="Delete"
            onClick={() => {
              setSelectedStudent(info.row.original)
              setIsDeleteModelOpen(true)
            }}
          >
            <Trash className="w-4 h-4" />
          </button>
        </div>
      ),
    }),
  ],
  [],
)



  if(isError){
    return <div>Error: {error?.message}</div>
  }

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{students?.length} students found</p>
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
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-primary/20 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative">
              <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage("1")
              }}
              className="h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-primary/30 appearance-none cursor-pointer hover:bg-[#f4f7fa]/50 transition-colors">
                  <option value="">All Status</option>
                                    <option value="ACTIVE">Active</option>
                                    <option value="PENDING_VERIFICATION">Pending Verification</option>
                                    <option value="PENDING_REVIEW">Pending Review</option>
                                    <option value="SUSPENDED">Suspended</option>
                                    <option value="BLOCKED">Blocked</option>
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>

            <button
  onClick={() => {
    exportStudents(undefined, {
      onSuccess: (blob: any) => {
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "StudentsList.xlsx";

        document.body.appendChild(link);
        link.click();

        link.remove();
        window.URL.revokeObjectURL(url);
      },
    });
  }}
  disabled={isExporting}
  className="h-9.5 px-4 bg-white hover:bg-[#f4f7fa] border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
>
  <Download className="w-4 h-4" />

  {isExporting ? "Exporting..." : "Export"}
</button>
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <TableSkeleton />
        ) : (
          <Table data={students} columns={columns as any} pagination={true} pageSize={8} className="border-none shadow-none rounded-none" />
        )}
      </div>

      <StudentModel isOpen={isAddModelOpen} onClose={() => setIsAddModelOpen(false)} />
      <DeleteModal isOpen={isDeleteModelOpen} onClose={() => setIsDeleteModelOpen(false)} name={selectedStudent?.user?.fullName || ''} onDelete={() => { deleteStudentMutation(); setIsDeleteModelOpen(false); }} />
      <ViewModel isOpen={isViewModelOpen} onClose={() => setIsViewModelOpen(false)} student={studentDetails || null} isLoading={isStudentLoading} />
      <EditModel isOpen={isEditModelOpen} onClose={() => setIsEditModelOpen(false)} student={selectedStudent} />
    </div>
  )
}
