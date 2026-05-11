import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { AlertTriangle, TrendingUp, Clock, Activity } from "lucide-react"

// Metric cards data
const metrics = [
  { label: "Total Units in Stock", value: "1,247", icon: Activity, color: "text-gray-900" },
  { label: "Critical Stock", value: "3", icon: AlertTriangle, color: "text-red-600" },
  { label: "Units Expiring in 7 Days", value: "28", icon: Clock, color: "text-amber-600" },
  { label: "Units Used Today", value: "42", icon: TrendingUp, color: "text-gray-900" },
]

// Blood inventory data
const bloodInventory = [
  { group: "A+", units: 245, max: 300, status: "healthy" },
  { group: "A-", units: 45, max: 100, status: "low" },
  { group: "B+", units: 189, max: 250, status: "healthy" },
  { group: "B-", units: 12, max: 80, status: "critical" },
  { group: "O+", units: 320, max: 400, status: "healthy" },
  { group: "O-", units: 8, max: 100, status: "critical" },
  { group: "AB+", units: 156, max: 200, status: "healthy" },
  { group: "AB-", units: 22, max: 60, status: "low" },
]

// Forecast data
const forecastData = [
  { day: "Mon", actual: 45, forecast: 42 },
  { day: "Tue", actual: 52, forecast: 48 },
  { day: "Wed", actual: 38, forecast: 44 },
  { day: "Thu", actual: 0, forecast: 51 },
  { day: "Fri", actual: 0, forecast: 47 },
  { day: "Sat", actual: 0, forecast: 35 },
]

// Alerts data
const alerts = [
  {
    id: 1,
    title: "Critical: O- Stock Low",
    description: "Only 8 units remaining. Immediate action required.",
    severity: "critical",
  },
  {
    id: 2,
    title: "Critical: B- Stock Low",
    description: "Only 12 units remaining. Schedule blood drive.",
    severity: "critical",
  },
  {
    id: 3,
    title: "Warning: 28 units expiring",
    description: "Units expiring within 7 days. Prioritize usage.",
    severity: "warning",
  },
  {
    id: 4,
    title: "Warning: A- Stock Below Threshold",
    description: "45 units remaining. Consider restocking.",
    severity: "warning",
  },
]

// AI Recommendations
const recommendations = [
  {
    id: 1,
    tag: "Urgent",
    tagColor: "bg-red-100 text-red-700",
    description: "Schedule emergency O- blood drive within 48 hours",
  },
  {
    id: 2,
    tag: "Drive",
    tagColor: "bg-blue-100 text-blue-700",
    description: "Target B- donors for next week's collection event",
  },
  {
    id: 3,
    tag: "Plan",
    tagColor: "bg-green-100 text-green-700",
    description: "Increase A+ inventory by 15% for upcoming holiday season",
  },
  {
    id: 4,
    tag: "Plan",
    tagColor: "bg-green-100 text-green-700",
    description: "Coordinate with regional center for O- transfer",
  },
]

function getStatusColor(status: string) {
  switch (status) {
    case "healthy":
      return "bg-green-500"
    case "low":
      return "bg-amber-500"
    case "critical":
      return "bg-red-500"
    default:
      return "bg-gray-400"
  }
}

function getProgressWidth(units: number, max: number) {
  return Math.min((units / max) * 100, 100)
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Blood bank inventory overview</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.label} className="bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{metric.label}</p>
                  <p className={`text-2xl font-semibold mt-1 ${metric.color}`}>
                    {metric.value}
                  </p>
                </div>
                <metric.icon className={`h-8 w-8 ${metric.color} opacity-50`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Blood Inventory and Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blood Inventory */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Blood Inventory by Group</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {bloodInventory.map((item) => (
                <div
                  key={item.group}
                  className="p-3 border border-gray-100 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">{item.group}</span>
                    <span className="text-sm text-gray-500">{item.units} units</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getStatusColor(item.status)} rounded-full`}
                      style={{ width: `${getProgressWidth(item.units, item.max)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Demand Forecast */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Demand Forecast (6 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="actual" fill="#6b7280" name="Actual" />
                <Bar dataKey="forecast" fill="#A32D2D" name="Forecast" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Alerts and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border-l-4 ${
                    alert.severity === "critical"
                      ? "bg-red-50 border-red-500"
                      : "bg-amber-50 border-amber-500"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900 text-sm">
                      {alert.title}
                    </span>
                    <Badge
                      variant="outline"
                      className={
                        alert.severity === "critical"
                          ? "bg-red-100 text-red-700 border-red-200"
                          : "bg-amber-100 text-amber-700 border-amber-200"
                      }
                    >
                      {alert.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{alert.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-medium">AI Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-start gap-3">
                    <Badge className={rec.tagColor}>{rec.tag}</Badge>
                    <p className="text-sm text-gray-700">{rec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
