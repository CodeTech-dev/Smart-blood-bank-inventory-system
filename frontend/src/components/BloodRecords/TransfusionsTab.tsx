import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import StatusBadge from "@/components/ui/StatusBadge"
import { MoreHorizontal } from "lucide-react"
import { BLOOD_GROUPS, WARDS } from "./constants"
import { formatDateTime } from "./utils"
import { TransfusionsTabProps, TransfusionItem } from "./types"
import Pagination from "@/components/Pagination"

const PAGE_SIZE = 10

export default function TransfusionsTab({
  data, onAddClick, onEdit, onDelete,
}: TransfusionsTabProps) {
  const [wardFilter, setWardFilter] = React.useState("all")
  const [bloodGroupFilter, setBloodGroupFilter] = React.useState("all")
  const [dateFilter, setDateFilter] = React.useState("")

  const filteredData = data.filter((item) => {
    if (wardFilter !== "all" && item.ward !== wardFilter) return false
    if (bloodGroupFilter !== "all" && item.bloodGroup !== bloodGroupFilter) return false
    if (dateFilter && !item.dateTime.startsWith(dateFilter)) return false
    return true
  })
  const [currentPage, setCurrentPage] = React.useState(1)
  const totalPages = Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE))
  const paginatedData = filteredData.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  React.useEffect(() => {
    setCurrentPage(1)
  }, [filteredData.length])

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={wardFilter} onValueChange={setWardFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Wards" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Wards</SelectItem>
            {WARDS.map((w) => <SelectItem key={w} value={w}>{w}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Blood Groups" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Blood Groups</SelectItem>
            {BLOOD_GROUPS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
          </SelectContent>
        </Select>

        <Input
          type="date"
          className="w-40"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />

        <Button onClick={onAddClick} className="ml-auto bg-primary hover:bg-primary-hover text-primary-foreground">
          Record Transfusion
        </Button>
      </div>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date & Time</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead>Component</TableHead>
                <TableHead>Indication</TableHead>
                <TableHead>Ward</TableHead>
                <TableHead>Units Req / Issued</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Logged By</TableHead>
                <TableHead className="w-12">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="py-10 text-center text-sm text-slate-400">
                      No records found
                  </TableCell>
                </TableRow>
              ) : (
                paginatedData.map((item: TransfusionItem) => (
                  <TableRow key={item.id}>
                    <TableCell className="tnum border-l-4 border-l-transparent">{formatDateTime(item.dateTime)}</TableCell>
                    <TableCell className="tnum font-semibold">{item.bloodGroup}</TableCell>
                    <TableCell>{item.component}</TableCell>
                    <TableCell className="text-sm">{item.clinicalIndication}</TableCell>
                    <TableCell className="text-sm">{item.ward}</TableCell>
                    <TableCell className="tnum text-sm">
                      {item.unitsRequested} req / {item.unitsUsed} issued
                    </TableCell>
                    <TableCell><StatusBadge status={item.status} /></TableCell>
                    <TableCell className="text-sm font-mono">{item.loggedBy}</TableCell>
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
                          <DropdownMenuItem className="text-destructive" onClick={() => onDelete(item.id)}>
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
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
