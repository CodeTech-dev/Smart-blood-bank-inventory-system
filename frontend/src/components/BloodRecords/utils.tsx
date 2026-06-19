import { Badge } from "@/components/ui/badge"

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


export function calculateExpiryDate(collectionDateString: string): string {
  const collectionDate = new Date(collectionDateString)
  const expiryDate = new Date(collectionDate)
  expiryDate.setDate(expiryDate.getDate() + 35)
  return expiryDate.toISOString().split("T")[0]
}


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

/**
 * Formats an ISO date string (YYYY-MM-DD) to DD/MM/YYYY for display
 */
export function formatDate(dateStr: string): string {
  if (!dateStr) return "—"
  try {
    const [year, month, day] = dateStr.split("T")[0].split("-")
    return `${day}/${month}/${year}`
  } catch {
    return dateStr
  }
}

/**
 * Formats an ISO datetime string to DD/MM/YYYY HH:mm for display
 */
export function formatDateTime(dateStr: string): string {
  if (!dateStr) return "—"
  try {
    const [datePart, timePart] = dateStr.includes("T")
      ? dateStr.split("T")
      : [dateStr, null]
    const [year, month, day] = datePart.split("-")
    const formatted = `${day}/${month}/${year}`
    if (timePart) {
      const time = timePart.slice(0, 5)
      return `${formatted} ${time}`
    }
    return formatted
  } catch {
    return dateStr
  }
}
