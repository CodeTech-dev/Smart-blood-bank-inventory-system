import { useState, useEffect, useCallback } from "react"
import * as api from "@/services/bloodRecordsApi"
import { apiFetch } from "@/services/apiClient"
import { InventoryItem, TransfusionItem } from "@/components/BloodRecords/types"
import { useToast } from "@/hooks/use-toast"

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]

const DEFAULT_THRESHOLDS: Record<string, number> = {
  "A+": 0, "A-": 0, "B+": 0, "B-": 0,
  "O+": 0, "O-": 0, "AB+": 0, "AB-": 0,
}

export function useDashboardData() {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [transfusions, setTransfusions] = useState<TransfusionItem[]>([])
  const [thresholds, setThresholds] = useState<Record<string, number>>(DEFAULT_THRESHOLDS)
  const [dataLoading, setDataLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const { toast } = useToast()

  const fetchAll = useCallback(async () => {
    const [inv, trans, settingsRes] = await Promise.all([
      api.fetchInventory(),
      api.fetchTransfusions(),
      apiFetch("/settings/"),
    ])
    const settingsData = await settingsRes.json()
    setInventory(inv)
    setTransfusions(trans)
    setThresholds({
      "A+": settingsData.a_pos, "A-": settingsData.a_neg,
      "B+": settingsData.b_pos, "B-": settingsData.b_neg,
      "O+": settingsData.o_pos, "O-": settingsData.o_neg,
      "AB+": settingsData.ab_pos, "AB-": settingsData.ab_neg,
    })
    setLastUpdated(new Date())
  }, [])

  useEffect(() => {
    const load = async () => {
      try {
        await fetchAll()
      } catch {
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive",
        })
      } finally {
        setDataLoading(false)
      }
    }
    load()
  }, [fetchAll, toast])

  const refetch = async () => {
    setIsRefreshing(true)
    try {
      await fetchAll()
    } catch {
      toast({
        title: "Refresh failed",
        description: "Could not update dashboard data",
        variant: "destructive",
      })
    } finally {
      setIsRefreshing(false)
    }
  }

  const bloodInventory = BLOOD_GROUPS.map((group) => {
    const units = inventory
      .filter((item) => item.bloodGroup === group)
      .reduce((sum, item) => sum + item.quantity, 0)
    const threshold = thresholds[group] ?? 0

    // If threshold is 0 the group is unconfigured — show as neutral
    if (threshold === 0) {
      return { group, units, max: 100, status: "unconfigured" }
    }

    const criticalThreshold = Math.floor(threshold * 0.5)
    const status =
      units === 0 ? "critical"
      : units <= criticalThreshold ? "critical"
      : units <= threshold ? "low"
      : "healthy"
    return { group, units, max: threshold * 2, status }
  })

  const totalUnits = inventory.reduce((sum, item) => sum + item.quantity, 0)
  const criticalStock = bloodInventory.filter(
    (i) => i.status === "critical" || i.status === "low"
  ).length
  const unitsExpiringIn7Days = inventory.filter((item) => {
    const expiry = new Date(item.expiryDate)
    const today = new Date()
    const in7Days = new Date()
    in7Days.setDate(today.getDate() + 7)
    return expiry >= today && expiry <= in7Days
  }).length
  const todayStr = new Date().toISOString().split("T")[0]
  const unitsUsedToday = transfusions
    .filter((item) => item.dateTime.startsWith(todayStr))
    .reduce((sum, item) => sum + item.unitsUsed, 0)

  const isExpiringSoon = (item: InventoryItem) => {
    if (item.status === "Expired") return false
    const expiry = new Date(item.expiryDate)
    const today = new Date()
    const in7Days = new Date()
    in7Days.setDate(today.getDate() + 7)
    return expiry >= today && expiry <= in7Days
  }

  const alerts = [
    ...bloodInventory
      .filter((i) => i.status === "critical")
      .map((i) => ({
        id: `critical-${i.group}`,
        title: `Critical: ${i.group} Stock Low`,
        description: i.units === 0
          ? `${i.group} is completely out of stock. Emergency action required.`
          : `Only ${i.units} units remaining — below critical threshold of ${Math.floor((thresholds[i.group] ?? 0) * 0.5)} units.`,
        severity: "critical" as const,
      })),
    ...bloodInventory
      .filter((i) => i.status === "low")
      .map((i) => ({
        id: `low-${i.group}`,
        title: `Warning: ${i.group} Below Threshold`,
        description: `${i.units} units remaining — below minimum threshold of ${thresholds[i.group] ?? 0} units.`,
        severity: "warning" as const,
      })),
    ...inventory.filter(isExpiringSoon).map((item) => ({
      id: `expiring-${item.id}`,
      title: `Expiring Soon: ${item.bloodGroup} — ${item.component}`,
      description: `${item.quantity} units expire on ${item.expiryDate}. Prioritise for transfusion.`,
      severity: "warning" as const,
    })),
  ]

  const suggestions = [
    ...bloodInventory
      .filter((i) => i.status === "critical")
      .map((i) => ({
        id: `urgent-${i.group}`,
        tag: "Urgent",
        tagColor: "bg-red-100 text-red-700",
        description: i.units === 0
          ? `${i.group} is out of stock. Contact regional centre for emergency transfer.`
          : `Schedule an emergency blood drive for ${i.group} donors within 48 hours.`,
      })),
    ...bloodInventory
      .filter((i) => i.status === "low")
      .map((i) => ({
        id: `restock-${i.group}`,
        tag: "Restock",
        tagColor: "bg-blue-100 text-blue-700",
        description: `${i.group} is below the ${thresholds[i.group] ?? 0} unit threshold. Plan a collection drive this week.`,
      })),
    ...inventory.filter(isExpiringSoon).slice(0, 2).map((item) => ({
      id: `prioritise-${item.id}`,
      tag: "Prioritise",
      tagColor: "bg-amber-100 text-amber-700",
      description: `Use ${item.bloodGroup} ${item.component} (${item.quantity} units) before ${item.expiryDate}.`,
    })),
  ]

  return {
    dataLoading,
    bloodInventory,
    totalUnits,
    criticalStock,
    unitsExpiringIn7Days,
    unitsUsedToday,
    alerts,
    suggestions,
    lastUpdated,
    isRefreshing,
    refetch,
  }
}
