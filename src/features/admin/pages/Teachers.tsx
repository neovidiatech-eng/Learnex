import { createColumnHelper } from '@tanstack/react-table'
import { Table } from '../../../components/ui/Table'
import { Download, Edit, EyeIcon, Power, Search, Trash } from 'lucide-react'
import { useEffect, useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import AddButton from '../../../components/ui/AddButton'
import TeacherModel from '../../../components/models/Teacher/AddModel'
import ViewModel from '../../../components/models/Teacher/ViewModel'
import EditModel from '../../../components/models/Teacher/EditModel'
import DeleteModal from '../../../components/models/DeleteModal'
import { useDeleteTeacher, useExportTeachers, useTeacherById, useTeachers, useUpdateTeacherStatus } from '../hooks/useTeachers'
import type { Teacher } from '../../../types/teacher'
import Pagination from '../../../components/ui/Pagination'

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

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
}

export default function Teachers() {
  const [isModelOpen, setIsModelOpen] = useState(false)
  const [isViewModelOpen, setIsViewModelOpen] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
  const [isEditModelOpen, setIsEditModelOpen] = useState(false)
  const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false)

  const [page, setPage] = useState<number>(1)
  const [limit] = useState<number>(10)
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [debouncedSearch, setDebouncedSearch] = useState<string>("")
  const [status, setStatus] = useState("")
  const [reviewStatusFilter, setReviewStatusFilter] = useState("")
  const { t, i18n } = useTranslation()
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
      setPage(1)
    }, 400)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const { data: teachersData } = useTeachers(page, limit, debouncedSearch, status)
  const { data: teacherDetails, isLoading: isTeacherLoading } = useTeacherById(selectedTeacher?.id || "", isViewModelOpen)

  const { mutate: exportTeachers, isPending: isExporting } = useExportTeachers() as any
  const { mutate: deleteTeacherMutation } = useDeleteTeacher(selectedTeacher?.id || "")
  const { mutate: toggleTeacherStatus } = useUpdateTeacherStatus()

  const teachers = teachersData?.data.teachers ?? []
  const paginationData = teachersData?.data?.pagination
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

  const columns: any = useMemo(() => [
    columnHelper.accessor((row) => row.user.fullName, {
      id: 'fullName',
      header: t('teachers.colTeacher'),
      cell: (info) => (
        <div className="flex items-center gap-3 min-w-32.5">
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold shrink-0">
            {getInitials((info.getValue() as string) || '')}
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-[#1a1a2e]">{info.getValue() as string}</span>
          </div>
        </div>
      ),
    }),
    columnHelper.accessor((row) => row.user.email, {
      id: 'email',
      header: t('teachers.colEmail'),
      cell: (info) => <span className="text-[#4a6680] font-mono text-xs">{info.getValue() as string}</span>,
    }),
    columnHelper.accessor((row) => row.totalStudentsCount, {
      id: 'students',
      header: t('courses.colStudents'),
      cell: (info) => <span className="text-[#4a6680] font-semibold">{info.getValue() as number}</span>,
    }),

    columnHelper.accessor((row) => row.courses?.length ?? row.totalCoursesCount ?? 0, {
      id: 'courses',
      header: t('courses.title'),
      cell: (info) => <span className="text-[#4a6680] font-semibold">{info.getValue() as number}</span>,
    }),

    columnHelper.accessor('experienceYears', {
      header: isRtl ? 'سنوات الخبرة' : 'EXPERIENCE YEARS',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue() ?? 0} {isRtl ? 'سنوات' : 'Years'}</span>,
    }),

    columnHelper.accessor((row) => row.user.status, {
      id: 'status',
      header: t('common.status'),
      cell: (info) => {
        const rawStatus = (info.getValue() as string)?.toUpperCase()
        const statusMap: Record<string, string> = {
          ACTIVE: t('status.active'),
          INACTIVE: t('status.inactive'),
          PENDING: t('status.pending'),
          PENDING_VERIFICATION: t('status.pendingVerification'),
          PENDING_REVIEW: t('status.pendingReview'),
          SUSPENDED: t('status.suspended'),
          BLOCKED: t('status.blocked'),
        }

        return (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(rawStatus)}`}>
              {statusMap[rawStatus] || rawStatus}
            </span>
            {info.row.original.profileReviewStatus && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                {info.row.original.profileReviewStatus}
              </span>
            )}
          </div>
        )
      },
    }),

    columnHelper.display({
      id: 'actions',
      header: t('common.actions'),
      cell: (info) => (
        <div className="flex items-center gap-3 text-[#b0c0d0] relative">
          <button
            className="hover:text-primary transition-colors cursor-pointer"
            aria-label={t('common.view')}
            title={t('common.view')}
            onClick={() => {
              setIsViewModelOpen(true)
              setSelectedTeacher(info.row.original)
            }}
          >
            <EyeIcon className='w-4 h-4' />
          </button>
          <button
            className="hover:text-primary transition-colors cursor-pointer"
            aria-label={t('common.edit')}
            title={t('common.edit')}
            onClick={() => {
              setIsEditModelOpen(true)
              setSelectedTeacher(info.row.original)
            }}
          >
            <Edit className='w-4 h-4' />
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
              toggleTeacherStatus({ teacherId: info.row.original.id, status: nextStatus })
            }}
          >
            <Power className='w-4 h-4' />
          </button>
          <button
            className="hover:text-red-500 transition-colors cursor-pointer"
            aria-label={t('common.delete')}
            title={t('common.delete')}
            onClick={() => {
              setIsDeleteModelOpen(true)
              setSelectedTeacher(info.row.original)
            }}
          >
            <Trash className='w-4 h-4' />
          </button>
        </div>
      ),
    }),
  ], [t, isRtl])

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">{t('teachers.title')}</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{t('teachers.found', { count: teachers.length })}</p>
        </div>
        <AddButton onClick={() => setIsModelOpen(true)}>{t('teachers.addTeacher')}</AddButton>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ">

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 border-b border-primary/5 gap-4">
          <div className="relative w-full sm:max-w-100">
            <Search className={`w-4 h-4 text-[#8b9ab0] absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="text"
              placeholder={t('teachers.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} focus:border-primary/20 focus:bg-white transition-colors`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="relative">
              <select
                value={reviewStatusFilter}
                onChange={(e) => {
                  setReviewStatusFilter(e.target.value)
                  setPage(1)
                }}
                className={`h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] ${isRtl ? 'pr-4 pl-9' : 'pl-4 pr-9'} outline-none focus:border-primary/30 appearance-none cursor-pointer hover:bg-[#f4f7fa]/50 transition-colors`}
              >
                <option value="">{isRtl ? 'مراجعة البروفايل: الكل' : 'Profile Review: All'}</option>
                <option value="PENDING">{isRtl ? 'معلّق للمراجعة' : 'Pending Review'}</option>
                <option value="APPROVED">{isRtl ? 'معتمد' : 'Approved'}</option>
                <option value="REJECTED">{isRtl ? 'مرفوض' : 'Rejected'}</option>
              </select>
              <svg className={`absolute ${isRtl ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            <div className="relative">
              <select
                value={status}
                onChange={(e) => {
                setStatus(e.target.value)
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
                exportTeachers(undefined, {
                  onSuccess: (blob: any) => {
                    const url = window.URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = "TeachersList.xlsx";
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
              {isExporting ? t('teachers.exporting') : t('teachers.export')}
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table
            data={reviewStatusFilter ? teachers.filter((tItem) => (tItem.profileReviewStatus || '').toUpperCase().includes(reviewStatusFilter)) : teachers}
            columns={columns}
            pagination={false}
            className="border-none shadow-none rounded-none"
          />
        </div>
      </div>

      {!isTeacherLoading && pagination && (
        <Pagination
          pagination={pagination}
          page={page}
          setPage={setPage}
          itemName={t('teachers.title')}
        />
      )}


      <TeacherModel isOpen={isModelOpen} onClose={() => setIsModelOpen(false)} />
      <DeleteModal
        isOpen={isDeleteModelOpen}
        onClose={() => setIsDeleteModelOpen(false)}
        name={selectedTeacher?.user.fullName || ""}
        onDelete={() => {
          deleteTeacherMutation();
          setIsDeleteModelOpen(false);
        }}
      />
      <ViewModel isOpen={isViewModelOpen} onClose={() => setIsViewModelOpen(false)} teacher={teacherDetails || null} isLoading={isTeacherLoading} />
      <EditModel isOpen={isEditModelOpen} onClose={() => setIsEditModelOpen(false)} teacher={selectedTeacher} />
    </div>
  )
}
