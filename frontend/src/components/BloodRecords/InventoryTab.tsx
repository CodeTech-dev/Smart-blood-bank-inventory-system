import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"
import { BLOOD_GROUPS, INVENTORY_STATUSES, INVENTORY_DATA } from "./constants"
import { InventoryTabProps, InventoryItem } from "./types"
import { getStatusBadge, filterInventoryData } from "./utils"
import Pagination from "@/components/Pagination"

/**
 * InventoryTab Component
 *
 * Displays and manages blood inventory with:
 * - Filtering by blood group and status
 * - Data table with status badges
 * - Statistics cards showing total stock, shortages, and temperature
 * - Action menu for edit/delete operations
 *
 * Props are passed from parent BloodRecordsPage component
 */
export default function InventoryTab({ onAddClick }: InventoryTabProps) {
  // Local state for filters
  const [bloodGroupFilter, setBloodGroupFilter] = useFilters("all")
  const [statusFilter, setStatusFilter] = useFilters("all")

  // Filter the data based on selected filters
  const filteredData = filterInventoryData(INVENTORY_DATA, bloodGroupFilter, statusFilter)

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

        <Button onClick={onAddClick} className="ml-auto">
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
            {filteredData.map((item: InventoryItem) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.bloodGroup}</TableCell>
                <TableCell>{item.component}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{item.collectionDate}</TableCell>
                <TableCell>{item.expiryDate}</TableCell>
                <TableCell>{getStatusBadge(item.status)}</TableCell>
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
        <Pagination currentPage={1} totalPages={3} />
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Total Stock</p>
            <p className="text-2xl font-semibold text-gray-900">1,247 units</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Critical Shortage</p>
            <p className="text-2xl font-semibold text-red-600">3 types</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Storage Temp</p>
            <p className="text-2xl font-semibold text-gray-900">4.2°C</p>
          </CardContent>
        </Card>
      </div>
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
