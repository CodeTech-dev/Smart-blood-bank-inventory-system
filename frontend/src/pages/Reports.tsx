import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Download } from "lucide-react"

// Wastage trend data
const wastageData = [
  { month: "Aug", expired: 12 },
  { month: "Sep", expired: 8 },
  { month: "Oct", expired: 15 },
  { month: "Nov", expired: 6 },
  { month: "Dec", expired: 18 },
  { month: "Jan", expired: 9 },
]

// Donation vs Transfusion trend data
const trendData = [
  { month: "Aug", donations: 420, transfusions: 385 },
  { month: "Sep", donations: 480, transfusions: 445 },
  { month: "Oct", donations: 395, transfusions: 410 },
  { month: "Nov", donations: 510, transfusions: 475 },
  { month: "Dec", donations: 445, transfusions: 520 },
  { month: "Jan", donations: 485, transfusions: 458 },
]

// Per blood group summary
const bloodGroupSummary = [
  { bloodGroup: "A+", donated: 520, transfused: 485, expired: 12, netChange: 23 },
  { bloodGroup: "A-", donated: 145, transfused: 162, expired: 4, netChange: -21 },
  { bloodGroup: "B+", donated: 380, transfused: 345, expired: 8, netChange: 27 },
  { bloodGroup: "B-", donated: 95, transfused: 118, expired: 3, netChange: -26 },
  { bloodGroup: "O+", donated: 620, transfused: 585, expired: 15, netChange: 20 },
  { bloodGroup: "O-", donated: 180, transfused: 210, expired: 5, netChange: -35 },
  { bloodGroup: "AB+", donated: 265, transfused: 235, expired: 6, netChange: 24 },
  { bloodGroup: "AB-", donated: 85, transfused: 95, expired: 2, netChange: -12 },
]

export default function ReportsPage() {
  const [fromDate, setFromDate] = useState("2024-01-01")
  const [toDate, setToDate] = useState("2024-01-15")

  const handleDownload = () => {
    // In a real app, this would generate and download a CSV file
    alert("CSV download would start here")
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
        <p className="text-sm text-gray-500 mt-1">Analytics and performance metrics</p>
      </div>

      {/* Date Range Filter */}
      <div className="flex items-end gap-4">
        <div className="space-y-1">
          <Label htmlFor="fromDate" className="text-sm">From</Label>
          <Input
            id="fromDate"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-[160px]"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="toDate" className="text-sm">To</Label>
          <Input
            id="toDate"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-[160px]"
          />
        </div>
        <Button variant="outline" onClick={handleDownload}>
          <Download className="h-4 w-4 mr-2" />
          Download CSV
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Total Donations</p>
            <p className="text-2xl font-semibold text-gray-900">2,290</p>
            <p className="text-xs text-green-600 mt-1">+12% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Total Transfusions</p>
            <p className="text-2xl font-semibold text-gray-900">2,235</p>
            <p className="text-xs text-green-600 mt-1">+8% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Units Expired (Wastage)</p>
            <p className="text-2xl font-semibold text-red-600">55</p>
            <p className="text-xs text-amber-600 mt-1">2.4% wastage rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Forecast Accuracy</p>
            <p className="text-2xl font-semibold text-gray-900">94.2%</p>
            <p className="text-xs text-green-600 mt-1">+2.1% from last period</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Wastage Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Wastage Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={wastageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="expired" fill="#dc2626" name="Expired Units" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Donation vs Transfusion Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Donation vs Transfusion Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="donations"
                  stroke="#22c55e"
                  strokeWidth={2}
                  name="Donations"
                  dot={{ fill: "#22c55e", strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="transfusions"
                  stroke="#A32D2D"
                  strokeWidth={2}
                  name="Transfusions"
                  dot={{ fill: "#A32D2D", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Blood Group Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Summary by Blood Group</CardTitle>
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
                  <TableCell className="font-medium">{item.bloodGroup}</TableCell>
                  <TableCell className="text-right">{item.donated}</TableCell>
                  <TableCell className="text-right">{item.transfused}</TableCell>
                  <TableCell className="text-right text-red-600">{item.expired}</TableCell>
                  <TableCell className={`text-right font-medium ${
                    item.netChange < 0 ? "text-red-600" : "text-green-600"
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
