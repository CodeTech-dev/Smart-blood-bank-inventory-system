import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Filter } from "lucide-react"
import { DONATIONS_DATA } from "./constants"
import { DonationsTabProps, DonationItem } from "./types"
import { getStatusBadge } from "./utils"
import Pagination from "@/components/Pagination"

/**
 * DonationsTab Component
 *
 * Displays and manages blood donations with:
 * - Filter button (placeholder for future filtering)
 * - Data table with donor information and screening status
 * - Statistics cards showing today's collections, pending screening, etc.
 * - Action menu for edit/delete operations
 *
 * Props are passed from parent BloodRecordsPage component
 */
export default function DonationsTab({
  onAddClick,
}: DonationsTabProps) {
  return (
    <>
      {/* Filters Section */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
        <Button onClick={onAddClick}>Add Donation</Button>
      </div>

      {/* Donations Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Donor ID</TableHead>
              <TableHead>Blood Group</TableHead>
              <TableHead>Volume (ml)</TableHead>
              <TableHead>Donation Date</TableHead>
              <TableHead>Screening Status</TableHead>
              <TableHead className="w-12.5">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DONATIONS_DATA.map((item: DonationItem) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.donorId}</TableCell>
                <TableCell>{item.bloodGroup}</TableCell>
                <TableCell>{item.volume}</TableCell>
                <TableCell>{item.donationDate}</TableCell>
                <TableCell>{getStatusBadge(item.screeningStatus)}</TableCell>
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
            <p className="text-sm text-gray-500">Today's Collections</p>
            <p className="text-2xl font-semibold text-gray-900">12</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Pending Screening</p>
            <p className="text-2xl font-semibold text-amber-600">5</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Rejected (MTD)</p>
            <p className="text-2xl font-semibold text-red-600">3</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Average Volume</p>
            <p className="text-2xl font-semibold text-gray-900">447 ml</p>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
