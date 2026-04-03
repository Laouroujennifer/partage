import React from 'react'
import { ChevronLeft, ChevronRight, Eye, Pencil, Trash2 } from 'lucide-react'
export interface Column<T> {
  header: string
  accessorKey: keyof T
  cell?: (item: T) => React.ReactNode
  width?: string
}
interface TableProps<T> {
  data: T[]
  columns: Column<T>[]
  onEdit?: (item: T) => void
  onDelete?: (item: T) => void
  onView?: (item: T) => void
  currentPage?: number
  totalPages?: number
  onPageChange?: (page: number) => void
}
export function Table<
  T extends {
    id: string | number
  },
>({
  data,
  columns,
  onEdit,
  onDelete,
  onView,
  currentPage = 1,
  totalPages = 40,
  onPageChange,
}: TableProps<T>) {
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-t-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-[#D4AF7A]">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#2D1B4E] ${column.width || ''}`}
                >
                  <div className="flex items-center gap-1">
                    {column.header}
                    {index < 2 && <span className="text-[10px]">↓</span>}
                  </div>
                </th>
              ))}
              <th
                scope="col"
                className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-[#2D1B4E]"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
{data.map((item) => (
  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
    {columns.map((column, colIndex) => (
      <td
        key={colIndex}
        className="whitespace-nowrap px-6 py-4 text-sm text-gray-900"
      >
        {column.cell
          ? column.cell(item)
          : String(item[column.accessorKey])}
      </td>
    ))}
    <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
      <div className="flex justify-end gap-3">
        {onView && (
          <button
            onClick={() => onView(item)}
            className="text-[#2D1B4E] hover:text-[#C9A961] transition-colors"
          >
            <Eye className="h-5 w-5" />
          </button>
        )}
        {onEdit && (
          <button
            onClick={() => onEdit(item)}
            className="text-[#C9A961] hover:text-[#2D1B4E] transition-colors"
          >
            <Pencil className="h-5 w-5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(item)}
            className="text-red-500 hover:text-red-700 transition-colors"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        )}
      </div>
    </td>
  </tr>
))}

          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700">
              Showing data 1 to 8 of <span className="font-medium">256K</span>{' '}
              entries
            </p>
          </div>
          <div>
            <nav
              className="isolate inline-flex -space-x-px rounded-md shadow-sm"
              aria-label="Pagination"
            >
              <button
                onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
                className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
              >
                <span className="sr-only">Previous</span>
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              {[1, 2, 3, 4].map((page) => (
                <button
                  key={page}
                  onClick={() => onPageChange?.(page)}
                  className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${currentPage === page ? 'z-10 bg-[#2D1B4E] text-white focus-visible:outline focus-visible:outline- focus-visible:outline-offset-2 focus-visible:outline-[#2D1B4E]' : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0'}`}
                >
                  {page}
                </button>
              ))}
              <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 ring-1 ring-inset ring-gray-300 focus:outline-offset-0">
                ...
              </span>
              <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0">
                40
              </button>
              <button
                onClick={() =>
                  onPageChange?.(Math.min(totalPages, currentPage + 1))
                }
                className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
              >
                <span className="sr-only">Next</span>
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
