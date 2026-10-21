import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts"
import { Download } from "lucide-react"
import * as api from "@/services/bloodRecordsApi"
import { InventoryItem, DonationItem, TransfusionItem } from "@/components/BloodRecords/types"

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
const PRESETS = ["Last 7 Days", "Last 30 Days", "This Month", "Last 6 Months", "Custom"]

function isoDaysAgo(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().split("T")[0]
}

function startOfMonth(): string {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split("T")[0]
}

function todayIso(): string {
  return new Date().toISOString().split("T")[0]
}

function monthLabel(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString("en-US", { month: "short" })
}

export default function ReportsPage() {
  const [preset, setPreset] = useState("Last 30 Days")
  const [fromDate, setFromDate] = useState(isoDaysAgo(30))
  const [toDate, setToDate] = useState(todayIso())
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [donations, setDonations] = useState<DonationItem[]>([])
  const [transfusions, setTransfusions] = useState<TransfusionItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [inv, don, trans] = await Promise.all([
          api.fetchInventory(),
          api.fetchDonations(),
          api.fetchTransfusions(),
        ])
        setInventory(inv)
        setDonations(don)
        setTransfusions(trans)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  const handlePresetChange = (value: string) => {
    setPreset(value)
    const today = todayIso()
    if (value === "Last 7 Days") {
      setFromDate(isoDaysAgo(7))
      setToDate(today)
    } else if (value === "Last 30 Days") {
      setFromDate(isoDaysAgo(30))
      setToDate(today)
    } else if (value === "This Month") {
      setFromDate(startOfMonth())
      setToDate(today)
    } else if (value === "Last 6 Months") {
      setFromDate(isoDaysAgo(180))
      setToDate(today)
    }
  }

  const inRange = (dateStr: string) => {
    const d = dateStr.split("T")[0]
    return d >= fromDate && d <= toDate
  }

  const filteredDonations = useMemo(
    () => donations.filter((d) => inRange(d.donationDate)),
    [donations, fromDate, toDate]
  )

  const filteredTransfusions = useMemo(
    () => transfusions.filter((t) => inRange(t.dateTime)),
    [transfusions, fromDate, toDate]
  )

  const expiredInventory = useMemo(
    () => inventory.filter((i) => i.status === "Expired" && inRange(i.expiryDate)),
    [inventory, fromDate, toDate]
  )

  const totalDonations = filteredDonations.reduce((sum, d) => sum + d.quantity, 0)
  const totalTransfusions = filteredTransfusions.reduce((sum, t) => sum + t.unitsUsed, 0)
  const unitsExpired = expiredInventory.reduce((sum, i) => sum + i.quantity, 0)
  const totalHandled = totalDonations + totalTransfusions
  const wastageRate = totalHandled > 0 ? ((unitsExpired / totalHandled) * 100).toFixed(1) : "0.0"

  const wastageData = useMemo(() => {
    const months: Record<string, number> = {}
    expiredInventory.forEach((item) => {
      const label = monthLabel(item.expiryDate)
      months[label] = (months[label] ?? 0) + item.quantity
    })
    return Object.entries(months).map(([month, expired]) => ({ month, expired }))
  }, [expiredInventory])

  const trendData = useMemo(() => {
    const months: Record<string, { donations: number; transfusions: number }> = {}
    filteredDonations.forEach((d) => {
      const label = monthLabel(d.donationDate)
      if (!months[label]) months[label] = { donations: 0, transfusions: 0 }
      months[label].donations += d.quantity
    })
    filteredTransfusions.forEach((t) => {
      const label = monthLabel(t.dateTime)
      if (!months[label]) months[label] = { donations: 0, transfusions: 0 }
      months[label].transfusions += t.unitsUsed
    })
    return Object.entries(months).map(([month, vals]) => ({ month, ...vals }))
  }, [filteredDonations, filteredTransfusions])

  const bloodGroupSummary = useMemo(() => {
    return BLOOD_GROUPS.map((group) => {
      const donated = filteredDonations
        .filter((d) => d.bloodGroup === group)
        .reduce((sum, d) => sum + d.quantity, 0)
      const transfused = filteredTransfusions
        .filter((t) => t.bloodGroup === group)
        .reduce((sum, t) => sum + t.unitsUsed, 0)
      const expired = expiredInventory
        .filter((i) => i.bloodGroup === group)
        .reduce((sum, i) => sum + i.quantity, 0)
      const netChange = donated - transfused - expired
      return { bloodGroup: group, donated, transfused, expired, netChange }
    })
  }, [filteredDonations, filteredTransfusions, expiredInventory])

  const handleDownload = () => {
    const headers = ["Blood Group", "Units Donated", "Units Transfused", "Units Expired", "Net Stock Change"]
    const rows = bloodGroupSummary.map((item) => [
      item.bloodGroup,
      item.donated,
      item.transfused,
      item.expired,
      item.netChange,
    ])
    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n")
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `blood-bank-report-${fromDate}-to-${toDate}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">Analytics and performance metrics</p>
        </div>
        <Card>
          <CardContent className="p-12 flex justify-center">
            <p className="text-sm text-muted-foreground">Loading report data...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">Analytics and performance metrics</p>
      </div>

      <div className="flex items-end gap-4 flex-wrap">
        <div className="space-y-1">
          <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Range</Label>
          <Select value={preset} onValueChange={handlePresetChange}>
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PRESETS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {preset === "Custom" && (
          <>
            <div className="space-y-1">
              <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">From</Label>
              <Input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-40"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">To</Label>
              <Input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-40"
              />
            </div>
          </>
        )}

        <Button variant="outline" onClick={handleDownload}>
          <Download className="h-4 w-4 mr-2" />
          Download CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total Donations</p>
            <p className="tnum text-3xl font-bold text-foreground">{totalDonations.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total Transfusions</p>
            <p className="tnum text-3xl font-bold text-foreground">{totalTransfusions.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Units Expired (Wastage)</p>
            <p className="tnum text-3xl font-bold text-status-critical">{unitsExpired.toLocaleString()}</p>
            <p className="text-xs text-status-warn-text mt-1">{wastageRate}% wastage rate</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">Wastage Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {wastageData.length === 0 ? (
              <p className="text-sm text-muted-foreground py-16 text-center">No expired units in this range</p>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={wastageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                  <Tooltip />
                  <Bar dataKey="expired" fill="#E11D48" name="Expired Units" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">Donation vs Transfusion Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {trendData.length === 0 ? (
              <p className="text-sm text-muted-foreground py-16 text-center">No data in this range</p>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="donations" stroke="#10B981" strokeWidth={2} name="Donations" dot={{ fill: "#10B981", strokeWidth: 2 }} />
                  <Line type="monotone" dataKey="transfusions" stroke="#DC2626" strokeWidth={2} name="Transfusions" dot={{ fill: "#DC2626", strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Summary by Blood Group</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Blood Group</TableHead>
                <TableHead className="text-right">Units Donated</TableHead>
                <TableHead className="text-right">Units Transfused</TableHead>
                <TableHead className="text-right">Units Expired</TableHead>
                <TableHead className="text-right">Net Stock Change</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bloodGroupSummary.map((item) => (
                <TableRow key={item.bloodGroup}>
                  <TableCell className="tnum font-semibold">{item.bloodGroup}</TableCell>
                  <TableCell className="tnum text-right">{item.donated}</TableCell>
                  <TableCell className="tnum text-right">{item.transfused}</TableCell>
                  <TableCell className="tnum text-right text-status-critical-text">{item.expired}</TableCell>
                  <TableCell className={`tnum text-right font-medium ${
                    item.netChange < 0 ? "text-status-critical-text" : "text-status-ok-text"
                  }`}>
                    {item.netChange > 0 ? `+${item.netChange}` : item.netChange}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
