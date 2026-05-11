import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  BarChart,
  Bar,
} from "recharts"
import { AlertTriangle, Play } from "lucide-react"

const bloodGroups = ["All Groups", "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
const timeRanges = ["7 days", "14 days", "30 days"]

// Historical and forecast data
const forecastChartData = [
  { day: "Jan 8", historical: 42, predicted: null },
  { day: "Jan 9", historical: 38, predicted: null },
  { day: "Jan 10", historical: 45, predicted: null },
  { day: "Jan 11", historical: 51, predicted: null },
  { day: "Jan 12", historical: 47, predicted: null },
  { day: "Jan 13", historical: 44, predicted: null },
  { day: "Jan 14", historical: 49, predicted: null },
  { day: "Jan 15", historical: 52, predicted: 52 },
  { day: "Jan 16", historical: null, predicted: 48 },
  { day: "Jan 17", historical: null, predicted: 55 },
  { day: "Jan 18", historical: null, predicted: 51 },
  { day: "Jan 19", historical: null, predicted: 46 },
  { day: "Jan 20", historical: null, predicted: 58 },
  { day: "Jan 21", historical: null, predicted: 53 },
]

// Forecast summary data
const forecastSummary = [
  { bloodGroup: "A+", currentStock: 245, predictedDemand: 180, stockGap: 65 },
  { bloodGroup: "A-", currentStock: 45, predictedDemand: 62, stockGap: -17 },
  { bloodGroup: "B+", currentStock: 189, predictedDemand: 145, stockGap: 44 },
  { bloodGroup: "B-", currentStock: 12, predictedDemand: 38, stockGap: -26 },
  { bloodGroup: "O+", currentStock: 320, predictedDemand: 285, stockGap: 35 },
  { bloodGroup: "O-", currentStock: 8, predictedDemand: 45, stockGap: -37 },
  { bloodGroup: "AB+", currentStock: 156, predictedDemand: 98, stockGap: 58 },
  { bloodGroup: "AB-", currentStock: 22, predictedDemand: 28, stockGap: -6 },
]

// Model accuracy data
const accuracyData = [
  { day: "W1", predicted: 320, actual: 315 },
  { day: "W2", predicted: 345, actual: 358 },
  { day: "W3", predicted: 298, actual: 305 },
  { day: "W4", predicted: 372, actual: 368 },
]

const criticalGaps = forecastSummary.filter((item) => item.stockGap < 0)

export default function ForecastingPage() {
  const [bloodGroup, setBloodGroup] = useState("All Groups")
  const [timeRange, setTimeRange] = useState("7 days")

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Forecasting</h1>
        <p className="text-sm text-gray-500 mt-1">AI-powered demand prediction and inventory planning</p>
      </div>

      {/* Control Bar */}
      <div className="flex items-center gap-4">
        <Select value={bloodGroup} onValueChange={setBloodGroup}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select blood group" />
          </SelectTrigger>
          <SelectContent>
            {bloodGroups.map((group) => (
              <SelectItem key={group} value={group}>{group}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            {timeRanges.map((range) => (
              <SelectItem key={range} value={range}>{range}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button className="bg-[#A32D2D] hover:bg-[#8a2626] text-white">
          <Play className="h-4 w-4 mr-2" />
          Run Forecast
        </Button>
      </div>

      {/* Forecast Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Demand Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={forecastChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <ReferenceLine
                x="Jan 15"
                stroke="#666"
                strokeDasharray="5 5"
                label={{ value: "Today", position: "top", fontSize: 12, fill: "#666" }}
              />
              <Line
                type="monotone"
                dataKey="historical"
                stroke="#6b7280"
                strokeWidth={2}
                name="Historical"
                dot={{ fill: "#6b7280", strokeWidth: 2 }}
                connectNulls={false}
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="#A32D2D"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Predicted"
                dot={{ fill: "#A32D2D", strokeWidth: 2 }}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Forecast Summary and Model Accuracy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Forecast Summary Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Forecast Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Blood Group</TableHead>
                  <TableHead className="text-right">Current Stock</TableHead>
                  <TableHead className="text-right">Predicted Demand</TableHead>
                  <TableHead className="text-right">Stock Gap</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {forecastSummary.map((item) => (
                  <TableRow key={item.bloodGroup}>
                    <TableCell className="font-medium">{item.bloodGroup}</TableCell>
                    <TableCell className="text-right">{item.currentStock}</TableCell>
                    <TableCell className="text-right">{item.predictedDemand}</TableCell>
                    <TableCell className={`text-right font-medium ${
                      item.stockGap < 0 ? "text-red-600" : "text-green-600"
                    }`}>
                      {item.stockGap > 0 ? `+${item.stockGap}` : item.stockGap}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Model Accuracy */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Model Accuracy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-500">Overall Accuracy</p>
                <p className="text-3xl font-semibold text-gray-900">94.2%</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Model</p>
                <p className="text-lg font-medium text-gray-900">ARIMA</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-3">Predicted vs Actual (Last 30 Days)</p>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={accuracyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="predicted" fill="#A32D2D" name="Predicted" />
                  <Bar dataKey="actual" fill="#6b7280" name="Actual" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Urgent Stock Warning */}
      {criticalGaps.length > 0 && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-red-800">Urgent Stock Warning</p>
            <p className="text-sm text-red-700 mt-1">
              The following blood groups are projected to have insufficient stock: {" "}
              <span className="font-semibold">
                {criticalGaps.map((item) => item.bloodGroup).join(", ")}
              </span>
              . Immediate action recommended to prevent shortages.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
