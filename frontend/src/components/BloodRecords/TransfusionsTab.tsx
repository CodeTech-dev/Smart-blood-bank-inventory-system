import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"

import { BLOOD_GROUPS, WARDS } from "./constants"
import { TransfusionsTabProps, TransfusionItem } from "./types"
import Pagination from "@/components/Pagination"


export default function TransfusionsTab({ data, onAddClick }: TransfusionsTabProps) {
    const [wardFilter, setWardFilter] = React.useState("all")
    const [bloodGroupFilter, setBloodGroupFilter] = React.useState("all")
    const [dateFilter, setDateFilter] = React.useState("")

    const filteredData = data.filter((item) => {
      if (wardFilter !== "all" && item.ward !== wardFilter) return false
      if (bloodGroupFilter !== "all" && item.bloodGroup !== bloodGroupFilter) return false
      if (dateFilter && !item.dateTime.startsWith(dateFilter)) return false
      return true
  })

  return (
    <>
      {/* Filters Section */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Select value={wardFilter} onValueChange={(value) => setWardFilter(value)}>
          <SelectTrigger className="w-45">
            <SelectValue placeholder="All Wards" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Wards</SelectItem>
            {WARDS.map((ward) => (
              <SelectItem key={ward} value={ward}>
                {ward}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={bloodGroupFilter} onValueChange={(value) => setBloodGroupFilter(value)}>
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

        <Input type="date" className="w-45" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
      </div>
      <Button onClick={onAddClick} className="ml-auto">
        Record Transfusion
      </Button>

      {/* Transfusions Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient ID</TableHead>
              <TableHead>Blood Group</TableHead>
              <TableHead>Units Used</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Ward/Doctor</TableHead>
              <TableHead className="w-12.5">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((item: TransfusionItem) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.patientId}</TableCell>
                <TableCell>{item.bloodGroup}</TableCell>
                <TableCell>{item.unitsUsed}</TableCell>
                <TableCell>{item.dateTime}</TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{item.ward}</p>
                    <p className="text-xs text-gray-500">{item.doctor}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Pagination currentPage={1} totalPages={2} />
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Daily Transfusions</p>
            <p className="text-2xl font-semibold text-gray-900">18</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Critical Stock Usage</p>
            <p className="text-2xl font-semibold text-red-600">4 units</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Top Requesting Ward</p>
            <p className="text-2xl font-semibold text-gray-900">Emergency</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Completion Rate</p>
            <p className="text-2xl font-semibold text-green-600">98.5%</p>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
