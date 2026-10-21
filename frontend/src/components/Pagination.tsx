import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange?: (page: number) => void
  totalItems?: number
  pageSize?: number
}

export default function Pagination({ currentPage, totalPages, onPageChange, totalItems, pageSize }: PaginationProps) {
  const showCount = totalItems !== undefined && pageSize !== undefined
  const from = !totalItems ? 0 : (currentPage - 1) * (pageSize ?? 0) + 1
  const to = Math.min(currentPage * (pageSize ?? 0), totalItems ?? 0)

  return (
    <div className="flex items-center justify-between border-t border-border px-4 py-3">
      <p className="tnum text-xs text-muted-foreground">
        {showCount ? `Showing ${from}-${to} of ${totalItems}` : ""}
      </p>
      <div className="flex items-center gap-2">
        <span className="tnum text-xs text-muted-foreground">Page {currentPage} of {totalPages}</span>
        <Button variant="outline" size="icon" className="h-8 w-8" disabled={currentPage <= 1} onClick={() => onPageChange?.(currentPage - 1)} aria-label="Previous page">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" className="h-8 w-8" disabled={currentPage >= totalPages} onClick={() => onPageChange?.(currentPage + 1)} aria-label="Next page">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
