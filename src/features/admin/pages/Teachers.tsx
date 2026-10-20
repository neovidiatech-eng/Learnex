import { createColumnHelper } from '@tanstack/react-table'
import { Table } from '../../../components/ui/Table'
import { Download, Edit, EyeIcon, Search , Trash, MoreHorizontal, BookOpen } from 'lucide-react'
import { useEffect, useState } from 'react'
import AddButton from '../../../components/ui/AddButton'
import TeacherModel from '../../../components/models/Teacher/AddModel'
import ViewModel from '../../../components/models/Teacher/ViewModel'
import EditModel from '../../../components/models/Teacher/EditModel'
import DeleteModal from '../../../components/models/DeleteModal'
import { useDeleteTeacher, useExportTeachers, useTeacherById, useTeachers } from '../hooks/useTeachers'
import type { Teacher } from '../../../types/teacher'
import UploadCV from '../../../components/models/Teacher/UploadCV'
import AssignCoursesModal from '../../../components/models/Teacher/AssignCoursesModal'

const getStatusColor = (status: string) => {
  switch (status?.toUpperCase()) {
    case 'ACTIVE': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]'
    case 'PENDING_VERIFICATION':
    case 'PENDING_REVIEW': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]'
    case 'SUSPENDED':
    case 'BLOCKED': return 'bg-[#ffebee] text-[#e53935] border border-[#e53935]/20'
    case 'INACTIVE': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
    default: return 'bg-gray-100 text-gray-800 border border-gray-200'
  }
}



const columnHelper = createColumnHelper<Teacher>()

const ActionMenu = ({ onAssignCourses }: { onAssignCourses: () => void }) => {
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
          <button 
          onMouseDown={(e) => {
            e.preventDefault();
            onAssignCourses();
            setIsOpen(false);
          }}
          className="w-full px-4 py-2 text-left text-[13px] font-medium text-[#4a6680] hover:bg-[#f4f7fa] hover:text-primary flex items-center gap-2 transition-colors">
            <BookOpen className="w-3.5 h-3.5" />
            Assign Courses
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
  const [isModelOpen, setIsModelOpen] = useState(false)
  const [isViewModelOpen, setIsViewModelOpen] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
  const [isEditModelOpen, setIsEditModelOpen] = useState(false)
  const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false)
  const [isUploadCVOpen, setIsUploadCVOpen] = useState(false)
  const [isAssignCoursesModalOpen, setIsAssignCoursesModalOpen] = useState(false)

    const [page] = useState<string>("1")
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

const { data: teachersData } = useTeachers(page,limit,debouncedSearch,status);
const {data: teacherDetails,isLoading: isTeacherLoading} = useTeacherById(selectedTeacher?.id || "" , isViewModelOpen)

const { mutate: exportTeachers, isPending: isExporting } = useExportTeachers() as any;

const { mutate: deleteTeacherMutation } = useDeleteTeacher(selectedTeacher?.id ||"")

const teachers = teachersData?.data.teachers ?? [];

const columns: any = [
    columnHelper.accessor((row) => row.user.fullName, {
      id: 'fullName',
      header: 'STUDENT',
      cell: (info) => (
        <div className="flex items-center gap-3 min-w-32.5">
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold ">
            {getInitials(info.getValue() as string)}
          </div>
          <div className="flex flex-col leading-tight">
            {(info.getValue() as string).split(' ').map((word: string, i: number) => (
              <span key={i} className="font-semibold text-[#1a1a2e]">{word}</span>
            ))}
          </div>
        </div>
      ),
    }),
    columnHelper.accessor((row) => row.user.email, {
      id: 'email',
      header: 'EMAIL',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue() as string}</span>,
    }),
    columnHelper.accessor((row) => row.user.courses?.reduce((acc, c) => acc + (c.totalStudentsCount || 0), 0) || 0, {
      id: 'students',
      header: 'STUDENTS',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue() as number}</span>,
    }),

    columnHelper.accessor((row) => row.user.courses?.length || 0, {
      id: 'courses',
      header: 'COURSES',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue() as number}</span>,
    }),

    columnHelper.accessor('experienceYears', {
      header: 'EXPERIENCE YEARS',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue() ?? 0} Years</span>,
    }),

    columnHelper.accessor((row) => row.user.status, {
      id: 'status',
      header: 'STATUS',
      cell: (info) => (
        <div className="flex items-center">
          <span className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(info.getValue() as string)}`}>
            {info.getValue() as string}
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
          <ActionMenu onAssignCourses={() => {
            setIsAssignCoursesModalOpen(true);
            setSelectedTeacher(info.row.original);
          }} />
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
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{teachers.length} teachers found</p>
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
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-primary/20 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative">
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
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
                exportTeachers(undefined, {
                  onSuccess: (data: any) => {
                    const blob = data instanceof Blob ? data : new Blob([data]);
                    const url = window.URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.setAttribute("download", "TeachersList.xlsx");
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
              <Download className='w-4 h-4' />
              {isExporting ? "Exporting..." : "Export"}
            </button>
          </div>
        </div>

        {/* Table */}
        <Table data={teachers} columns={columns} pagination={true} pageSize={8} className="border-none shadow-none rounded-none" />
      </div>
      <TeacherModel isOpen={isModelOpen} onClose={() => { setIsModelOpen(false) }} />
      <DeleteModal isOpen={isDeleteModelOpen} onClose={() => { setIsDeleteModelOpen(false) }} name={selectedTeacher?.user?.fullName || ''} onDelete={() => deleteTeacherMutation()} />
      <ViewModel isOpen={isViewModelOpen} onClose={() => setIsViewModelOpen(false)} teacher={teacherDetails || null} isLoading={isTeacherLoading} />
      <EditModel isOpen={isEditModelOpen} onClose={() => { setIsEditModelOpen(false) }} teacher={selectedTeacher} />
      <UploadCV isOpen={isUploadCVOpen} onClose={() => { setIsUploadCVOpen(false) }} teacher={selectedTeacher} />
      <AssignCoursesModal isOpen={isAssignCoursesModalOpen} onClose={() => setIsAssignCoursesModalOpen(false)} teacher={selectedTeacher} />
    </div>
  )
}
