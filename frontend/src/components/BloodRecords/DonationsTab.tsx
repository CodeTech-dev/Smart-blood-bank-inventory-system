import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Filter } from "lucide-react"
import { DonationsTabProps, DonationItem } from "./types"
import { getStatusBadge, formatDate } from "./utils"
import Pagination from "@/components/Pagination"

export default function DonationsTab({
  data,
  onAddClick,
  onEdit,
  onDelete,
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
              <TableHead>Quantity (units)</TableHead>
              <TableHead>Donation Date</TableHead>
              <TableHead>Screening Status</TableHead>
              <TableHead className="w-12.5">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item: DonationItem) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.donorId}</TableCell>
                <TableCell>{item.bloodGroup}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{formatDate(item.donationDate)}</TableCell>
                <TableCell>{getStatusBadge(item.screeningStatus)}</TableCell>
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
                      <DropdownMenuItem className="text-red-600" onClick={() => onDelete(item.id)}>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Pagination currentPage={1} totalPages={2} />
      </Card>
    </>
  )
}
