import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getPaginationRowModel,
  getSortedRowModel,
} from '@tanstack/react-table'
import type { ColumnDef, SortingState } from '@tanstack/react-table'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface TableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data?: TData[]
  pagination?: boolean
  pageSize?: number
  className?: string
  showHeader?: boolean
  // Server-side pagination props
  manualPagination?: boolean
  pageCount?: number
  currentPage?: number
  onPageChange?: (newPage: number) => void
  totalItems?: number
}

export function Table<TData, TValue>({
  columns,
  data = [],
  pagination = true,
  pageSize = 10,
  className = '',
  showHeader = true,
  manualPagination = false,
  pageCount,
  currentPage = 1,
  onPageChange,
  totalItems,
}: TableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: pagination && !manualPagination ? getPaginationRowModel() : undefined,
    manualPagination: manualPagination,
    pageCount: manualPagination ? pageCount : undefined,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    initialState: {
      pagination: {
        pageSize,
        pageIndex: manualPagination ? currentPage - 1 : 0,
      },
    },
    state: {
      sorting,
    },
  })

  const effectivePage = manualPagination ? currentPage : table.getState().pagination.pageIndex + 1
  const effectivePageCount = manualPagination ? (pageCount ?? 1) : table.getPageCount()
  const canPrevious = manualPagination ? effectivePage > 1 : table.getCanPreviousPage()
  const canNext = manualPagination ? effectivePage < effectivePageCount : table.getCanNextPage()

  const handlePrevious = () => {
    if (manualPagination) {
      if (canPrevious) onPageChange?.(effectivePage - 1)
    } else {
      table.previousPage()
    }
  }

  const handleNext = () => {
    if (manualPagination) {
      if (canNext) onPageChange?.(effectivePage + 1)
    } else {
      table.nextPage()
    }
  }

  const handlePageClick = (pageNumber: number) => {
    if (manualPagination) {
      onPageChange?.(pageNumber)
    } else {
      table.setPageIndex(pageNumber - 1)
    }
  }

  const getPageNumbers = () => {
    const pages: number[] = []
    const maxButtons = 5
    let start = Math.max(1, effectivePage - 2)
    let end = Math.min(effectivePageCount, start + maxButtons - 1)
    if (end - start < maxButtons - 1) {
      start = Math.max(1, end - maxButtons + 1)
    }
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    return pages
  }

  const { t, i18n } = useTranslation()
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar')

  const shouldShowPagination = pagination && effectivePageCount > 1

  return (
    <div className={`w-full bg-white rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ${className}`}>
      <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
        <table className="w-full text-sm text-start">
          {showHeader && (
            <thead className="bg-[#f4f7fa] border-b border-[#163f5f]/10 text-[#4a6680] uppercase text-[11px] tracking-wider font-semibold">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <th key={header.id} className="px-8 py-4 whitespace-nowrap">
                        {header.isPlaceholder ? null : (
                          <div
                            className={
                              header.column.getCanSort()
                                ? 'cursor-pointer select-none flex items-center gap-2 hover:text-[#163f5f] transition-colors'
                                : ''
                            }
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                            {{
                              asc: ' 🔼',
                              desc: ' 🔽',
                            }[header.column.getIsSorted() as string] ?? null}
                          </div>
                        )}
                      </th>
                    )
                  })}
                </tr>
              ))}
            </thead>
          )}
          <tbody className="divide-y divide-[#163f5f]/5 text-[#1a1a2e]">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-[#163f5f]/2 transition-colors duration-200"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-8 py-4 whitespace-nowrap">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="h-24 text-center text-[#8b9ab0]"
                >
                  {t('table.noResults')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {shouldShowPagination && (
        <div className="flex items-center justify-between px-8 py-3 bg-[#f8fafc] border-t border-[#163f5f]/10">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={handlePrevious}
              disabled={!canPrevious}
              className="relative inline-flex items-center px-4 py-2 border border-[#163f5f]/15 text-sm font-medium rounded-md text-[#4a6680] bg-white hover:bg-[#f4f7fa] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {t('table.previous')}
            </button>
            <button
              onClick={handleNext}
              disabled={!canNext}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-[#163f5f]/15 text-sm font-medium rounded-md text-[#4a6680] bg-white hover:bg-[#f4f7fa] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {t('table.next')}
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-[#8b9ab0]">
                {t('table.page')} <span className="font-semibold text-[#163f5f]">{effectivePage}</span> {t('table.of')}{' '}
                <span className="font-semibold text-[#163f5f]">{effectivePageCount}</span>
                {totalItems !== undefined && (
                  <span className="mx-2 text-xs text-slate-400">({totalItems} {t('table.total')})</span>
                )}
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-lg shadow-xs -space-x-px" aria-label="Pagination">
                <button
                  onClick={handlePrevious}
                  disabled={!canPrevious}
                  title={t('table.previous')}
                  className="relative inline-flex items-center px-2.5 py-1.5 rounded-l-lg border border-[#163f5f]/15 bg-white text-sm font-medium text-[#8b9ab0] hover:bg-[#f4f7fa] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span className="sr-only">{t('table.previous')}</span>
                  <svg className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                {getPageNumbers().map((p) => (
                  <button
                    key={p}
                    onClick={() => handlePageClick(p)}
                    className={`relative inline-flex items-center px-3 py-1.5 border text-xs font-bold transition-colors cursor-pointer ${
                      p === effectivePage
                        ? 'z-10 bg-[#163f5f] text-white border-[#163f5f]'
                        : 'bg-white border-[#163f5f]/15 text-[#4a6680] hover:bg-[#f4f7fa]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={handleNext}
                  disabled={!canNext}
                  title={t('table.next')}
                  className="relative inline-flex items-center px-2.5 py-1.5 rounded-r-lg border border-[#163f5f]/15 bg-white text-sm font-medium text-[#8b9ab0] hover:bg-[#f4f7fa] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span className="sr-only">{t('table.next')}</span>
                  <svg className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
