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
