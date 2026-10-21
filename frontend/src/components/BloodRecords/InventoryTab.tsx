import React, { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"
import { BLOOD_GROUPS, INVENTORY_STATUSES } from "./constants"
import { InventoryTabProps, InventoryItem } from "./types"
import { filterInventoryData, formatDate } from "./utils"
import StatusBadge from "@/components/ui/StatusBadge"
import Pagination from "@/components/Pagination"

const PAGE_SIZE = 10

export default function InventoryTab({ data, onAddClick, onEdit, onDelete }: InventoryTabProps) {
  // Local state for filters
  const [bloodGroupFilter, setBloodGroupFilter] = useFilters("all")
  const [statusFilter, setStatusFilter] = useFilters("all")

  // Filter the data based on selected filters
  const filteredData = filterInventoryData(data, bloodGroupFilter, statusFilter)
  const [currentPage, setCurrentPage] = useState(1)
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
        <div className="flex gap-4">
          <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
            <SelectTrigger className="w-45">
              <SelectValue placeholder="All Blood Groups" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Blood Groups</SelectItem>
              {BLOOD_GROUPS.map((group) => (
                <SelectItem key={group} value={group}>
                  {group}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-45">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {INVENTORY_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button onClick={onAddClick} className="ml-auto bg-primary hover:bg-primary-hover text-primary-foreground">
          Add Stock
        </Button>
      </div>

      {/* Inventory Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Blood Group</TableHead>
              <TableHead>Blood Component</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Collection Date</TableHead>
              <TableHead>Expiry Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-12.5">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-sm text-slate-400">No records found</TableCell>
              </TableRow>
            ) : paginatedData.map((item: InventoryItem) => (
              <TableRow key={item.id}>
                <TableCell className={`tnum font-semibold ${item.status === "Low" || item.status === "Expired" ? "border-l-4 border-l-status-critical" : "border-l-4 border-l-transparent"}`}>{item.bloodGroup}</TableCell>
                <TableCell>{item.component}</TableCell>
                <TableCell className="tnum">{item.quantity}</TableCell>
                <TableCell className="tnum">{formatDate(item.collectionDate)}</TableCell>
                <TableCell className="tnum">{formatDate(item.expiryDate)}</TableCell>
                <TableCell><StatusBadge status={item.status} /></TableCell>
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

/**
 * Custom hook for managing filter state
 * Could be extracted to separate hooks file if needed
 */
function useFilters(initialValue: string) {
  const [value, setValue] = React.useState(initialValue)
  return [value, setValue] as const
}
