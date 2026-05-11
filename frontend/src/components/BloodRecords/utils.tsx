import { Badge } from "@/components/ui/badge"

/**
 * Returns a styled Badge component based on status type.
 * Used for displaying status across different tabs:
 * - Inventory: Available, Low, Expired
 * - Donations: Cleared, Pending, Rejected
 * - Transfusions: Any status
 *
 * @param status - The status string to display
 * @returns A Badge component with appropriate styling
 */
export function getStatusBadge(status: string) {
  switch (status) {
    case "Available":
    case "Cleared":
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">{status}</Badge>

    case "Low":
    case "Pending":
      return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">{status}</Badge>

    case "Expired":
    case "Rejected":
      return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">{status}</Badge>

    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

/**
 * Calculates expiry date based on collection date (adds 35 days)
 * Used when user selects collection date to auto-populate expiry date
 *
 * @param collectionDateString - Date string in YYYY-MM-DD format
 * @returns Expiry date string in YYYY-MM-DD format
 */
export function calculateExpiryDate(collectionDateString: string): string {
  const collectionDate = new Date(collectionDateString)
  const expiryDate = new Date(collectionDate)
  expiryDate.setDate(expiryDate.getDate() + 35)
  return expiryDate.toISOString().split("T")[0]
}

/**
 * Filters inventory data based on blood group and status
 *
 * @param data - Array of inventory items
 * @param bloodGroup - Blood group filter ("all" to show all)
 * @param status - Status filter ("all" to show all)
 * @returns Filtered array of inventory items
 */
export function filterInventoryData(
  data: any[],
  bloodGroup: string,
  status: string
) {
  return data.filter((item) => {
    if (bloodGroup !== "all" && item.bloodGroup !== bloodGroup) return false
    if (status !== "all" && item.status !== status) return false
    return true
  })
}
