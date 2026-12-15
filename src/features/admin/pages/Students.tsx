import { useState, useMemo, useEffect } from 'react'
import { createColumnHelper } from '@tanstack/react-table'
import { Table } from '../../../components/ui/Table'
import { Download, Edit, EyeIcon, Power, Search, Trash } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AddButton from '../../../components/ui/AddButton'
import StudentModel from '../../../components/models/Student/AddModel'
import ViewModel from '../../../components/models/Student/ViewModel'
import EditModel from '../../../components/models/Student/EditModel'
import DeleteModal from '../../../components/models/DeleteModal'
import Pagination from '../../../components/ui/Pagination'

import { useDeleteStudent, useExportStudents, useStudentById, useStudents, useUpdateStudentStatus } from '../hooks/useStudents'
import type { Student } from '../../../types/student'



const columnHelper = createColumnHelper<Student>()

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
}

const getStatusColor = (status: string) => {
  switch (status?.toUpperCase()) {
    case 'ACTIVE':
      return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]';
    case 'INACTIVE':
      return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20';
    case 'PENDING':
    case 'PENDING_VERIFICATION':
    case 'PENDING_REVIEW':
      return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]';
    case 'SUSPENDED':
    case 'BLOCKED':
      return 'bg-[#ffebee] text-[#e53935] border border-[#e53935]/20 shadow-[0_2px_10px_rgba(229,57,53,0.1)]';
    default:
      return 'bg-gray-100 text-gray-800 border border-gray-200';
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

  const [page, setPage] = useState<number>(1)
  const [limit] = useState<number>(10)
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [debouncedSearch, setDebouncedSearch] = useState<string>("")
  const [status, setStatus] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
      setPage(1)
    }, 400)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const { data: studentsData, isLoading, error, isError } = useStudents(page, limit, debouncedSearch, status)

  const {
    data: studentDetails,
    isLoading: isStudentLoading,
  } = useStudentById(selectedStudent?.id || "", isViewModelOpen)

  const { mutate: exportStudents, isPending, isLoading: isExportingLoading } = useExportStudents() as any
  const isExporting = isPending || isExportingLoading

  const { mutate: deleteStudentMutation } = useDeleteStudent(selectedStudent?.id || "")
  const { mutate: toggleStudentStatus } = useUpdateStudentStatus()

  const students = studentsData?.data?.students ?? []
  const paginationData = studentsData?.data?.pagination
  const pagination = useMemo(() => {
    if (!paginationData) return null
    return {
      page: Number(paginationData.page) || page,
      limit: Number(paginationData.limit) || limit,
      totalItems: Number(paginationData.totalItems) || 0,
      totalPages: Number(paginationData.totalPages) || 1,
      hasNextPage: Boolean(paginationData.hasNextPage),
    }
  }, [paginationData, page, limit])

  const { t, i18n } = useTranslation()
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar')

  const columns = useMemo(
    () => [
      columnHelper.accessor('user.fullName', {
        header: t('students.colStudent'),
        cell: (info) => (
          <div className="flex items-center gap-3 min-w-32.5">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold shrink-0">
              {getInitials(info.getValue() || '')}
            </div>

            <div className="flex flex-col leading-tight font-medium text-slate-800">
              {info.getValue()}
            </div>
          </div>
        ),
      }),

      columnHelper.accessor('user.email', {
        header: t('students.colEmail'),
        cell: (info) => (
          <span className="text-[#4a6680] font-mono text-xs">
            {info.getValue()}
          </span>
        ),
      }),

      columnHelper.accessor('user.country', {
        header: t('students.colCountry'),
        cell: (info) => (
          <span className="text-[#4a6680]">
            {info.getValue() || '-'}
          </span>
        ),
      }),

      columnHelper.accessor('user.status', {
        header: t('students.colStatus'),
        cell: (info) => {
          const status = info.getValue() || ''
          const normalized = status.toUpperCase()
          const statusMap: Record<string, string> = {
            ACTIVE: t('status.active', 'Active'),
            INACTIVE: t('status.inactive', 'Inactive'),
            PENDING: t('status.pending', 'Pending'),
            PENDING_VERIFICATION: t('status.pendingVerification', 'Pending Verification'),
            PENDING_REVIEW: t('status.pendingReview', 'Pending Review'),
            SUSPENDED: t('status.suspended', 'Suspended'),
            BLOCKED: t('status.blocked', 'Blocked'),
          }

          return (
            <div className="flex items-center">
              <span
                className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(status)}`}
              >
                {statusMap[normalized] || status}
              </span>
            </div>
          )
        },
      }),

      columnHelper.accessor('createdAt', {
        header: t('students.colJoined'),
        cell: (info) => (
          <span className="text-[#4a6680]">
            {info.getValue()
              ? new Date(info.getValue()).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })
              : '-'}
          </span>
        ),
      }),

      columnHelper.accessor('user.courseEnrollments', {
        header: t('students.colCourses'),
        cell: (info) => (
          <span className="text-[#4a6680] font-semibold">
            {info.getValue()?.length ?? 0}
          </span>
        ),
      }),

      columnHelper.display({
        id: 'actions',
        header: t('students.colActions'),
        cell: (info) => (
          <div className="flex items-center gap-3 text-[#b0c0d0]">
            <button
              className="hover:text-primary transition-colors cursor-pointer"
              aria-label={t('common.view')}
              title={t('common.view')}
              onClick={() => {
                setSelectedStudent(info.row.original)
                setIsViewModelOpen(true)
              }}
            >
              <EyeIcon className="w-4 h-4" />
            </button>

            <button
              className={`transition-colors cursor-pointer ${
                info.row.original.user.status?.toUpperCase() === 'ACTIVE'
                  ? 'text-emerald-600 hover:text-amber-600'
                  : 'text-slate-400 hover:text-emerald-600'
              }`}
              aria-label={t('common.toggleStatus', 'Toggle Status')}
              title={info.row.original.user.status?.toUpperCase() === 'ACTIVE' ? (isRtl ? 'إيقاف الحساب' : 'Suspend') : (isRtl ? 'تفعيل الحساب' : 'Activate')}
              onClick={() => {
                const nextStatus = info.row.original.user.status?.toUpperCase() === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE'
                toggleStudentStatus({ studentId: info.row.original.id, status: nextStatus })
              }}
            >
              <Power className="w-4 h-4" />
            </button>

            <button
              className="hover:text-primary transition-colors cursor-pointer"
              aria-label={t('common.edit')}
              title={t('common.edit')}
              onClick={() => {
                setSelectedStudent(info.row.original)
                setIsEditModelOpen(true)
              }}
            >
              <Edit className="w-4 h-4" />
            </button>

            <button
              className="hover:text-red-500 transition-colors cursor-pointer"
              aria-label={t('common.delete')}
              title={t('common.delete')}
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
    [t, isRtl],
  )



  if(isError){
    return <div>Error: {error?.message}</div>
  }

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">{t('students.title')}</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{t('students.found', { count: pagination?.totalItems ?? students?.length })}</p>
        </div>
        <AddButton onClick={() => setIsAddModelOpen(true)}>{t('students.addStudent')}</AddButton>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ">

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 border-b border-primary/5 gap-4">
          <div className="relative w-full sm:max-w-100">
            <Search className={`w-4 h-4 text-[#8b9ab0] absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="text"
              placeholder={t('students.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} focus:border-primary/20 focus:bg-white transition-colors`}
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative">
              <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1)
              }}
              className={`h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] ${isRtl ? 'pr-4 pl-9' : 'pl-4 pr-9'} outline-none focus:border-primary/30 appearance-none cursor-pointer hover:bg-[#f4f7fa]/50 transition-colors`}>
                  <option value="">{t('status.allStatus')}</option>
                  <option value="ACTIVE">{t('status.active')}</option>
                  <option value="PENDING_VERIFICATION">{t('status.pendingVerification')}</option>
                  <option value="PENDING_REVIEW">{t('status.pendingReview')}</option>
                  <option value="SUSPENDED">{t('status.suspended')}</option>
                  <option value="BLOCKED">{t('status.blocked')}</option>
              </select>
              <svg className={`absolute ${isRtl ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

  {isExporting ? t('students.exporting') : t('students.export')}
</button>
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <TableSkeleton />
        ) : (
          <div className="overflow-x-auto">
            <Table data={students} columns={columns as any} pagination={false} className="border-none shadow-none rounded-none" />
          </div>
        )}
      </div>
      {!isLoading && pagination && (
        <Pagination
          pagination={pagination}
          page={page}
          setPage={setPage}
          itemName={t('students.title')}
        />
      )}

      <StudentModel isOpen={isAddModelOpen} onClose={() => setIsAddModelOpen(false)} />
      <DeleteModal isOpen={isDeleteModelOpen} onClose={() => setIsDeleteModelOpen(false)} name={selectedStudent?.user?.fullName || ''} onDelete={() => { deleteStudentMutation(); setIsDeleteModelOpen(false); }} />
      <ViewModel isOpen={isViewModelOpen} onClose={() => setIsViewModelOpen(false)} student={studentDetails || null} isLoading={isStudentLoading} />
      <EditModel isOpen={isEditModelOpen} onClose={() => setIsEditModelOpen(false)} student={selectedStudent} />
    </div>
  )
}
