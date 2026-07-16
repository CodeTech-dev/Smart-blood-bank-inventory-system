import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal } from "lucide-react"
import { BLOOD_GROUPS, WARDS, URGENCY_LEVELS } from "./constants"
import { formatDateTime } from "./utils"
import { TransfusionsTabProps, TransfusionItem } from "./types"
import Pagination from "@/components/Pagination"

function getUrgencyBadge(urgency: string) {
  switch (urgency) {
    case "Emergency": return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Emergency</Badge>
    case "Urgent": return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Urgent</Badge>
    default: return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Routine</Badge>
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "Completed": return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Completed</Badge>
    case "Issued": return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Issued</Badge>
    case "Cancelled": return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Cancelled</Badge>
    default: return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Pending</Badge>
  }
}

export default function TransfusionsTab({
  data, onAddClick, onEdit, onDelete,
}: TransfusionsTabProps) {
  const [wardFilter, setWardFilter] = React.useState("all")
  const [bloodGroupFilter, setBloodGroupFilter] = React.useState("all")
  const [urgencyFilter, setUrgencyFilter] = React.useState("all")
  const [dateFilter, setDateFilter] = React.useState("")

  const filteredData = data.filter((item) => {
    if (wardFilter !== "all" && item.ward !== wardFilter) return false
    if (bloodGroupFilter !== "all" && item.bloodGroup !== bloodGroupFilter) return false
    if (urgencyFilter !== "all" && item.urgencyLevel !== urgencyFilter) return false
    if (dateFilter && !item.dateTime.startsWith(dateFilter)) return false
    return true
  })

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

        <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Urgency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Urgency</SelectItem>
            {URGENCY_LEVELS.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
          </SelectContent>
        </Select>

        <Input
          type="date"
          className="w-40"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />

        <Button onClick={onAddClick} className="ml-auto bg-[#A32D2D] hover:bg-[#8a2626] text-white">
          Record Transfusion
        </Button>
      </div>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead>Component</TableHead>
                <TableHead>Indication</TableHead>
                <TableHead>Ward</TableHead>
                <TableHead>Urgency</TableHead>
                <TableHead>Units Req / Issued</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Logged By</TableHead>
                <TableHead className="w-12">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-8 text-gray-400 text-sm">
                    No transfusion records found
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: TransfusionItem) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{item.patientName}</p>
                        <p className="text-xs text-gray-500">{item.patientId} · {item.patientAge}y {item.patientGender}</p>
                      </div>
                    </TableCell>
                    <TableCell>{item.bloodGroup}</TableCell>
                    <TableCell>{item.component}</TableCell>
                    <TableCell className="text-sm">{item.clinicalIndication}</TableCell>
                    <TableCell className="text-sm">{item.ward}</TableCell>
                    <TableCell>{getUrgencyBadge(item.urgencyLevel)}</TableCell>
                    <TableCell className="text-sm">
                      {item.unitsRequested} req / {item.unitsUsed} issued
                    </TableCell>
                    <TableCell className="text-sm">{formatDateTime(item.dateTime)}</TableCell>
                    <TableCell>{getStatusBadge(item.status)}</TableCell>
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
                          <DropdownMenuItem className="text-red-600" onClick={() => onDelete(item.id)}>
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
        <Pagination currentPage={1} totalPages={2} />
      </Card>
    </>
  )
}
