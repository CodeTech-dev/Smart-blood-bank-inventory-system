import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Filter } from "lucide-react"
import { DonationsTabProps, DonationItem } from "./types"
import { formatDate } from "./utils"
import StatusBadge from "@/components/ui/StatusBadge"
import Pagination from "@/components/Pagination"

const PAGE_SIZE = 10

export default function DonationsTab({
  data,
  onAddClick,
  onEdit,
  onDelete,
}: DonationsTabProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const filteredData = data
  const totalPages = Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE))
  const paginatedData = filteredData.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  useEffect(() => {
    setCurrentPage(1)
  }, [filteredData.length])

  return (
    <>
      {/* Filters Section */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
        <Button onClick={onAddClick} className="bg-primary hover:bg-primary-hover text-primary-foreground">Add Donation</Button>
      </div>

      {/* Donations Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Donor ID</TableHead>
              <TableHead>Blood Group</TableHead>
              <TableHead>Quantity (units)</TableHead>
              <TableHead>Donation Date</TableHead>
              <TableHead>Screening Status</TableHead>
              <TableHead className="w-12.5">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-sm text-slate-400">No records found</TableCell>
              </TableRow>
            ) : paginatedData.map((item: DonationItem) => (
              <TableRow key={item.id}>
                <TableCell className={`font-medium border-l-4 ${item.screeningStatus === "Rejected" || item.screeningStatus === "Reactive" ? "border-l-status-critical" : "border-l-transparent"}`}>{item.donorId}</TableCell>
                <TableCell className="tnum font-semibold">{item.bloodGroup}</TableCell>
                <TableCell className="tnum">{item.quantity}</TableCell>
                <TableCell className="tnum">{formatDate(item.donationDate)}</TableCell>
                <TableCell><StatusBadge status={item.screeningStatus} /></TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(item)}>Edit</DropdownMenuItem>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => onDelete(item.id)}>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          totalItems={filteredData.length}
          pageSize={PAGE_SIZE}
        />
      </Card>
    </>
  )
}
